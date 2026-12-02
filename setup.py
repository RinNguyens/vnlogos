"""Build the Python package from the same data and logos as the npm package."""

import json
import shutil
import subprocess
from pathlib import Path

from setuptools import setup
from setuptools.command.build_py import build_py

ROOT = Path(__file__).resolve().parent


class BuildPython(build_py):
    def run(self):
        super().run()
        # An editable install imports from the source tree, so the generated files go there.
        if self.editable_mode:
            package = ROOT / "python" / "src" / "vnlogos"
        else:
            package = Path(self.build_lib).resolve() / "vnlogos"
        metadata = package / "meta.json"
        node = shutil.which("node")
        if node is None:
            raise RuntimeError("Node.js 18 or newer is required to build vnlogos from source")
        subprocess.run(
            [node, str(ROOT / "scripts" / "build.mjs"), "--metadata", str(metadata)],
            cwd=ROOT,
            check=True,
        )

        # Recreate the asset directory so rebuilds cannot ship removed logos.
        logos = package / "logos"
        if logos.exists():
            shutil.rmtree(logos)
        shutil.copytree(ROOT / "logos", logos, ignore=shutil.ignore_patterns(".*"))


setup(
    version=json.loads((ROOT / "package.json").read_text(encoding="utf-8"))["version"],
    cmdclass={"build_py": BuildPython},
)
