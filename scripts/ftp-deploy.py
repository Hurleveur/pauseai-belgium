#!/usr/bin/env python3
"""Build the site and upload build/ to the FTP host named in .env (see .env.example).

Usage: scripts/ftp-deploy.py [--no-build]
Settings come from the environment first, then .env, so CI can pass them as secrets.
Uploads every file each run (the site is ~3 MB); remote files missing from build/ are left in place.
"""
import ftplib
import os
import ssl
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
# FTP_REMOTE_DIR is required so files never land in the wrong folder by default; "/" is the login folder.
REQUIRED = ("FTP_HOST", "FTP_USER", "FTP_PASSWORD", "FTP_REMOTE_DIR")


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
    missing = [k for k in REQUIRED if not env.get(k)]
    if missing:
        sys.exit(f"Missing {', '.join(missing)}: fill .env (copy .env.example) or the environment.")
    return env


def connect(env):
    # Explicit TLS by default: plain FTP sends the password in clear text.
    tls = env.get("FTP_TLS", "true").lower() != "false"
    # ftplib skips certificate checks unless given a default context.
    ftp = ftplib.FTP_TLS(context=ssl.create_default_context()) if tls else ftplib.FTP()
    ftp.connect(env["FTP_HOST"], int(env.get("FTP_PORT", "21")), timeout=30)
    ftp.login(env["FTP_USER"], env["FTP_PASSWORD"])
    if isinstance(ftp, ftplib.FTP_TLS):
        ftp.prot_p()  # encrypt file transfers too, not only the login
    return ftp


def ensure_dir(ftp, path, made):
    parts = [p for p in path.split("/") if p]
    for i in range(len(parts)):
        sub = "/".join(parts[: i + 1])
        if sub in made:
            continue
        try:
            ftp.mkd(sub)
        except ftplib.error_perm as e:
            if not str(e).startswith("550"):  # 550: already exists
                raise
        made.add(sub)


def upload(ftp, build, remote_dir):
    files = sorted(p for p in build.rglob("*") if p.is_file())
    assert files, f"{build} is empty"
    if remote_dir:
        ftp.cwd(remote_dir)
    made = set()
    for path in files:
        rel = path.relative_to(build).as_posix()
        ensure_dir(ftp, rel.rpartition("/")[0], made)
        with path.open("rb") as f:
            ftp.storbinary(f"STOR {rel}", f)
        print("  " + rel)
    return len(files)


def main():
    env = settings()
    if "--no-build" not in sys.argv:
        subprocess.run(["npm", "run", "build"], cwd=ROOT, check=True)
    ftp = connect(env)
    try:
        count = upload(ftp, ROOT / "build", env["FTP_REMOTE_DIR"].strip("/"))
    finally:
        ftp.quit()
    print(f"Uploaded {count} files to {env['FTP_HOST']}:{env['FTP_REMOTE_DIR']}")


if __name__ == "__main__":
    main()
