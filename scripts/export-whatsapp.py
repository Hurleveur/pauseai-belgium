#!/usr/bin/env python3
"""Export chosen WhatsApp group chats from a decrypted backup into source/whatsapp/.

Usage: export-whatsapp.py <dir with msgstore.db and wa.db> <chat_row_id>...

Writes one chat.md per group and pulls that group's images from the phone over adb.
Output lands in source/, which is gitignored: it holds members' messages and photos.
"""
import re
import sqlite3
import subprocess
import sys
from datetime import datetime
from pathlib import Path

PHONE_ROOT = "/sdcard/Android/media/com.whatsapp/WhatsApp/"
OUT = Path(__file__).resolve().parent.parent / "source" / "whatsapp"


def sender_names(db, wa):
    """Map jid row id to a readable name: saved contact, then WhatsApp name, then LID name."""
    contacts = {j: n for j, n in wa.execute(
        "select jid, coalesce(nullif(display_name, ''), nullif(wa_name, '')) from wa_contacts")}
    names = {}
    for row_id, raw, phone_raw, lid_name in db.execute("""
        select j._id, j.raw_string, pj.raw_string, l.display_name from jid j
        left join jid_map m on m.lid_row_id = j._id
        left join jid pj on pj._id = m.jid_row_id
        left join lid_display_name l on l.lid_row_id = j._id"""):
        names[row_id] = contacts.get(phone_raw) or contacts.get(raw) or lid_name or (raw or "?").split("@")[0]
    return names


def export(src, chat_id):
    db = sqlite3.connect(f"file:{src}/msgstore.db?mode=ro", uri=True)
    wa = sqlite3.connect(f"file:{src}/wa.db?mode=ro", uri=True)
    names = sender_names(db, wa)
    subject = db.execute("select subject from chat where _id = ?", (chat_id,)).fetchone()[0]
    slug = re.sub(r"[^a-z0-9]+", "-", subject.lower()).strip("-")
    out = OUT / slug
    (out / "media").mkdir(parents=True, exist_ok=True)

    rows = db.execute("""
        select m.timestamp, m.from_me, m.sender_jid_row_id, m.text_data,
               mm.file_path, mm.mime_type, mm.media_caption
        from message m left join message_media mm on mm.message_row_id = m._id
        where m.chat_row_id = ? order by m.sort_id""", (chat_id,))
    lines, missing, pulled = [f"# {subject}\n"], 0, 0
    for ts, from_me, sender, text, path, mime, caption in rows:
        body = text or caption or ""
        if mime and not path:  # media the phone never downloaded
            body = f"[{mime} not downloaded on phone] {body}"
        elif path:
            name = Path(path).name
            if (mime or "").startswith("image/"):
                dest = out / "media" / name
                if not dest.exists():
                    ok = subprocess.run(["adb", "pull", PHONE_ROOT + path, str(dest)],
                                        capture_output=True).returncode == 0
                    pulled += ok
                    missing += not ok
                body = f"![{name}](media/{name}) {body}" if dest.exists() else f"[image not on phone: {name}] {body}"
            else:
                body = f"[{mime or 'file'}: {name}] {body}"
        if not body.strip():
            continue  # system events, reactions, deleted messages
        who = "Alexandre" if from_me else names.get(sender, "?")
        when = datetime.fromtimestamp(ts / 1000).strftime("%Y-%m-%d %H:%M")
        lines.append(f"**{who}** ({when}): {body.strip()}\n")
    (out / "chat.md").write_text("\n".join(lines))
    print(f"{subject}: {len(lines) - 1} messages, {pulled} images pulled, {missing} not on phone -> {out}")


if __name__ == "__main__":
    for cid in sys.argv[2:]:
        export(sys.argv[1], int(cid))
