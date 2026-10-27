#!/usr/bin/env python3
"""Build the site and upload build/ to the host named in .env (see .env.example), over SFTP, FTPS or FTP.

Usage: scripts/ftp-deploy.py [--no-build]
Settings come from the environment first, then .env, so CI can pass them as secrets.
Uploads every file each run (the site is ~3 MB); remote files missing from build/ are left in place.
curl does the transfer: Python has no SFTP in its standard library, and curl reuses one connection for all files.
"""
import os
import subprocess
import sys
import tempfile
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
# FTP_REMOTE_DIR is required so files never land in the wrong folder by default; "/" is the login folder.
REQUIRED = ("FTP_HOST", "FTP_USER", "FTP_PASSWORD", "FTP_REMOTE_DIR")
PORTS = {"sftp": "22", "ftps": "21", "ftp": "21"}


def read_env(path):
    env = {}
    if path.exists():
        for line in path.read_text().splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                key, value = line.split("=", 1)
                env[key.strip()] = value.strip().strip("'\"")
    return env


def settings():
    env = read_env(ROOT / ".env")
    env.update({k: v for k, v in os.environ.items() if k.startswith("FTP_") and v})
    env["FTP_PROTOCOL"] = env.get("FTP_PROTOCOL", "sftp").lower()
    required = REQUIRED + (("FTP_HOST_KEY_SHA256",) if env["FTP_PROTOCOL"] == "sftp" else ())
    missing = [k for k in required if not env.get(k)]
    if missing:
        sys.exit(f"Missing {', '.join(missing)}: fill .env (copy .env.example) or the environment.")
    if env["FTP_PROTOCOL"] not in PORTS:
        sys.exit(f"FTP_PROTOCOL must be one of {', '.join(PORTS)}, not {env['FTP_PROTOCOL']}.")
    return env


def curl_string(value):
    return '"' + value.replace("\\", "\\\\").replace('"', '\\"') + '"'


def curl_config(env, build):
    """curl -K config uploading every file in build/; read from stdin so the password never shows in ps."""
    files = sorted(p for p in build.rglob("*") if p.is_file())
    assert files, f"{build} is empty"
    protocol = env["FTP_PROTOCOL"]
    port = env.get("FTP_PORT") or PORTS[protocol]
    remote = env["FTP_REMOTE_DIR"].strip("/")
    # SFTP paths are absolute, /~/ is the login folder; FTP paths are relative to it.
    base = f"{'sftp' if protocol == 'sftp' else 'ftp'}://{env['FTP_HOST']}:{port}/{'~/' if protocol == 'sftp' else ''}"
    if remote:
        base += quote(remote) + "/"
    lines = [f"user = {curl_string(env['FTP_USER'] + ':' + env['FTP_PASSWORD'])}", "ftp-create-dirs", "fail-early", "show-error", "silent"]
    if protocol == "ftps":
        lines.append("ssl-reqd")
    for path in files:
        rel = path.relative_to(build).as_posix()
        lines += [f"upload-file = {curl_string(str(path))}", f"url = {curl_string(base + quote(rel))}"]
    return "\n".join(lines) + "\n", len(files)


def pinned_home(env, home):
    """Write home/.ssh/known_hosts holding the server's ED25519 key, after checking it against FTP_HOST_KEY_SHA256.

    curl checks SFTP hosts against ~/.ssh/known_hosts with every SSH backend; its --hostpubsha256 works only with
    libssh2, which Ubuntu's own curl (as on GitHub's runners) does not use.
    """
    port = env.get("FTP_PORT") or PORTS["sftp"]
    scan = subprocess.run(
        ["ssh-keyscan", "-t", "ed25519", "-p", port, env["FTP_HOST"]], check=True, capture_output=True, text=True
    ).stdout
    found = subprocess.run(["ssh-keygen", "-lf", "-"], check=True, input=scan, capture_output=True, text=True).stdout
    expected = "SHA256:" + env["FTP_HOST_KEY_SHA256"].removeprefix("SHA256:").rstrip("=")
    if expected not in found.split():
        sys.exit(f"Host key mismatch: {env['FTP_HOST']} offers {found.strip() or 'no ED25519 key'}, expected {expected}.")
    (home / ".ssh").mkdir()
    (home / ".ssh" / "known_hosts").write_text(scan)


def main():
    env = settings()
    if "--no-build" not in sys.argv:
        subprocess.run(["npm", "run", "build"], cwd=ROOT, check=True)
    config, count = curl_config(env, ROOT / "build")
    with tempfile.TemporaryDirectory() as home:
        if env["FTP_PROTOCOL"] == "sftp":
            pinned_home(env, Path(home))
        # A throwaway HOME so curl reads only the pinned known_hosts (and no ~/.curlrc).
        curl_env = {**os.environ, "HOME": home}
        if subprocess.run(["curl", "-K", "-"], check=False, input=config, text=True, env=curl_env).returncode:
            sys.exit("Upload failed: see curl's error above.")
    print(f"Uploaded {count} files to {env['FTP_HOST']}:{env['FTP_REMOTE_DIR']} over {env['FTP_PROTOCOL']}")


if __name__ == "__main__":
    main()
