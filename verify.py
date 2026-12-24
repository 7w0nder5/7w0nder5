"""Check the bundled lab files offline with Python 3.9+."""
from hashlib import sha256
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
MANIFEST_SHA256 = "a1358c24dd080ae502a9130e34136c07bbbb9e47aeff3c16c6d9d1e6d1c90d7e"


def check():
    manifest = (ROOT / "sources.json").read_bytes()
    if sha256(manifest).hexdigest() != MANIFEST_SHA256:
        raise ValueError("sources.json does not match this snapshot")
    projects = json.loads(manifest)
    count = 0
    problems = []
    for record in projects.values():
        for name, item in record["files"].items():
            path = (ROOT / name).resolve()
            if not path.is_relative_to(ROOT) or not path.is_file():
                problems.append(f"{name} missing or outside this folder")
            elif path.stat().st_size != item["bytes"]:
                problems.append(f"{name} has an unexpected size")
            elif sha256(path.read_bytes()).hexdigest() != item["sha256"]:
                problems.append(f"{name} has an unexpected checksum")
            else:
                count += 1
    if problems:
        raise ValueError("\n".join(problems))
    print(f"OK - {count} files verified - {len(projects)} source revisions recorded")


if __name__ == "__main__":
    try:
        check()
    except (OSError, ValueError) as error:
        sys.exit(str(error))
