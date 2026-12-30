"""Check the portfolio and lab files offline with Python 3.9+."""
from hashlib import sha256
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parent
MANIFEST_SHA256 = "e4ae546505385a4dcadf873170930942ec962660689490536611b77ad64f1a25"


def check():
    manifest = (ROOT / "sources.json").read_bytes()
    if sha256(manifest).hexdigest() != MANIFEST_SHA256:
        raise ValueError("sources.json does not match this snapshot")
    projects = json.loads(manifest)
    if len(projects) != 20:
        raise ValueError("Expected exactly 20 source revisions")
    included = {}
    for project in projects.values():
        for name, item in project["files"].items():
            if name in included:
                raise ValueError(f"Duplicate source for {name}")
            included[name] = item
    if len(included) != 30 or not {
        "labs/020-rate.html", "labs/020-uniform.html", "labs/019-telemetry.html"
    } <= included.keys():
        raise ValueError("Incomplete set of bundled project files")
    expected = {}
    for line in (ROOT / "SHA256SUMS").read_text(encoding="utf-8").splitlines():
        digest, name = line.split("  ", 1)
        if name in expected or len(digest) != 64:
            raise ValueError("Invalid or duplicate SHA256SUMS entry")
        expected[name] = digest
    required = {"assets/7w0nder5-projects.pdf", "assets/7w0nder5-projects-en.pdf"}
    if len(expected) != 51 or not (required | included.keys()) <= expected.keys():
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
