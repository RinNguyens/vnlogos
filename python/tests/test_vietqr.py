"""vnlogos.vietqr, checked against the same strings as scripts/test-vietqr.mjs.

The two vietqr.io strings were decoded from codes made by img.vietqr.io for the same inputs.
"""

import json
import unittest
from pathlib import Path

import vnlogos
from vnlogos.vietqr import (
    NOTE_MAX,
    bank_by_bin,
    bank_for_vietqr,
    bins,
    clean_account,
    crc16,
    crc_ok,
    parse_vietqr,
    plain,
    read_tlv,
    vietqr,
    vietqr_banks,
)

ROOT = Path(__file__).resolve().parents[2]
STATIC = "00020101021138540010A00000072701240006970436011001234567890208QRIBFTTA53037045802VN63046A15"
WITH_AMOUNT = (
    "00020101021238570010A00000072701270006970422011397042299123450208QRIBFTTA"
    "53037045405450005802VN62140810Ca phe sua63049CB6"
)


class BuildTests(unittest.TestCase):
    def test_crc_check_value(self):
        self.assertEqual(crc16("123456789"), "29B1")

    def test_same_as_vietqr_io(self):
        self.assertEqual(vietqr("vcb", "0123456789"), STATIC)
        self.assertEqual(vietqr("mbb", "9704229912345", amount=45000, note="Cà phê sữa"), WITH_AMOUNT)

    def test_account_is_cleaned_and_bad_input_gives_none(self):
        self.assertEqual(vietqr("vcb", "0123 456-789"), STATIC)
        self.assertEqual(clean_account("01.23 45-6x"), "0123456X")
        self.assertIsNone(vietqr("vcb", "12"))
        self.assertIsNone(vietqr("vcb", "0123456789012345678901"))
        self.assertIsNone(vietqr("nope", "0123456789"))

    def test_note_is_folded_to_ascii_and_cut(self):
        self.assertEqual(plain("Đồ uống – Quán Mộc #2"), "Do uong Quan Moc 2")
        tags = read_tlv(vietqr("tcb", "1903", note="Thanh toán đơn hàng số 123456789 tại quán"))
        self.assertEqual(read_tlv(tags["62"])["08"], "Thanh toan don hang so 12")
        self.assertEqual(NOTE_MAX, 25)

    def test_amount_rounds_half_up_like_javascript(self):
        self.assertEqual(read_tlv(vietqr("vcb", "0123456789", amount=2.5))["54"], "3")
        self.assertEqual(vietqr("vcb", "0123456789", amount=0), STATIC)
        self.assertEqual(vietqr("vcb", "0123456789", amount=-5), STATIC)
        self.assertEqual(vietqr("vcb", "0123456789", amount=0.4), STATIC)
        self.assertEqual(vietqr("vcb", "0123456789", amount=float("nan")), STATIC)
        self.assertEqual(vietqr("vcb", "0123456789", amount=float("-inf")), STATIC)

    def test_an_amount_the_code_cannot_hold_makes_no_code(self):
        self.assertEqual(read_tlv(vietqr("vcb", "0123456789", amount=9_999_999_999_999))["54"], "9999999999999")
        for amount in (float("inf"), 1e13, 1e21):
            self.assertIsNone(vietqr("vcb", "0123456789", amount=amount), amount)

    def test_a_six_digit_bin_works_in_place_of_an_id(self):
        self.assertEqual(vietqr("970436", "0123456789"), STATIC)
        self.assertIsNone(parse_vietqr(vietqr("970499", "0912345678"))["bank"])
        self.assertIsNone(vietqr("97043", "0123456789"))


class ReadTests(unittest.TestCase):
    def test_reads_a_bank_apps_code_back(self):
        self.assertTrue(crc_ok(WITH_AMOUNT))
        self.assertEqual(
            parse_vietqr(WITH_AMOUNT),
            {"bin": "970422", "bank": "mbb", "account": "9704229912345", "amount": 45000, "note": "Ca phe sua"},
        )

    def test_wallets_other_codes_and_damage(self):
        momo = vietqr("vcb", "0912345678").replace("970436", "970499")
        self.assertIsNone(parse_vietqr(momo)["bank"])
        self.assertFalse(crc_ok(momo))
        self.assertIsNone(parse_vietqr("https://vnlogos.com/"))
        self.assertIsNone(parse_vietqr("000201010211"))
        self.assertIsNone(parse_vietqr("0002010102xx38"))

    def test_a_broken_length_stops_the_reading(self):
        self.assertEqual(read_tlv("00020110-4xxxx"), {"00": "01"})
        self.assertEqual(read_tlv("00 2010"), {})


class BankTests(unittest.TestCase):
    def test_bins_come_from_the_catalog(self):
        source = json.loads((ROOT / "data" / "banks.json").read_text(encoding="utf-8"))
        self.assertEqual(bins(), {b["id"]: b["bin"] for b in source})
        self.assertEqual(len(bank_by_bin()), len([b for b in source if "binOf" not in b]))
        self.assertEqual(bank_by_bin()["971022"], "baokim")
        self.assertEqual(bank_by_bin()["971025"], "momo-wallet")
        self.assertEqual(vnlogos.get_bank("vcb")["bin"], "970436")
        self.assertEqual([b["id"] for b in vietqr_banks()], [b["id"] for b in source])

    def test_bank_for_vietqr(self):
        vcb = {"id": "vcb", "name": "Vietcombank", "bin": "970436", "logo": "banks/vcb.svg"}
        for key in ("vcb", "VCB", "970436", "Vietcombank", " vietcombank "):
            with self.subTest(key=key):
                self.assertEqual(bank_for_vietqr(key), vcb)
        self.assertEqual(bank_for_vietqr("MBBank")["id"], "mbb")
        self.assertEqual(bank_for_vietqr("Nam A Bank")["id"], "nab")
        self.assertEqual(bank_for_vietqr("Co-opBank")["id"], "coopbank")
        for key in ("970499", "", "nope", None):
            self.assertIsNone(bank_for_vietqr(key))
        bank_for_vietqr("vcb")["name"] = "changed"
        self.assertEqual(bank_for_vietqr("vcb")["name"], "Vietcombank")

    def test_every_bank_by_id_bin_and_name_with_its_logo(self):
        for bank in vnlogos.banks():
            for key in (bank["id"], bank["bin"], bank["name"]):
                with self.subTest(key=key):
                    want = bank["binOf"] if key == bank["bin"] and "binOf" in bank else bank["id"]
                    self.assertEqual(bank_for_vietqr(key)["id"], want)
            logo = bank_for_vietqr(bank["id"])["logo"]
            self.assertEqual(logo, bank["logos"]["color"]["file"])
            self.assertEqual(vnlogos.read_logo(bank), (ROOT / "logos" / logo).read_bytes())


if __name__ == "__main__":
    unittest.main()
