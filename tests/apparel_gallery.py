"""Browser regression for the crew gallery. Run with Python Playwright and Chromium."""
import json
import mimetypes
import os
import re
from pathlib import Path
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]
GALLERY = "http://gallery.test/assets/apparel/crew/"


def serve_checkout(route):
    path = ROOT / urlparse(route.request.url).path.lstrip("/")
    if path.is_dir():
        path = path / "index.html"
    if path.is_file():
        route.fulfill(path=path, content_type=mimetypes.guess_type(path.name)[0])
    else:
        route.fulfill(status=404, body="Missing asset")


def transform(page):
    return page.locator("#photo-large").evaluate("""img => {
      const t = new DOMMatrix(getComputedStyle(img).transform);
      return [t.a, t.e, t.f];
    }""")


def check_touch(page, cdp):
    stage = page.locator("#photo-stage")
    box = stage.bounding_box()
    x = round(box["x"] + box["width"] / 2)
    y = round(box["y"] + box["height"] / 2)

    def touch(kind, *points):
        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": [
            {"x": px, "y": py, "id": i + 1} for i, (px, py) in enumerate(points)
        ]})

    def double_tap(px, py):
        for _ in range(2):
            touch("touchStart", (px, py))
            touch("touchEnd")

    double_tap(x + 24, y + 20)
    scale, dx, dy = transform(page)
    can_pan_x, can_pan_y = stage.evaluate("""el => {
      const im = el.querySelector('img');
      const fit = Math.min(el.clientWidth/im.naturalWidth, el.clientHeight/im.naturalHeight);
      return [im.naturalWidth*fit*2.5 > el.clientWidth + 1, im.naturalHeight*fit*2.5 > el.clientHeight + 1];
    }""")
    assert scale == 2.5
    assert (dx < 0 if can_pan_x else dx == 0) and (dy < 0 if can_pan_y else dy == 0)
    double_tap(x + 24, y + 20)
    assert transform(page) == [1, 0, 0]
    touch("touchStart", (x - 30, y), (x + 30, y))
    scales = []
    for gap in (38, 49, 63, 75):
        touch("touchMove", (x - gap, y), (x + gap, y))
        page.wait_for_function("""expected => Math.abs(new DOMMatrix(getComputedStyle(
            document.querySelector('#photo-large')).transform).a - expected) < .01""", arg=gap / 30)
        scales.append(transform(page)[0])
    assert scales == sorted(scales) and len(set(scales)) == 4
    assert abs(scales[-1] - 2.5) < .05
    touch("touchEnd")
    touch("touchStart", (x, y))
    touch("touchMove", (x + 65, y + 54))
    touch("touchEnd")
    scale, dx, dy = transform(page)
    assert scale > 2.4 and (dx > 0 if can_pan_x else dx == 0) and (dy > 0 if can_pan_y else dy == 0), (scale, dx, dy)
    touch("touchStart", (x - 70, y), (x + 70, y))
    touch("touchMove", (x - 15, y), (x + 15, y))
    page.wait_for_function("getComputedStyle(document.querySelector('#photo-large')).transform === 'matrix(1, 0, 0, 1, 0, 0)'")
    touch("touchCancel")
    assert transform(page) == [1, 0, 0]
    double_tap(x, y)
    assert transform(page)[0] == 2.5


def check_layout(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert page.locator(".viewer-body").evaluate("el => el.scrollWidth <= el.clientWidth + 1")
    for control in ("#photo-close", "#photo-next", "#photo-prev", "#photo-scale"):
        box = page.locator(control).bounding_box()
        assert box["width"] >= 44 and box["height"] >= 44, control


def check_print_codes(page):
    guide = (ROOT / "assets/apparel/details/t-shirt-collection.html").read_text()
    entries = re.findall(r'<dt data-code="(\d{2})">\1</dt><dd>([^<]+)</dd>', guide)
    designs = dict(entries)
    assert len(entries) == len(designs) == len(set(designs.values()))
    expected = {"01": "Original", "05": "Broken Lines", "06": "Triangular Mesh",
                "07": "Flow Channels", "08": "Pixel Field"}
    assert all(designs.get(code) == name for code, name in expected.items())
    editions = re.findall(r'data-print-code="([^"]+)".*?<h2[^>]*>([^<]+)</h2>', guide, re.S)
    assert len(editions) == 9
    for code, title in editions:
        assert title.split(" · ")[0] == code + " " + designs[code]
    products = json.loads(page.locator("#catalogue").text_content())
    for product in products:
        text = product["name"] + " " + product["detail"]
        codes = re.findall(r"\b[0-9]{2}[A-Z]?\b", text)
        if "printCode" in product:
            code = product["printCode"]
            assert re.fullmatch(r"\d{2}", code)
            assert set(codes) == {code} and designs[code] in text
        else:
            assert not codes
    for title in ("01 Original Sport Tee", "05 Broken Lines Sport Tee"):
        assert sum(product["name"] == title for product in products) == 1


def check_separate_designs(page):
    page.goto(GALLERY + "?model=awdis-jc001-yellow")
    assert page.locator("#photo-title").inner_text() == "01 Original Sport Tee"
    page.locator("#photo-details input[type=number]").nth(1).fill("2")
    page.locator("#photo-close").click()
    page.get_by_role("button", name="05 Broken Lines Sport Tee ·", exact=False).click()
    assert not page.get_by_label("Include in crew quote").is_checked()
    page.get_by_label("Include in crew quote").check()
    page.locator("#photo-details input[type=number]").nth(2).fill("3")
    page.locator("#photo-close").click()
    page.locator("#next").click()
    rows = page.locator("#review li").all_text_contents()
    assert len(rows) == 2
    assert any("01 Original" in row and "XS × 2" in row for row in rows)
    assert any("05 Broken Lines" in row and "S × 3" in row for row in rows)
    assert page.locator("#review-price").inner_text() == "£70.50"


def check_guide_and_sweatshirts(page):
    page.goto(GALLERY)
    page.locator("#browse-menu > summary").click()
    page.locator("#open-guide").click()
    assert page.locator("#pattern-guide").is_visible()
    swatches = page.locator("#pattern-guide img")
    assert swatches.count() == 13
    assert swatches.evaluate_all("""async imgs => {
        await Promise.all(imgs.map(img => img.decode()));
        return imgs.every(img => img.alt && img.naturalWidth >= img.clientWidth);
    }""")
    assert page.locator(".guide-content").evaluate("el => el.scrollWidth <= el.clientWidth + 1")
    page.keyboard.press("Escape")
    assert page.locator("#open-guide").evaluate("el => el === document.activeElement")
    page.get_by_role("button", name="Sweatshirts", exact=True).click()
    assert page.locator(".card:visible").count() == 3
    page.get_by_role("button", name="ACCELERATE SAFE Zip Sweatshirt", exact=False).click()
    assert "12 × 3 cm" in page.locator("#photo-details").inner_text()
    page.get_by_label("Include in crew quote").check()
    page.locator("#photo-details input[type=number]").nth(1).fill("2")
    page.locator("#photo-close").click()
    page.locator("#next").click()
    assert page.locator("#review-price").inner_text() == "Price on request"
    assert "XS × 2" in page.locator("#review").inner_text()
    page.locator("#back").click()
    page.locator("#browse-menu > summary").click()
    page.get_by_role("button", name="All", exact=True).click()
    page.get_by_role("button", name="01 Original Sport Tee", exact=False).click()
    page.get_by_label("Include in crew quote").check()
    page.locator("#photo-close").click()
    page.locator("#next").click()
    assert page.locator("#review-price").inner_text() == "£14.10 + items to quote"
    page.goto(GALLERY + "#pattern-guide")
    assert page.locator("#pattern-guide").is_visible()
    page.locator("#guide-close").click()
    page.goto(GALLERY + "?collection=sweatshirts")
    assert page.locator(".card:visible").count() == 3


def run(browser):
    ctx = browser.new_context(viewport={"width": 360, "height": 800}, has_touch=True,
                              is_mobile=True, device_scale_factor=2, service_workers="block")
    ctx.route("**/*", serve_checkout)
    page = ctx.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    cdp = ctx.new_cdp_session(page)
    page.goto(GALLERY)
    check_print_codes(page)
    cards = page.locator(".photo-zoom")
    assert cards.count() == 18
    assert page.locator(".collection h3").all_text_contents() == ["Essentials", "Professional", "Hi-vis zip sweatshirts"]
    for grid in page.locator(".grid").all():
        assert grid.evaluate("el => getComputedStyle(el).gridTemplateColumns.split(' ').length") == 3
    essentials = page.locator('[data-tier="essentials"] button.photo-zoom')
    pro = page.locator('[data-tier="professional"] button.photo-zoom')
    assert essentials.count() == 11 and pro.count() == 4
    essential_labels = [button.get_attribute("aria-label") for button in essentials.all()]
    for name in ("NOSMO Long Sleeve", "NOSMO System Hoodie", "NOSMO Zip Hoodie"):
        assert any(label.startswith(name + " ·") for label in essential_labels)
    quantum = page.get_by_role("button", name="Quantum 09 · Carbon & Lime", exact=False)
    quantum.click()
    for expected in ("1 / 5 · Front", "2 / 5 · Back"):
        assert page.locator("#photo-position").inner_text() == expected
        assert page.locator("#photo-large").evaluate(
            "async img => { await img.decode(); return [img.naturalWidth, img.naturalHeight]; }"
        ) == [1024, 1536]
        page.locator("#photo-next").click()
    page.locator("#photo-close").click()
    total = 0
    for trigger in cards.all():
        trigger.click()
        assert page.locator("#photo-details details, #photo-details .parts").count() == 0
        pos = page.locator("#photo-position")
        n = int(pos.inner_text().split("/")[1].split("·")[0])
        seen = set()
        for index in range(n):
            assert pos.inner_text().startswith(f"{index + 1} / {n}")
            src = page.locator("#photo-large").evaluate("async img => { await img.decode(); return img.currentSrc; }")
            assert src not in seen and not page.locator("#photo-error").is_visible()
            seen.add(src)
            page.locator("#photo-next").click()
        assert n >= 5 and pos.inner_text().startswith("1 /")
        page.locator("#photo-prev").click()
        assert pos.inner_text().startswith(f"{n} /")
        page.locator("#photo-close").click()
        assert trigger.evaluate("el => el === document.activeElement")
        total += n
    print(f"{cards.count()} products and {total} distinct per-product slide URLs decoded")
    cards.first.click()
    page.locator("#photo-large").evaluate("img => img.decode()")
    for width, height in [(344, 882), (360, 800), (412, 915), (768, 884), (884, 768), (882, 344)]:
        page.set_viewport_size({"width": width, "height": height})
        page.locator("#photo-stage").scroll_into_view_if_needed()
        check_layout(page)
        check_touch(page, cdp)
        page.locator("#photo-next").click()
        assert transform(page) == [1, 0, 0]
        page.locator("#photo-prev").click()
        page.locator("#photo-large").evaluate("img => img.decode()")
        print(f"{width} × {height} pinch in/out, double tap, drag, cancel and slide reset")
    page.locator("#photo-scale").click()
    page.set_viewport_size({"width": 360, "height": 800})
    check_layout(page)
    assert transform(page)[0] > 1
    page.locator("#photo-stage").press("0")
    assert transform(page) == [1, 0, 0]
    page.get_by_label("Include in crew quote").check()
    page.locator("#photo-details input[type=number]").nth(1).fill("2")
    page.locator("#photo-close").click()
    assert "2 garments" in page.locator("#total").inner_text()
    cards.first.click()
    assert page.locator("#photo-details input[type=number]").nth(1).input_value() == "2"
    assert transform(page) == [1, 0, 0]
    page.keyboard.press("Escape")
    assert not page.locator("#photo-viewer").is_visible()
    page.locator("#next").click()
    assert "× 2" in page.locator("#review").inner_text()
    assert page.locator("#review details, #review .parts").count() == 0
    page.goto(GALLERY + "?model=dual-mesh-06")
    assert page.locator("#photo-title").inner_text() == "Dual Mesh · 01 Original"
    assert page.get_by_label("Include in crew quote").is_checked()
    assert page.locator("#photo-details .unit-estimate").first.inner_text() == "£300.00 per prototype"
    assert page.locator("#photo-details .pricing").count() == 0
    page.locator("#photo-close").click()
    page.locator("#next").click()
    assert page.locator("#review-price").inner_text() == "£300.00"
    for slug in ("awdis-jc001-yellow-06a", "broken-lines-05"):
        page.goto(GALLERY + "?model=" + slug)
        assert page.locator("#photo-title").inner_text() == "05 Broken Lines Sport Tee"
    page.goto(GALLERY + "?model=dual-mesh-original")
    assert page.locator("#photo-title").inner_text() == "Dual Mesh · 01 Original"
    check_separate_designs(page)
    check_guide_and_sweatshirts(page)
    assert not errors, json.dumps(errors)
    ctx.close()


if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_BIN"), headless=True)
        try:
            run(browser)
        finally:
            browser.close()
