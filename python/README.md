# vnlogos for Python

Look up Vietnamese bank and merchant logos, dishes, and line icons. The Python SDK includes the
same catalog and PNG/SVG files as the JavaScript package and works offline with no runtime dependencies.

## Install

From the repository root, with Python 3.10+ and Node.js 18+:

```sh
python -m pip install .
```

Node.js generates the catalog during a source build. To install a prebuilt wheel, pass its file
path to `python -m pip install`. Using the installed package requires only Python.

## Use

```python
from pathlib import Path

from vnlogos import get_dish, logo_url, match_brand, read_logo

brand = match_brand("Bách hoá xanh Q7")
if brand:
    print(brand["name"])

dish = get_dish("pho-bo")
print(logo_url(dish, base_url="/static/logos", variant="seal"))
# /static/logos/dishes/pho-bo-seal.svg

seal = read_logo(dish, variant="seal")
if seal is not None:
    Path("pho-bo-seal.svg").write_bytes(seal)
```

| API | Result |
| --- | --- |
| `brands()`, `banks()`, `dishes()`, `lines()` | List of catalog dictionaries in catalog order |
| `get_brand(id)`, `get_bank(id)`, `get_dish(id)`, `get_line(id)` | A catalog dictionary, or `None` for an unknown ID |
| `match_brand(merchant)` | The matched brand dictionary, or `None` |
| `tokens(text)` | Lowercase words with Vietnamese accents removed |
| `logo_url(entry, base_url="/logos", variant="color")` | A URL or path under `base_url`, or `None` if there is no logo |
| `read_logo(entry, variant="color")` | The bundled SVG or PNG as bytes, or `None` if there is no logo |

Dictionary keys match the shared catalog, including `notWith` and `provinceName`. Bank variants are
`color` and `mono`, with `color` as the fallback. Dish variants are `icon` and `seal`, with `icon`
as the fallback. Brands and line icons have one file each.

Merchant matching ignores case and Vietnamese accents. It checks whole words, picks the earliest match,
and breaks ties with the longest alias. It also accepts compact spellings that span the full input.
One- and two-letter aliases require the full input to match. An entry's `notWith` terms can exclude it.

## Build and test

```sh
python -m pip install build
python -m build --outdir dist/python
```

Install the wheel from `dist/python` into your test environment, then run:

```sh
python -m unittest discover -s python/tests
```

Bank and brand logos belong to their owners. See [TRADEMARKS.md](../TRADEMARKS.md) for usage terms.
