"""Catalog entry types. They match the TypeScript types in the npm package."""

from typing import Literal, TypedDict


class LogoFile(TypedDict):
    """A logo file: ``file`` is its path under ``logos/``, such as ``"brands/gs25.png"``."""

    file: str
    format: Literal["png", "svg"]
    width: int | None
    height: int | None
    bytes: int


class _VerifiedOptional(TypedDict, total=False):
    guidelines: str


class Verified(_VerifiedOptional):
    """An official brand page: the brand proved it owns ``domain`` by a DNS TXT record (vnlogos.com/claim/)."""

    domain: str
    date: str
    """The day the claim was reviewed, ``YYYY-MM-DD``."""


class _BrandOptional(TypedDict, total=False):
    notWith: list[str]
    website: str
    verified: Verified
    wordmark: LogoFile
    """The full logo with the name in it, an SVG for light backgrounds. Missing when there is none."""


# "global" is a Python keyword, so the key is declared the functional way: brand.get("global").
_BrandGlobal = TypedDict("_BrandGlobal", {"global": Literal[True]}, total=False)


class Brand(_BrandOptional, _BrandGlobal):
    """A merchant brand as it appears on card statements. ``global`` is True for international brands (vnlogos.com/global/)."""

    id: str
    name: str
    mark: str
    background: str
    foreground: str
    aliases: list[str]
    category: str
    logo: LogoFile | None


class BankLogos(TypedDict, total=False):
    color: LogoFile
    mono: LogoFile
    round: LogoFile


class _BankOptional(TypedDict, total=False):
    website: str
    type: str
    binOf: str
    verified: Verified


class Bank(_BankOptional):
    """A bank. ``logos`` holds ``color``, the ``round`` icon and, for some banks, a one-colour ``mono`` mask."""

    id: str
    name: str
    fullName: str
    """Legal name, as the VietQR bank list gives it."""
    aliases: list[str]
    bin: str
    """NAPAS bank id, six digits: what a VietQR transfer code names the bank by (``vnlogos.vietqr``)."""
    color: str
    accent: str
    cardsUrl: str
    logos: BankLogos
    oneColour: bool


class DishLogos(TypedDict):
    icon: LogoFile
    seal: LogoFile


class Dish(TypedDict):
    """A dish with an SVG icon and a round seal, both 200 × 200."""

    id: str
    name: str
    english: str
    region: Literal["bac", "trung", "nam"]
    place: str
    description: str
    background: str
    color: str
    seal: list[str]
    logos: DishLogos


class Line(TypedDict):
    """A 24 × 24 line icon drawn with ``stroke="currentColor"``."""

    id: str
    name: str
    province: str
    provinceName: str
    region: Literal["bac", "trung", "nam", "ca-nuoc"]
    oldProvince: str
    place: str
    logo: LogoFile


class TechLogos(TypedDict, total=False):
    icon: LogoFile
    mono: LogoFile
    dark: LogoFile


class TechCategory(TypedDict):
    """A tech group: ``{"slug": "languages", "name": "Languages"}``."""

    slug: str
    name: str


class Tech(TypedDict):
    """A tech logo (language, framework, cloud, dev tool) as SVG.

    ``logos["icon"]`` is in colour; ``mono`` is one colour (use it as a mask) and ``dark`` is for
    dark backgrounds, when the logo has them.
    """

    id: str
    name: str
    aliases: list[str]
    categories: list[str]
    hex: str | None
    website: str | None
    guidelines: str | None
    logos: TechLogos


class FlagLogos(TypedDict):
    icon: LogoFile
    square: LogoFile
    round: LogoFile


class FlagNames(TypedDict):
    vi: str
    ko: str
    ja: str
    zh: str
    fr: str
    hi: str


class _FlagOptional(TypedDict, total=False):
    parent: str
    """The code of the country a region belongs to: ``gb`` for Scotland."""


class Flag(_FlagOptional):
    """A flag as SVG: ``icon`` is 4:3, ``square`` 1:1, ``round`` a circle. ``name`` is English."""

    id: str
    code: str
    name: str
    names: FlagNames
    group: str
    """The continent, ``regions`` or ``organizations``."""
    alpha3: str | None
    numeric: str | None
    emoji: str | None
    capital: str | None
    colors: list[str]
    aliases: list[str]
    logos: FlagLogos
