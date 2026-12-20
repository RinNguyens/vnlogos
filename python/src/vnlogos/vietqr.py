"""VietQR: the text inside a bank-transfer QR code, as NAPAS publishes it.

An EMVCo merchant-presented QR with the bank and account in tag 38. Any Vietnamese bank app reads
it and fills in the bank, the account, and the amount and note when given. The NAPAS BIN of each
bank comes from the same catalog as the logos (``bin`` in ``data/banks.json``). The JavaScript
package has the same functions in ``vnlogos/vietqr`` (``src/vietqr.js``): keep the two in step.

    from vnlogos.vietqr import vietqr
    vietqr("vcb", "0123456789", amount=45000, note="Cà phê")  # "000201010212385400…"
"""

import math
import re
import unicodedata
from functools import cache
from typing import TypedDict

from . import _meta

__all__ = [
    "NOTE_MAX",
    "Parsed",
    "VietqrBank",
    "account_ok",
    "bank_by_bin",
    "bank_for_vietqr",
    "bins",
    "clean_account",
    "crc16",
    "crc_ok",
    "parse_vietqr",
    "plain",
    "read_tlv",
    "vietqr",
    "vietqr_banks",
]

NOTE_MAX = 25

# Largest amount the code carries: its amount tag holds at most 13 characters.
AMOUNT_MAX = 9_999_999_999_999
"""Longest transfer note, in characters, that the code carries."""


class VietqrBank(TypedDict):
    """A bank a VietQR code can name, with its logo file under ``logos/`` (``None`` while it has none)."""

    id: str
    name: str
    bin: str
    logo: str | None


class Parsed(TypedDict):
    """A transfer read back out of VietQR text. ``bank`` is ``None`` for a BIN vnlogos has no logo for."""

    bin: str
    bank: str | None
    account: str
    amount: int | float
    note: str


@cache
def _banks() -> tuple[VietqrBank, ...]:
    return tuple(
        {
            "id": b["id"],
            "name": b["name"],
            "bin": b["bin"],
            "logo": (b.get("logos", {}).get("color") or {}).get("file"),
        }
        for b in _meta()["banks"]
    )


@cache
def _bin_of() -> dict[str, str]:
    return {b["id"]: b["bin"] for b in _banks()}


@cache
def _id_of() -> dict[str, str]:
    # a BIN two entries share (Bảo Kim and its ViCasso wallet) gives the first
    return {b["bin"]: b["id"] for b in reversed(_banks())}


def vietqr_banks() -> list[VietqrBank]:
    """Every bank in vnlogos with its BIN and logo file, in catalog order."""
    return [dict(b) for b in _banks()]  # type: ignore[misc]


def bins() -> dict[str, str]:
    """NAPAS bank ids (BIN) by vnlogos bank id: ``bins()["vcb"]`` is ``"970436"``."""
    return dict(_bin_of())


def bank_by_bin() -> dict[str, str]:
    """vnlogos bank id by NAPAS BIN: ``bank_by_bin()["970436"]`` is ``"vcb"``."""
    return dict(_id_of())


def _tlv(id: str, value: str) -> str:
    return f"{id}{len(value):02d}{value}"


def crc16(text: str) -> str:
    """CRC-16/CCITT-FALSE (poly 0x1021, start 0xFFFF) of the UTF-8 bytes, as four upper-case hex digits."""
    crc = 0xFFFF
    for byte in text.encode("utf-8"):
        crc ^= byte << 8
        for _ in range(8):
            crc = ((crc << 1) ^ 0x1021) & 0xFFFF if crc & 0x8000 else (crc << 1) & 0xFFFF
    return f"{crc:04X}"


def plain(text: str) -> str:
    """``"Cà phê Mộc"`` → ``"Ca phe Moc"``: what bank apps accept in a transfer note."""
    s = "".join(c for c in unicodedata.normalize("NFD", text) if not "̀" <= c <= "ͯ")
    s = s.replace("đ", "d").replace("Đ", "D")
    s = re.sub(r"[^A-Za-z0-9 ]+", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def clean_account(account: str) -> str:
    """``"0123 456-789"`` → ``"0123456789"``."""
    return re.sub(r"[\s.-]+", "", account).upper()


def account_ok(account: str) -> bool:
    """4 to 19 letters and digits once cleaned."""
    return re.fullmatch(r"[0-9A-Z]{4,19}", clean_account(account)) is not None


def _six_digits(s: str) -> bool:
    return re.fullmatch(r"[0-9]{6}", s) is not None


def vietqr(bank: str, account: str, amount: float | None = None, note: str | None = None) -> str | None:
    """The QR text for a transfer, or ``None`` when the bank, account or amount can't make one.

    ``bank`` is a vnlogos bank id (``"vcb"``) or a six-digit NAPAS BIN. ``amount`` is whole đồng,
    up to 13 digits; leave it out for a stand where the payer types the amount. ``note`` is folded
    to plain ASCII and cut to 25 characters.
    """
    bin = _bin_of().get(bank) or (bank if _six_digits(bank) else None)
    account = clean_account(account)
    if not bin or not account_ok(account):
        return None
    # Whole đồng, rounded half up as JavaScript does. Nothing, zero or less leaves the amount to the
    # payer; more than the 13 characters the amount tag holds (inf, 1e21) makes no code.
    n = 0
    if amount and math.isfinite(amount):
        n = math.floor(amount + 0.5)
    elif amount == math.inf:
        return None
    if n > AMOUNT_MAX:
        return None
    money = str(n) if n >= 1 else ""
    text = plain(note or "")[:NOTE_MAX].strip()
    merchant = _tlv("00", "A000000727") + _tlv("01", _tlv("00", bin) + _tlv("01", account)) + _tlv("02", "QRIBFTTA")
    body = "".join(
        [
            _tlv("00", "01"),
            _tlv("01", "12" if money else "11"),
            _tlv("38", merchant),
            _tlv("53", "704"),
            _tlv("54", money) if money else "",
            _tlv("58", "VN"),
            _tlv("62", _tlv("08", text)) if text else "",
        ]
    ) + "6304"
    return body + crc16(body)


def read_tlv(text: str) -> dict[str, str]:
    """QR text split into its tags: ``{"00": "01", "38": "...", ...}``. Stops at the first broken tag."""
    out: dict[str, str] = {}
    i = 0
    while i + 4 <= len(text):
        id, size = text[i : i + 2], text[i + 2 : i + 4]
        if not re.fullmatch(r"[0-9]{2}", id) or not re.fullmatch(r"[0-9]{2}", size):
            break
        n = int(size)
        if i + 4 + n > len(text):
            break
        out[id] = text[i + 4 : i + 4 + n]
        i += 4 + n
    return out


def crc_ok(text: str) -> bool:
    """The text ends in a CRC tag (``6304…``) that matches the rest."""
    return re.search(r"6304[0-9A-Fa-f]{4}\Z", text) is not None and crc16(text[:-4]) == text[-4:].upper()


def _amount(s: str | None) -> int | float:
    if not s:
        return 0
    if re.fullmatch(r"[0-9]+", s):
        return int(s)
    if re.fullmatch(r"[0-9]*\.[0-9]+|[0-9]+\.[0-9]*", s):
        return float(s)
    return 0


def parse_vietqr(text: str) -> Parsed | None:
    """A transfer read back out of VietQR text (from a bank app's own QR, say), or ``None``."""
    top = read_tlv(text.strip())
    if not top.get("38"):
        return None
    m = read_tlv(top["38"])
    if m.get("00") != "A000000727" or not m.get("01"):
        return None
    b = read_tlv(m["01"])
    if not _six_digits(b.get("00", "")) or not b.get("01"):
        return None
    extra = read_tlv(top["62"]) if top.get("62") else {}
    return {
        "bin": b["00"],
        "bank": _id_of().get(b["00"]),
        "account": b["01"],
        "amount": _amount(top.get("54")),
        "note": extra.get("08", ""),
    }


def _fold(s: str) -> str:
    return plain(s).replace(" ", "").lower()


@cache
def _by_key() -> dict[str, VietqrBank]:
    out: dict[str, VietqrBank] = {}
    for b in _banks():
        for k in (b["id"], b["bin"], _fold(b["name"])):
            out.setdefault(k, b)
    return out


def bank_for_vietqr(key: str | None) -> VietqrBank | None:
    """The bank behind a VietQR code, by vnlogos id, NAPAS BIN or name.

    Any case, spaces and accents: ``"vcb"``, ``"970436"``, ``"Vietcombank"``, ``"MBBank"``. Gives
    ``{"id", "name", "bin", "logo"}`` with ``logo`` the file under ``logos/`` (``"banks/vcb.svg"``),
    or ``None`` for a bank vnlogos does not have.
    """
    if key is None:
        return None
    s = str(key).strip()
    index = _by_key()
    b = index.get(s.lower()) or index.get(s) or index.get(_fold(s))
    return dict(b) if b else None  # type: ignore[return-value]
