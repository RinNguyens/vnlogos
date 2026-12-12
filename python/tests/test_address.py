"""vnlogos.address, checked against the same data as scripts/test-address.mjs.

The built-in wards are Cục Thống kê's list; the hand-copied fixture in data/wards.json (from
Quyết định 19/2025/QĐ-TTg) checks it, and an ``Address`` made without wards must raise.
"""

import json
import unittest
from pathlib import Path

from vnlogos import get_line
from vnlogos.address import (
    NO_WARDS,
    Address,
    NoWardsError,
    as_of,
    fold,
    has_wards,
    line_icon,
    province,
    provinces,
    search,
    search_provinces,
    ward,
    wards,
)

ROOT = Path(__file__).resolve().parents[2]
WARDS = ROOT / "data" / "wards.json"


class BuiltIn(unittest.TestCase):
    def test_provinces(self):
        listed = provinces()
        self.assertEqual(len(listed), 34)
        self.assertEqual(len({p["code"] for p in listed}), 34)
        self.assertEqual(sum(p["type"] == "thành phố" for p in listed), 9)
        self.assertEqual(as_of()["wards"], "2026-12-12")

    def test_lookups(self):
        self.assertEqual(province("01")["name"], "Hà Nội")
        self.assertEqual(province(1)["name"], "Hà Nội")
        self.assertEqual(province("ha-noi")["code"], "01")
        self.assertEqual(province("HCM")["code"], "79")
        self.assertEqual(province("Thanh Hoá")["code"], "38")
        self.assertEqual(province({"code": "46"})["name"], "Huế")
        self.assertIsNone(province("nowhere"))
        self.assertEqual(search_provinces("binh duong")[0]["code"], "79")
        self.assertEqual(search_provinces("tp hcm")[0]["code"], "79")
        self.assertEqual(search_provinces("quang")[0]["name"], "Quảng Ninh")
        self.assertEqual(search_provinces("96")[0]["code"], "96")
        self.assertEqual(line_icon("hue"), "ngo-mon-hue")
        self.assertEqual(get_line(line_icon("01"))["province"], "ha-noi")
        self.assertIsNone(line_icon("31"))

    def test_built_in_wards(self):
        self.assertTrue(has_wards())
        self.assertEqual(len(wards("01")), 126)
        self.assertEqual(len(wards("79")), 168)
        self.assertEqual(ward("00004")["name"], "Ba Đình")
        self.assertEqual(search("ben thanh", limit=1)[0]["code"], "26743")
        for w in json.loads(WARDS.read_text(encoding="utf-8"))["fixture"]["wards"]:
            real = ward(w["code"])
            self.assertEqual((real["name"], real["type"], real["provinceCode"]), (w["name"], w["type"], w["provinceCode"]))

    def test_no_wards_raises(self):
        bare = Address(provinces())
        self.assertFalse(bare.has_wards)
        for call in (lambda: bare.wards("01"), lambda: bare.search("ba dinh")):
            with self.assertRaises(NoWardsError) as caught:
                call()
            self.assertEqual(str(caught.exception), NO_WARDS)

    def test_fold(self):
        self.assertEqual(fold("Đắk Lắk"), "dak lak")
        self.assertEqual(fold("TP.HCM"), "tp hcm")


class Fixture(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        fixture = json.loads(WARDS.read_text(encoding="utf-8"))["fixture"]["wards"]
        cls.book = Address(provinces(), fixture)

    def test_wards(self):
        book = self.book
        self.assertTrue(book.has_wards)
        self.assertEqual(len(book.wards("01")), 8)
        self.assertEqual(len(book.wards("quang ninh")), 4)
        self.assertEqual(book.wards("99"), [])
        self.assertEqual(book.ward(4)["fullName"], "Phường Ba Đình")
        self.assertEqual(book.ward("06994")["fullName"], "Đặc khu Vân Đồn")
        self.assertIsNone(book.ward("12345"))

    def test_search(self):
        book = self.book
        self.assertEqual(book.search("ba dinh")[0]["code"], "00004")
        self.assertEqual(book.search("Phường Ba Đình")[0]["code"], "00004")
        self.assertEqual(book.search("van mieu quoc tu giam")[0]["code"], "00226")
        self.assertEqual(book.search("ung thien")[0]["name"], "Ứng Thiên")
        self.assertEqual(book.search("00004")[0]["code"], "00004")
        self.assertEqual(sorted(w["code"] for w in book.search("dac khu")), ["06994", "07192"])
        self.assertEqual([w["code"] for w in book.search("son", province="01")], ["10489"])
        self.assertEqual(book.search("thong nhat", province="01"), [])
        self.assertEqual(book.search("thong nhat", province="quang-ninh")[0]["code"], "07060")
        self.assertEqual(book.search("ba dinh", province="nowhere"), [])
        self.assertEqual(len(book.search("", province="22", limit=2)), 2)


if __name__ == "__main__":
    unittest.main()
