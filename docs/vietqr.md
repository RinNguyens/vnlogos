# VietQR

Bank-transfer QR codes, with the bank logo from the same record.

## VietQR

`vnlogos/vietqr` writes and reads the text inside a VietQR bank-transfer code (NAPAS, EMVCo), the one any Vietnamese bank app scans. Each bank's NAPAS BIN is the `bin` field in `data/banks.json`, next to its logo, so the code and the logo come from the same record. Draw the text with any QR library.

```ts
import { vietqr, parseVietqr, bankForVietqr } from "vnlogos/vietqr";

const text = vietqr({ bank: "vcb", account: "0123456789", amount: 45000, note: "Cà phê" }); // "000201010212…63049705"
parseVietqr(text);         // { bin: "970436", bank: "vcb", account: "0123456789", amount: 45000, note: "Ca phe" }
bankForVietqr("970436");   // { id: "vcb", name: "Vietcombank", bin: "970436", logo: "banks/vcb.svg" }
```

`bank` is a vnlogos bank id or any six-digit BIN. The note is folded to plain ASCII and cut to 25 characters; leave out `amount` for a code the payer fills in. `vietqr()` returns `null` for an unknown bank or an account that is not 4 to 19 letters and digits. `bankForVietqr()` also takes a name (`"MBBank"`, `"Nam A Bank"`), and `crcOk()` checks a scanned code. The [shop QR stand maker](https://vnlogos.com/qr/) is built on it. Python has the same in `vnlogos.vietqr`:

```python
from vnlogos.vietqr import bank_for_vietqr, parse_vietqr, vietqr

text = vietqr("vcb", "0123456789", amount=45000, note="Cà phê")
parse_vietqr(text)["bank"]          # "vcb"
bank_for_vietqr("MBBank")["logo"]   # "banks/mbb.svg"
```

Back to the [README](../README.md).
