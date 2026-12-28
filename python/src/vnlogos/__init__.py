"""Vietnamese and international logos, dishes, line icons, tech logos, country flags and merchant statement matching."""

import base64
import json
import re
import unicodedata
from collections.abc import Mapping
from copy import deepcopy
from functools import cache
from importlib.metadata import version
from importlib.resources import files
from itertools import groupby
from typing import Any

from ._types import Bank, BankLogos, Brand, Dish, DishLogos, Flag, FlagLogos, FlagNames, Line, LogoFile, Tech, TechCategory, TechLogos, Verified

__all__ = [
    "__version__",
    "Bank",
    "BankLogos",
    "Brand",
    "Dish",
    "DishLogos",
    "Flag",
    "FlagLogos",
    "FlagNames",
    "Line",
    "LogoFile",
    "Tech",
    "TechCategory",
    "TechLogos",
    "Verified",
    "banks",
    "brands",
    "data_uri",
    "dishes",
    "flags",
    "get_bank",
    "get_brand",
    "get_dish",
    "get_flag",
    "get_line",
    "get_tech",
    "inline_svg",
    "lines",
    "logo_url",
    "match_brand",
    "read_logo",
    "tech",
    "tech_categories",
    "tokens",
]

__version__ = version("vnlogos")

Entry = dict[str, Any]
KINDS = ("brands", "banks", "dishes", "lines", "tech", "flags")


@cache
def _meta() -> dict[str, Any]:
    return json.loads(files(__name__).joinpath("meta.json").read_text(encoding="utf-8"))


@cache
def _catalog() -> dict[str, dict[str, Entry]]:
    data = _meta()
    return {kind: {entry["id"]: entry for entry in data[kind]} for kind in KINDS}


def brands() -> list[Brand]:
    """List merchant brands in catalog order."""
    return deepcopy(list(_catalog()["brands"].values()))


def banks() -> list[Bank]:
    """List banks in catalog order."""
    return deepcopy(list(_catalog()["banks"].values()))


def dishes() -> list[Dish]:
    """List dishes in catalog order."""
    return deepcopy(list(_catalog()["dishes"].values()))


def lines() -> list[Line]:
    """List line icons in catalog order."""
    return deepcopy(list(_catalog()["lines"].values()))


def tech() -> list[Tech]:
    """List tech logos (languages, frameworks, cloud, dev tools) in catalog order."""
    return deepcopy(list(_catalog()["tech"].values()))


def flags() -> list[Flag]:
    """List the flags of countries, territories and a few regions, by code."""
    return deepcopy(list(_catalog()["flags"].values()))


def tech_categories() -> list[TechCategory]:
    """List the tech groups: ``{"slug": "languages", "name": "Languages"}``, …"""
    return deepcopy(_meta()["techCategories"])


def get_brand(id: str) -> Brand | None:
    """Look up a brand by its catalog ID."""
    return deepcopy(_catalog()["brands"].get(id))


def get_bank(id: str) -> Bank | None:
    """Look up a bank by its short code."""
    return deepcopy(_catalog()["banks"].get(id))


def get_dish(id: str) -> Dish | None:
    """Look up a dish by its catalog ID."""
    return deepcopy(_catalog()["dishes"].get(id))


def get_line(id: str) -> Line | None:
    """Look up a line icon by its catalog ID."""
    return deepcopy(_catalog()["lines"].get(id))


def get_tech(id: str) -> Tech | None:
    """Look up a tech logo by its catalog ID: ``get_tech("python")``."""
    return deepcopy(_catalog()["tech"].get(id))


def get_flag(code: str) -> Flag | None:
    """Look up a flag by its code or ID: ``get_flag("vn")`` or ``get_flag("flag-vn")``."""
    flags = _catalog()["flags"]
    return deepcopy(flags.get(code) or flags.get(f"flag-{code}"))


def _logo(entry: Mapping[str, Any] | None, variant: str) -> Mapping[str, Any] | None:
    if not entry:
        return None
    if variant == "wordmark" and entry.get("wordmark"):
        return entry["wordmark"]
    logos = entry.get("logos", {})
    return entry.get("logo") or logos.get(variant) or logos.get("color") or logos.get("icon")


def _logo_file(entry: Mapping[str, Any] | None, variant: str) -> str | None:
    logo = _logo(entry, variant)
    return logo["file"] if logo else None


def logo_url(
    entry: Mapping[str, Any] | None, base_url: str = "/logos", variant: str = "color"
) -> str | None:
    """Join a logo's catalog path to the given base URL or path."""
    file = _logo_file(entry, variant)
    return f"{base_url.rstrip('/')}/{file}" if file else None


@cache
def _asset_files() -> frozenset[str]:
    paths = set()
    for entries in _catalog().values():
        for entry in entries.values():
            logo = entry.get("logo")
            if logo:
                paths.add(logo["file"])
            paths.update(logo["file"] for logo in entry.get("logos", {}).values())
    return frozenset(paths)


def read_logo(entry: Mapping[str, Any] | None, variant: str = "color") -> bytes | None:
    """Read the selected PNG or SVG from the installed package."""
    file = _logo_file(entry, variant)
    if file is None or file not in _asset_files():
        return None
    return files(__name__).joinpath("logos", *file.split("/")).read_bytes()


def data_uri(entry: Mapping[str, Any] | None, variant: str = "color") -> str | None:
    """The selected logo as a base64 ``data:`` URI for HTML email, PDFs and notebooks."""
    content = read_logo(entry, variant)
    if content is None:
        return None
    mime = "image/svg+xml" if _logo(entry, variant)["format"] == "svg" else "image/png"
    return f"data:{mime};base64,{base64.b64encode(content).decode('ascii')}"


# Anything before the <svg> tag: XML declaration, editor comments, DOCTYPE.
_PROLOG = re.compile(r"^(?:\s+|<\?.*?\?>|<!--.*?-->|<!DOCTYPE[^>]*>)*", re.DOTALL)


def inline_svg(entry: Mapping[str, Any] | None, variant: str = "color") -> str | None:
    """The selected logo's SVG markup, ready to put in HTML, or ``None`` for a PNG logo.

    Line icons and tech ``mono`` logos use ``currentColor``, so inline markup takes the
    surrounding text colour.
    """
    logo = _logo(entry, variant)
    if logo is None or logo["format"] != "svg":
        return None
    content = read_logo(entry, variant)
    if content is None:
        return None
    return _PROLOG.sub("", content.decode("utf-8"), count=1)


def tokens(text: str | None) -> list[str]:
    """Split text into lowercase words without Vietnamese accents."""
    if text is None:
        return []
    plain = "".join(
        char for char in unicodedata.normalize("NFD", text) if not "\u0300" <= char <= "\u036f"
    )
    lower = plain.lower().replace("đ", "d")
    return ["".join(chars) for is_word, chars in groupby(lower, str.isalnum) if is_word]


@cache
def _brand_index():
    index = []
    for brand in _catalog()["brands"].values():
        aliases = dict.fromkeys(tuple(tokens(name)) for name in (brand["name"], *brand["aliases"]))
        exclusions = [tuple(tokens(name)) for name in brand.get("notWith", ())]
        index.append((brand, [(alias, "".join(alias)) for alias in aliases if alias], exclusions))
    return index


def _first_index(needle: tuple[str, ...], words: tuple[str, ...]) -> int | None:
    length = len(needle)
    for start in range(len(words) - length + 1):
        if words[start : start + length] == needle:
            return start
    return None


def match_brand(merchant: str | None) -> Brand | None:
    """Match a statement name by earliest token position, then longest alias."""
    words = tuple(tokens(merchant))
    if not words:
        return None

    compact = "".join(words)
    best = None
    best_rank = None
    for brand, aliases, exclusions in _brand_index():
        if any(_first_index(exclusion, words) is not None for exclusion in exclusions):
            continue
        for alias, joined in aliases:
            if len(joined) <= 2:
                start = 0 if words == alias else None
            elif compact == joined:
                start = 0
            else:
                start = _first_index(alias, words)
            if start is None:
                continue
            rank = (start, -len(joined))
            if best_rank is None or rank < best_rank:
                best, best_rank = brand, rank
    return deepcopy(best)
