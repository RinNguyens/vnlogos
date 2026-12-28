import base64
import json
import unittest
from importlib.resources import files
from pathlib import Path

import vnlogos

ROOT = Path(__file__).resolve().parents[2]


class CatalogTests(unittest.TestCase):
    def test_catalog_matches_source_order_and_version(self):
        package = json.loads((ROOT / "package.json").read_text(encoding="utf-8"))
        self.assertEqual(vnlogos.__version__, package["version"])
        for kind in ("brands", "banks", "dishes", "lines", "flags"):
            with self.subTest(kind=kind):
                source = json.loads((ROOT / "data" / f"{kind}.json").read_text(encoding="utf-8"))
                entries = getattr(vnlogos, kind)()
                self.assertEqual([entry["id"] for entry in entries], [entry["id"] for entry in source])
        source = json.loads((ROOT / "data" / "tech.json").read_text(encoding="utf-8"))
        self.assertEqual([entry["id"] for entry in vnlogos.tech()], [entry["id"] for entry in source["logos"]])
        self.assertEqual(vnlogos.tech_categories(), source["categories"])

    def test_lookups_and_independent_results(self):
        self.assertEqual(vnlogos.get_bank("vcb")["id"], "vcb")
        self.assertEqual(vnlogos.get_dish("pho-bo")["name"], "Phở bò")
        self.assertEqual(vnlogos.get_line("khue-van-cac")["province"], "ha-noi")
        for lookup in (vnlogos.get_bank, vnlogos.get_brand, vnlogos.get_dish, vnlogos.get_line):
            self.assertIsNone(lookup("nonexistent"))

        self.assertEqual(vnlogos.get_tech("python")["name"], "Python")
        self.assertEqual(vnlogos.get_tech("golang")["name"], "Go")
        self.assertIsNone(vnlogos.get_tech("nonexistent"))
        self.assertEqual(vnlogos.get_brand("go")["name"], "GO!")

        brand = vnlogos.get_brand("gs25")
        brand["id"] = "local"
        brand["logo"]["file"] = "local.png"
        self.assertEqual(vnlogos.match_brand("GS25")["id"], "gs25")
        self.assertEqual(vnlogos.get_brand("gs25")["logo"]["file"], "brands/gs25.png")

    def test_logo_variants_and_fallbacks(self):
        brand = vnlogos.get_brand("gs25")
        bank = vnlogos.get_bank("hsbc")
        dish = vnlogos.get_dish("bun-bo-hue")
        line = vnlogos.get_line("bun-bo-hue")

        self.assertEqual(vnlogos.logo_url(brand), "/logos/brands/gs25.png")
        self.assertEqual(vnlogos.logo_url(brand, variant="wordmark"), "/logos/brands/gs25.png")
        honda = vnlogos.get_brand("honda")
        self.assertEqual(vnlogos.logo_url(honda), "/logos/brands/honda.png")
        self.assertEqual(vnlogos.logo_url(honda, variant="wordmark"), "/logos/brands/honda-wordmark.svg")
        self.assertEqual(
            vnlogos.logo_url(bank, "https://example.test/logos///", "mono"),
            "https://example.test/logos/banks/hsbc-mono.svg",
        )
        self.assertEqual(vnlogos.logo_url(bank, variant="unknown"), vnlogos.logo_url(bank))
        self.assertEqual(vnlogos.logo_url(dish), "/logos/dishes/bun-bo-hue.svg")
        self.assertEqual(vnlogos.logo_url(dish, variant="seal"), "/logos/dishes/bun-bo-hue-seal.svg")
        flag = vnlogos.get_flag("vn")
        self.assertEqual(flag, vnlogos.get_flag("flag-vn"))
        self.assertEqual(vnlogos.logo_url(flag, variant="round"), "/logos/flags/vn-round.svg")
        self.assertIsNone(vnlogos.get_flag("nope"))
        self.assertEqual(vnlogos.logo_url(line), "/logos/lines/bun-bo-hue.svg")
        python = vnlogos.get_tech("python")
        self.assertEqual(vnlogos.logo_url(python), "/logos/tech/python.svg")
        self.assertEqual(vnlogos.logo_url(python, variant="mono"), "/logos/tech/python-mono.svg")
        self.assertEqual(vnlogos.logo_url(python, variant="dark"), "/logos/tech/python.svg")
        self.assertTrue(vnlogos.inline_svg(python, "mono").startswith("<svg"))
        no_file = {**vnlogos.get_bank("vcb"), "logos": {}}
        self.assertIsNone(vnlogos.logo_url(no_file))
        self.assertIsNone(vnlogos.read_logo(no_file))
        self.assertIsNone(vnlogos.read_logo(None))
        self.assertIsNone(vnlogos.read_logo({"logo": {"file": "../meta.json"}}))

    def test_installed_assets_match_repository(self):
        for list_entries in (vnlogos.brands, vnlogos.banks, vnlogos.dishes, vnlogos.lines, vnlogos.tech, vnlogos.flags):
            for entry in list_entries():
                logos = entry.get("logos", {"color": entry.get("logo")})
                for variant, logo in logos.items():
                    with self.subTest(file=logo["file"], variant=variant):
                        expected = (ROOT / "logos" / logo["file"]).read_bytes()
                        self.assertEqual(vnlogos.read_logo(entry, variant), expected)

    def test_entries_match_their_types(self):
        types = {
            vnlogos.brands: vnlogos.Brand,
            vnlogos.banks: vnlogos.Bank,
            vnlogos.dishes: vnlogos.Dish,
            vnlogos.flags: vnlogos.Flag,
            vnlogos.lines: vnlogos.Line,
            vnlogos.tech: vnlogos.Tech,
        }
        for list_entries, kind in types.items():
            for entry in list_entries():
                with self.subTest(kind=kind.__name__, id=entry["id"]):
                    self.assertLessEqual(kind.__required_keys__, entry.keys())
                    self.assertLessEqual(entry.keys(), kind.__required_keys__ | kind.__optional_keys__)
        self.assertTrue(files("vnlogos").joinpath("py.typed").is_file())

    def test_verified_marks_match_their_type(self):
        kind = vnlogos.Verified
        for entry in [*vnlogos.brands(), *vnlogos.banks()]:
            if "verified" not in entry:
                continue
            with self.subTest(id=entry["id"]):
                mark = entry["verified"]
                self.assertLessEqual(kind.__required_keys__, mark.keys())
                self.assertLessEqual(mark.keys(), kind.__required_keys__ | kind.__optional_keys__)


class InlineTests(unittest.TestCase):
    def test_data_uri(self):
        bank = vnlogos.get_bank("hsbc")
        uri = vnlogos.data_uri(bank, "mono")
        self.assertTrue(uri.startswith("data:image/svg+xml;base64,"))
        self.assertEqual(base64.b64decode(uri.split(",", 1)[1]), vnlogos.read_logo(bank, "mono"))
        self.assertTrue(vnlogos.data_uri(vnlogos.get_brand("gs25")).startswith("data:image/png;base64,"))
        self.assertIsNone(vnlogos.data_uri({**vnlogos.get_bank("vcb"), "logos": {}}))
        self.assertIsNone(vnlogos.data_uri(None))

    def test_inline_svg(self):
        icon = vnlogos.inline_svg(vnlogos.get_line("khue-van-cac"))
        self.assertTrue(icon.startswith("<svg"))
        self.assertIn('stroke="currentColor"', icon)
        self.assertTrue(vnlogos.inline_svg(vnlogos.get_dish("pho-bo"), "seal").startswith("<svg"))
        self.assertIsNone(vnlogos.inline_svg(vnlogos.get_brand("gs25")))
        self.assertIsNone(vnlogos.inline_svg(None))
        for list_entries in (vnlogos.banks, vnlogos.dishes, vnlogos.lines):
            for entry in list_entries():
                for variant in entry.get("logos", {"color": None}):
                    svg = vnlogos.inline_svg(entry, variant)
                    if svg is not None:
                        with self.subTest(id=entry["id"], variant=variant):
                            self.assertTrue(svg.startswith("<svg"))


class MatchingTests(unittest.TestCase):
    def test_shared_javascript_fixtures(self):
        fixture = ROOT / "native" / "fixtures" / "match.json"
        data = json.loads(fixture.read_text(encoding="utf-8"))
        for value, expected in data["tokens"]:
            with self.subTest(value=value):
                self.assertEqual(vnlogos.tokens(value), expected)
        for merchant, expected in data["match"]:
            with self.subTest(merchant=merchant):
                match = vnlogos.match_brand(merchant)
                self.assertEqual(match["id"] if match else None, expected)

    def test_match_order_and_word_boundaries(self):
        self.assertEqual(vnlogos.match_brand("GRAB and GS25")["id"], "grab")
        self.assertEqual(vnlogos.match_brand("Viettel Post")["id"], "viettel-post")
        self.assertEqual(vnlogos.match_brand("POS GHN HCM")["id"], "ghn")
        self.assertIsNone(vnlogos.match_brand("MegaGS25"))
        self.assertIsNone(vnlogos.match_brand(None))
