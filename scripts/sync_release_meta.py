#!/usr/bin/env python3
"""Sync Mint installer metadata (size_mb & SHA-256) into public/version.json and src/data/siteConfig.js.

Usage:
    python scripts/sync_release_meta.py
    python scripts/sync_release_meta.py --installer "C:\\path\\to\\Mint_Setup.exe" --version "1.0.0"
    python scripts/sync_release_meta.py --check
"""

from __future__ import annotations

import argparse
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_INSTALLER = ROOT.parent / "mint_server" / "build" / "dist" / "Mint_Setup.exe"
VERSION_JSON = ROOT / "public" / "version.json"
SITE_CONFIG = ROOT / "src" / "data" / "siteConfig.js"


def compute_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest().upper()


def compute_size_mb(path: Path) -> float:
    return round(path.stat().st_size / (1024 * 1024), 2)


def update_version_json(
    size_mb: float,
    sha256: str,
    version: str | None,
    download_url: str | None,
    installer_name: str,
    released_at: str | None,
) -> dict:
    data = json.loads(VERSION_JSON.read_text(encoding="utf-8")) if VERSION_JSON.exists() else {}
    data["installer_name"] = installer_name
    data["size_mb"] = size_mb
    data["sha256"] = sha256
    if version:
        data["version"] = version
    if download_url is not None:
        data["download_url"] = download_url
    if released_at:
        data["released_at"] = released_at
    VERSION_JSON.write_text(json.dumps(data, indent=2) + "\n", encoding="utf-8")
    return data


def update_site_config(
    size_mb: float,
    sha256: str,
    version: str | None,
    download_url: str | None,
    installer_name: str,
    released_at: str | None,
) -> None:
    text = SITE_CONFIG.read_text(encoding="utf-8")
    text = re.sub(r'(sizeMb:\s*)[0-9.]+', rf'\g<1>{size_mb:.2f}', text, count=1)
    if re.search(r'export const SHA256\s*=\s*"[^"]*"', text):
        text = re.sub(r'(export const SHA256\s*=\s*")[^"]*(")', rf'\g<1>{sha256}\g<2>', text, count=1)
    else:
        text = re.sub(r'(sha256:\s*")[^"]*(")', rf'\g<1>{sha256}\g<2>', text, count=1)
    text = re.sub(r'(installerName:\s*")[^"]*(")', rf'\g<1>{installer_name}\g<2>', text, count=1)
    if version:
        text = re.sub(r'(version:\s*")[^"]*(")', rf'\g<1>{version}\g<2>', text, count=1)
    if download_url is not None:
        if re.search(r'export const DOWNLOAD_URL\s*=\s*"[^"]*"', text):
            text = re.sub(r'(export const DOWNLOAD_URL\s*=\s*")[^"]*(")', rf'\g<1>{download_url}\g<2>', text, count=1)
        else:
            text = re.sub(r'(downloadUrl:\s*")[^"]*(")', rf'\g<1>{download_url}\g<2>', text, count=1)
    if released_at:
        text = re.sub(r'(releasedAt:\s*")[^"]*(")', rf'\g<1>{released_at}\g<2>', text, count=1)
    SITE_CONFIG.write_text(text, encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description="Sync Mint installer SHA-256 and size into website metadata.")
    parser.add_argument("--installer", type=Path, default=DEFAULT_INSTALLER, help="Path to Mint_Setup.exe")
    parser.add_argument("--version", type=str, default=None, help="Override release version string")
    parser.add_argument("--download-url", type=str, default=None, help="Override download URL")
    parser.add_argument("--released-at", type=str, default=None, help="Override release date (YYYY-MM-DD)")
    parser.add_argument("--check", action="store_true", help="Verify version.json and siteConfig.js match the installer without modifying files")
    args = parser.parse_args()

    installer = args.installer.resolve()
    if not installer.exists():
        print(f"ERROR: Installer not found at {installer}", file=sys.stderr)
        return 1

    size_mb = compute_size_mb(installer)
    sha256 = compute_sha256(installer)
    installer_name = installer.name

    if args.check:
        data = json.loads(VERSION_JSON.read_text(encoding="utf-8"))
        cfg = SITE_CONFIG.read_text(encoding="utf-8")
        json_ok = data.get("sha256") == sha256 and float(data.get("size_mb", -1)) == size_mb
        cfg_ok = sha256 in cfg and f"{size_mb:.2f}" in cfg
        print(f"Installer : {installer}")
        print(f"Size (MB) : {size_mb:.2f}")
        print(f"SHA-256   : {sha256}")
        print(f"version.json match : {'OK' if json_ok else 'MISMATCH'}")
        print(f"siteConfig.js match: {'OK' if cfg_ok else 'MISMATCH'}")
        return 0 if (json_ok and cfg_ok) else 2

    update_version_json(size_mb, sha256, args.version, args.download_url, installer_name, args.released_at)
    update_site_config(size_mb, sha256, args.version, args.download_url, installer_name, args.released_at)
    print(f"Synced {installer_name}: {size_mb:.2f} MB | SHA-256: {sha256}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
