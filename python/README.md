# vnlogos for Python

Look up bank and merchant logos, Vietnamese and international, dishes, line icons, and tech and Web3
logos, and match the merchant names on card statements to brands. The package includes the same catalog and PNG/SVG files as the
JavaScript package, works offline and has no dependencies.

## Install

```sh
python -m pip install vnlogos
```

Python 3.10 or newer.

## Use

```python
from pathlib import Path

from vnlogos import data_uri, get_dish, get_line, get_tech, inline_svg, logo_url, match_brand, read_logo

brand = match_brand("Bách hoá xanh Q7")
if brand:
    print(brand["name"])  # Bách Hoá Xanh
    # For HTML email, PDF reports and notebooks: no file to host.
    html = f'<img src="{data_uri(brand)}" width="32" alt="{brand["name"]}">'

dish = get_dish("pho-bo")
print(logo_url(dish, base_url="/static/logos", variant="seal"))
# /static/logos/dishes/pho-bo-seal.svg

seal = read_logo(dish, variant="seal")
if seal is not None:
    Path("pho-bo-seal.svg").write_bytes(seal)

# Line icons draw in currentColor, so inline markup takes the text colour around it.
icon = inline_svg(get_line("khue-van-cac"))

# Tech logos: languages, frameworks, cloud and dev tools, as SVG.
python = get_tech("python")
print(python["categories"], logo_url(python, variant="mono"))  # ['languages'] /logos/tech/python-mono.svg
```

Match a whole statement, for example with pandas:

```python
df["brand"] = df["merchant"].map(lambda name: (match_brand(name) or {}).get("id"))
```

| API | Result |
| --- | --- |
| `brands()`, `banks()`, `dishes()`, `lines()`, `tech()`, `flags()` | List of catalog dictionaries in catalog order |
| `tech_categories()` | The tech groups: `{"slug": "languages", "name": "Languages"}`, … |
| `get_brand(id)`, `get_bank(id)`, `get_dish(id)`, `get_line(id)`, `get_tech(id)`, `get_flag(code)` | A catalog dictionary, or `None` for an unknown ID |
| `match_brand(merchant)` | The matched brand dictionary, or `None` |
| `tokens(text)` | Lowercase words with Vietnamese accents removed |
| `logo_url(entry, base_url="/logos", variant="color")` | A URL or path under `base_url`, or `None` if there is no logo |
| `read_logo(entry, variant="color")` | The bundled SVG or PNG as bytes, or `None` if there is no logo |
| `data_uri(entry, variant="color")` | The logo as a base64 `data:` URI, or `None` if there is no logo |
| `inline_svg(entry, variant="color")` | The SVG markup as a string, or `None` for a PNG or a missing logo |

Dictionary keys match the shared catalog, including `notWith` and `provinceName`. The package is
typed: `Brand`, `Bank`, `Dish`, `Line`, `Tech`, `TechCategory`, `Flag` and `LogoFile` are `TypedDict`s, so editors and type checkers
know the keys. Bank variants are `color`, `mono` and `round`, with `color` as the fallback. Dish variants are
`icon` and `seal`, with `icon` as the fallback. Tech variants are `icon`, `mono`, `dark` and
`round`, with `icon` as the fallback. Flag variants are `icon` (4:3), `square` and `round`. Brands have the tile, and `wordmark` (the full
logo with the name) when there is one, with the tile as the fallback. Line icons have one file each.

Merchant matching ignores case and Vietnamese accents. It checks whole words, picks the earliest match,
and breaks ties with the longest alias. It also accepts compact spellings that span the full input.
One- and two-letter aliases require the full input to match. An entry's `notWith` terms can exclude it.

## VietQR

`vnlogos.vietqr` writes and reads the text inside a VietQR bank-transfer code (NAPAS, EMVCo), the
one any Vietnamese bank app scans. The NAPAS BIN of each bank is the `bin` key of its catalog entry,
so the code and the logo come from the same record. Draw the text with any QR library, such as `qrcode`.

```python
from vnlogos.vietqr import bank_for_vietqr, parse_vietqr, vietqr

text = vietqr("vcb", "0123456789", amount=45000, note="Cà phê")  # "000201010212…63049705"
parse_vietqr(text)  # {"bin": "970436", "bank": "vcb", "account": "0123456789", "amount": 45000, "note": "Ca phe"}
bank_for_vietqr("MBBank")  # {"id": "mbb", "name": "MB Bank", "bin": "970422", "logo": "banks/mbb.svg"}
```

| API | Result |
| --- | --- |
| `vietqr(bank, account, amount=None, note=None)` | The QR text, or `None` for an unknown bank or an account that is not 4 to 19 letters and digits |
| `parse_vietqr(text)` | `{"bin", "bank", "account", "amount", "note"}`, or `None` if the text is not a VietQR transfer; `bank` is `None` for a BIN vnlogos has no logo for |
| `bank_for_vietqr(key)` | `{"id", "name", "bin", "logo"}` by vnlogos id, BIN or name (any case, spaces and accents), or `None` |
| `bins()`, `bank_by_bin()`, `vietqr_banks()` | BIN by bank id, bank id by BIN, and every bank with its BIN and logo file |
| `crc16(text)`, `crc_ok(text)`, `read_tlv(text)` | The checksum, whether a scanned code's checksum matches, and the code split into its tags |
| `plain(text)`, `clean_account(account)`, `account_ok(account)` | The note as bank apps take it (plain ASCII), and the account cleaned and checked |

`bank` is a vnlogos bank id (`"vcb"`) or any six-digit BIN. `amount` is whole đồng; leave it out for a
code the payer fills in. The note is folded to plain ASCII and cut to `NOTE_MAX` (25) characters. The
output matches the npm package's `vnlogos/vietqr` byte for byte.

## Build from source

Building needs Node.js 18 or newer as well, because the catalog comes from the same generator as
the npm package. From the repository root:

```sh
python -m pip install .        # or -e . for an editable install
python -m pip install build
python -m build --outdir dist/python
```

Install the wheel from `dist/python` into your test environment, then run:

```sh
python -m unittest discover -s python/tests
```

Bank, brand and tech logos belong to their owners. See
[TRADEMARKS.md](https://github.com/RinNguyens/vnlogos/blob/main/TRADEMARKS.md) for usage terms.
