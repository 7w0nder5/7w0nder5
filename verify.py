"""Check the portfolio and lab files offline with Python 3.9+."""
from hashlib import sha256
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
MANIFEST_SHA256 = "047aaa1d914936548c59c2cf09b5be58084a16886dbd8eec4532aefffa8882c8"


def check():
    manifest = (ROOT / "sources.json").read_bytes()
    if sha256(manifest).hexdigest() != MANIFEST_SHA256:
        raise ValueError("sources.json does not match this snapshot")
    projects = json.loads(manifest)
    included = {name: item for project in projects.values() for name, item in project["files"].items()}
    expected = {}
    for line in (ROOT / "SHA256SUMS").read_text(encoding="utf-8").splitlines():
        digest, name = line.split("  ", 1)
        if name in expected or len(digest) != 64:
            raise ValueError("Invalid or duplicate SHA256SUMS entry")
        expected[name] = digest
    if len(expected) != 42 or not included.keys() <= expected.keys():
        raise ValueError("Incomplete SHA256SUMS index")

    problems = []
    for name, digest in expected.items():
        path = (ROOT / name).resolve()
        item = included.get(name)
        if not path.is_relative_to(ROOT) or not path.is_file():
            problems.append(f"{name} missing or outside this folder")
        elif item and path.stat().st_size != item["bytes"]:
            problems.append(f"{name} has an unexpected size")
        elif (item and digest != item["sha256"]) or sha256(path.read_bytes()).hexdigest() != digest:
            problems.append(f"{name} has an unexpected checksum")
    if problems:
        raise ValueError("\n".join(problems))
    print(f"OK - {len(expected)} files verified - {len(projects)} source revisions recorded")


if __name__ == "__main__":
    try:
        check()
    except (OSError, ValueError) as error:
        sys.exit(str(error))
