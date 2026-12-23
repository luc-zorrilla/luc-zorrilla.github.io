#!/usr/bin/env python3
"""Generate _data/publications.json from bibliography.bib (stdlib only).

Runs locally or in CI before Jekyll; no Ruby plugins or external packages.
Supports braced, quoted, and bare field values with nested braces.
"""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "bibliography.bib"
OUT = ROOT / "_data" / "publications.json"

ENTRY_START = re.compile(r"@(\w+)\s*\{\s*([^,\s]+)\s*,")


def parse_value(text: str, pos: int) -> tuple[str, int]:
    """Return (value, next_position) for one BibTeX field value."""
    pos = text.find("=", pos) + 1
    while pos < len(text) and text[pos].isspace():
        pos += 1
    if pos >= len(text):
        return "", pos
    if text[pos] in "{(":
        open_ = "{" if text[pos] == "{" else "("
        close = "}" if open_ == "{" else ")"
        depth = 1
        start = pos + 1
        pos += 1
        while pos < len(text):
            if text[pos] == open_:
                depth += 1
            elif text[pos] == close:
                depth -= 1
                if depth == 0:
                    return re.sub(r"\s+", " ", text[start:pos]).strip(), pos + 1
            pos += 1
        return re.sub(r"\s+", " ", text[start:]).strip(), pos
    if text[pos] == '"':
        start = pos + 1
        pos += 1
        while pos < len(text) and text[pos] != '"':
            pos += 1
        return re.sub(r"\s+", " ", text[start:pos]).strip(), pos + 1
    match = re.match(r"[^\s,}]+", text[pos:])
    if match:
        return match.group(0), pos + len(match.group(0))
    return "", pos


def parse_bib(text: str) -> list[dict[str, str]]:
    # Strip comments outside entries.
    text = "\n".join(line for line in text.splitlines() if not line.lstrip().startswith("%"))
    entries: list[dict[str, str]] = []
    for match in ENTRY_START.finditer(text):
        kind, key = match.group(1).lower(), match.group(2)
        pos = match.end()
        fields: dict[str, str] = {}
        depth = 1
        while pos < len(text) and depth > 0:
            ch = text[pos]
            if ch == "{":
                depth += 1
                pos += 1
            elif ch == "}":
                depth -= 1
                pos += 1
            elif ch == ",":
                pos += 1
            elif ch.isspace():
                pos += 1
            else:
                name = re.match(r"[\w-]+", text[pos:])
                if not name:
                    pos += 1
                    continue
                field = name.group(0).lower()
                value, pos = parse_value(text, pos + len(field))
                fields[field] = value
        venue = fields.get("journal") or fields.get("booktitle") or fields.get("publisher") or ""
        entries.append(
            {
                "key": key,
                "type": kind,
                "author": fields.get("author", ""),
                "title": fields.get("title", ""),
                "year": fields.get("year", ""),
                "venue": venue,
                "doi": fields.get("doi", ""),
                "url": fields.get("url", ""),
                "pdf": fields.get("pdf", ""),
                "note": fields.get("note", ""),
                "bibtex": text[match.start() : pos].strip(),
            }
        )
    return entries


def main() -> None:
    entries = parse_bib(SRC.read_text(encoding="utf-8"))
    entries.sort(key=lambda e: (e["year"] or "0"), reverse=True)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(entries, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {len(entries)} publication(s) to {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
