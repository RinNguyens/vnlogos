"""Vietnamese addresses since 1 July 2025: province (tỉnh, thành phố), then ward (phường, xã, đặc khu).

Districts are gone. The provinces come from ``data/provinces.json`` and the wards from
``data/wards.json``, through the same build as the npm package's ``vnlogos/address``
(``src/address.js``): keep the two in step. Until the official ward list is imported, the build has
none, and the ward functions raise :class:`NoWardsError`; :class:`Address` takes a list of your own.

    from vnlogos.address import province, search_provinces
    province("hcm")["fullName"]                 # "Thành phố Hồ Chí Minh"
    search_provinces("binh duong")[0]["name"]   # "Hồ Chí Minh": merged into it on 1/7/2025
"""

import re
import unicodedata
from collections.abc import Iterable, Mapping
from copy import deepcopy
from functools import cache
from typing import Any, Literal, TypedDict

from . import _meta

__all__ = [
    "NO_WARDS",
    "Address",
    "NoWardsError",
    "Province",
    "Ward",
    "as_of",
    "fold",
    "has_wards",
    "line_icon",
    "province",
    "provinces",
    "search",
    "search_provinces",
    "ward",
    "wards",
]

NO_WARDS = (
    "vnlogos.address: this build has no ward list yet (data/wards.json is empty until the official "
    "list is imported). Provinces work; for wards pass your own list to Address(provinces, wards)."
)


class NoWardsError(LookupError):
    """Raised by the ward functions while there is no ward list."""


class _ProvinceOptional(TypedDict, total=False):
    aliases: list[str]
    cityResolution: str


class Province(_ProvinceOptional):
    """A province or centrally-run city since 1/7/2025."""

    code: str
    slug: str
    name: str
    fullName: str
    type: Literal["tỉnh", "thành phố"]
    region: Literal["bac", "trung", "nam"]
    mergedFrom: list[str]
    icon: str | None
    wardsResolution: str


class Ward(TypedDict):
    """A ward (phường), commune (xã) or special zone (đặc khu). ``name`` has no type, ``fullName`` has."""

    code: str
    name: str
    fullName: str
    type: Literal["phường", "xã", "đặc khu"]
    provinceCode: str


_TITLE = {"tỉnh": "Tỉnh", "thành phố": "Thành phố", "phường": "Phường", "xã": "Xã", "đặc khu": "Đặc khu"}
_NOT_WORD = re.compile(r"[^a-z0-9]+")
_DIGITS = re.compile(r"^\d+$")


def fold(text: Any) -> str:
    """``"Đắk Lắk"`` → ``"dak lak"``: lower case, no accents, words split by single spaces."""
    decomposed = unicodedata.normalize("NFD", "" if text is None else str(text))
    plain = "".join(c for c in decomposed if not "̀" <= c <= "ͯ")
    plain = plain.replace("đ", "d").replace("Đ", "D").lower()
    return _NOT_WORD.sub(" ", plain).strip()


def _rank(q: str, keys: list[str]) -> float:
    """How well ``q`` matches ``keys`` (best first): lower is better, ``inf`` is no match."""
    best = float("inf")
    words = q.split(" ")
    for i, key in enumerate(keys):
        if not key:
            continue
        spaced = f" {key}"
        if key == q:
            r = 0
        elif key.startswith(q):
            r = 1
        elif f" {q}" in spaced:
            r = 2
        elif q in key:
            r = 3
        elif all(f" {w}" in spaced for w in words):
            r = 4
        else:
            continue
        best = min(best, r * 8 + i)
    return best


def _pad(code: Any, n: int) -> str:
    s = str("" if code is None else code).strip()
    return s.zfill(n) if _DIGITS.match(s) else s


class Address:
    """An address book over the given lists: the built-in ones, or a ward list of your own."""

    def __init__(self, provinces: Iterable[Mapping[str, Any]], wards: Iterable[Mapping[str, Any]] | None = None):
        self._provinces: list[Province] = [deepcopy(dict(p)) for p in provinces]  # type: ignore[misc]
        self._by_code = {p["code"]: p for p in self._provinces}
        self._by_key: dict[str, Province] = {}
        for p in self._provinces:
            for k in [p["slug"], fold(p["name"]), fold(p["fullName"]), *map(fold, p.get("aliases", []))]:
                if k:
                    self._by_key.setdefault(k, p)
        self._pkeys = {
            p["code"]: [fold(p["name"]), fold(p["fullName"]), *map(fold, p.get("aliases", [])), *map(fold, p.get("mergedFrom", []))]
            for p in self._provinces
        }
        listed = list(wards or [])
        self.has_wards = len(listed) > 0
        self._wards: list[Ward] = []
        for w in listed:
            entry = {k: w[k] for k in ("code", "name", "type", "provinceCode")}
            entry["fullName"] = w.get("fullName") or f"{_TITLE.get(w['type'], w['type'])} {w['name']}"
            self._wards.append(entry)  # type: ignore[arg-type]
        self._ward_by_code = {w["code"]: w for w in self._wards}
        self._wards_of: dict[str, list[Ward]] = {p["code"]: [] for p in self._provinces}
        for w in self._wards:
            self._wards_of.setdefault(w["provinceCode"], []).append(w)
        self._wkeys = {w["code"]: [fold(w["name"]), fold(w["fullName"])] for w in self._wards}

    def _need_wards(self) -> None:
        if not self.has_wards:
            raise NoWardsError(NO_WARDS)

    def _province(self, key: Any) -> Province | None:
        if isinstance(key, Mapping):
            key = key.get("code")
        if key is None or key == "":
            return None
        return self._by_code.get(_pad(key, 2)) or self._by_key.get(str(key)) or self._by_key.get(fold(key))

    def provinces(self) -> list[Province]:
        """The 34 provinces, by code."""
        return deepcopy(self._provinces)

    def province(self, key: Any) -> Province | None:
        """By code (``"01"`` or ``1``), slug, name in any case and accents, or an alias (``"HCM"``)."""
        return deepcopy(self._province(key))

    def search_provinces(self, query: str, limit: int = 34) -> list[Province]:
        """Provinces matching a name, an alias or a province merged into it, best first."""
        q = fold(query)
        if not q:
            return deepcopy(self._provinces[:limit])
        code = q.zfill(2) if _DIGITS.match(q) else None
        ranked = [(-1 if p["code"] == code else _rank(q, self._pkeys[p["code"]]), i, p) for i, p in enumerate(self._provinces)]
        hits = sorted((r for r in ranked if r[0] != float("inf")), key=lambda r: (r[0], r[1]))
        return deepcopy([p for _, _, p in hits[:limit]])

    def line_icon(self, key: Any) -> str | None:
        """The province's line icon id in vnlogos (``get_line``), or ``None`` while it has none."""
        p = self._province(key)
        return p["icon"] if p else None

    def wards(self, province: Any) -> list[Ward]:
        """The wards of a province, by code. Raises :class:`NoWardsError` while there is no ward list."""
        self._need_wards()
        p = self._province(province)
        return deepcopy(self._wards_of.get(p["code"], [])) if p else []

    def ward(self, code: Any) -> Ward | None:
        """A ward by its five-digit code (``"00004"`` or ``4``)."""
        self._need_wards()
        return deepcopy(self._ward_by_code.get(_pad(code, 5)))

    def search(self, query: str, province: Any = None, limit: int = 20) -> list[Ward]:
        """Wards matching a name or code, best first, accents and case ignored."""
        self._need_wards()
        q = fold(query)
        within = None
        if province not in (None, ""):
            within = self._province(province)
            if within is None:
                return []
        pool = self._wards_of.get(within["code"], []) if within else self._wards
        if not q:
            return deepcopy(pool[:limit])
        code = q.zfill(5) if _DIGITS.match(q) else None
        ranked = [(-1 if w["code"] == code else _rank(q, self._wkeys[w["code"]]), len(w["name"]), i, w) for i, w in enumerate(pool)]
        hits = sorted((r for r in ranked if r[0] != float("inf")), key=lambda r: r[:3])
        return deepcopy([w for *_, w in hits[:limit]])


@cache
def _built_in() -> Address:
    data = _meta()["address"]
    return Address(data["provinces"], data["wards"])


def as_of() -> dict[str, str | None]:
    """When the lists were checked: ``{"provinces": "2026-12-12", "wards": None}`` until wards are imported."""
    return dict(_meta()["address"]["asOf"])


def has_wards() -> bool:
    """False until the build has the official ward list; the ward functions raise meanwhile."""
    return _built_in().has_wards


def provinces() -> list[Province]:
    """The 34 provinces since 1/7/2025, by code."""
    return _built_in().provinces()


def province(key: Any) -> Province | None:
    """By code (``"01"`` or ``1``), slug (``"ha-noi"``), name in any case and accents, or an alias."""
    return _built_in().province(key)


def search_provinces(query: str, limit: int = 34) -> list[Province]:
    """Provinces matching a name, an alias or a province merged into it (``"Bình Dương"`` → Hồ Chí Minh)."""
    return _built_in().search_provinces(query, limit)


def line_icon(key: Any) -> str | None:
    """The province's line icon id, or ``None`` while it has none."""
    return _built_in().line_icon(key)


def wards(province: Any) -> list[Ward]:
    """The wards of a province. Raises :class:`NoWardsError` while the build has no ward list."""
    return _built_in().wards(province)


def ward(code: Any) -> Ward | None:
    """A ward by its five-digit code. Raises :class:`NoWardsError` while the build has no ward list."""
    return _built_in().ward(code)


def search(query: str, province: Any = None, limit: int = 20) -> list[Ward]:
    """Wards matching a name or code, best first. Raises :class:`NoWardsError` while there is no ward list."""
    return _built_in().search(query, province, limit)
