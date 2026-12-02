import { expect, test, type Page } from "@playwright/test";
import { listedWork } from "../src/data/work";
import { servicePages } from "../src/data/servicePages";

const pages = ["/", "/hizmetler", ...servicePages.map((s) => `/hizmetler/${s.slug}`), "/hakkimda", "/work", "/contact", "/kvkk", ...listedWork.map((w) => `/work/${w.slug}`)];

// Phone, tablet, laptop and a wide monitor. The header bug only showed past
// the 1400px content cap, so the wide one is not optional.
const widths = [
  { name: "phone", width: 375, height: 812 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "laptop", width: 1280, height: 800 },
  { name: "wide", width: 1920, height: 1080 },
];

/** Horizontal centre of the header bar, relative to the viewport centre. */
async function headerOffsets(page: Page, ms: number) {
  return page.evaluate(async (duration) => {
    const bar = document.querySelector("header > div") as HTMLElement;
    const samples: { offset: number; left: number; right: number }[] = [];
    const start = performance.now();
    while (performance.now() - start < duration) {
      const r = bar.getBoundingClientRect();
      const vw = document.documentElement.clientWidth;
      samples.push({ offset: r.left + r.width / 2 - vw / 2, left: r.left, right: vw - r.right });
      await new Promise(requestAnimationFrame);
    }
    return samples;
  }, ms);
}

async function open(page: Page, path: string) {
  await page.goto(path, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
}

for (const vp of widths) {
  test.describe(`${vp.name} ${vp.width}px`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } });

    test("header stays centred before, during and after the scroll transition", async ({ page }) => {
      await open(page, "/");
      const before = await headerOffsets(page, 50);
      expect(Math.abs(before.at(-1)!.offset), "centred at the top").toBeLessThanOrEqual(1);

      // Stay under the 320px hide threshold so the bar is visible while it
      // morphs into the floating pill.
      await page.evaluate(() => window.scrollTo(0, 200));
      const during = await headerOffsets(page, 900);

      for (const s of during) {
        expect(Math.abs(s.offset), `bar drifted sideways (left ${s.left}px, right ${s.right}px)`).toBeLessThanOrEqual(1);
      }
      const end = during.at(-1)!;
      expect(end.left, "bar must not touch the left edge").toBeGreaterThanOrEqual(0);
    });

    test("header keeps steady once scrolled: no jump frame to frame", async ({ page }) => {
      await open(page, "/");
      await page.evaluate(() => window.scrollTo(0, 200));
      const samples = await headerOffsets(page, 900);
      for (let i = 1; i < samples.length; i++) {
        const jump = Math.abs(samples[i].left - samples[i - 1].left);
        expect(jump, `left edge jumped ${jump}px between two frames`).toBeLessThanOrEqual(24);
      }
    });

    test("no page scrolls sideways", async ({ page }) => {
      for (const path of pages) {
        await open(page, path);
        // Scroll through so lazy sections and reveals are laid out too.
        await page.evaluate(async () => {
          const step = window.innerHeight;
          for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise((r) => setTimeout(r, 60));
          }
        });
        const overflow = await page.evaluate(() => {
          const doc = document.documentElement;
          const vw = doc.clientWidth;
          // What the visitor feels: can the page be dragged sideways?
          window.scrollTo(vw, window.scrollY);
          const scrollX = window.scrollX;
          window.scrollTo(0, window.scrollY);
          // The culprit is usually text spilling out of a box that itself
          // fits, so name the deepest element whose content is wider than it.
          const culprits = [...document.body.querySelectorAll<HTMLElement>("*")]
            .filter((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1 && getComputedStyle(el).overflowX === "visible")
            .filter((el) => ![...el.children].some((c) => (c as HTMLElement).scrollWidth > (c as HTMLElement).clientWidth + 1))
            .filter((el) => el.getBoundingClientRect().left + el.scrollWidth > vw + 1)
            .slice(0, 3)
            .map((el) => `<${el.tagName.toLowerCase()} class="${String(el.className).slice(0, 70)}"> "${(el.textContent ?? "").trim().slice(0, 30)}"`);
          return { scrollX, scrollWidth: doc.scrollWidth, vw, culprits };
        });
        expect(overflow.scrollX, `${path} scrolls ${overflow.scrollX}px sideways: ${overflow.culprits.join(" | ")}`).toBe(0);
        expect(overflow.scrollWidth, `${path} is wider than the screen: ${overflow.culprits.join(" | ")}`).toBeLessThanOrEqual(overflow.vw);
      }
    });
  });
}

test.describe("pages load clean", () => {
  test("no console errors, failed requests or broken images", async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") problems.push(`console: ${m.text()}`); });
    page.on("pageerror", (e) => problems.push(`pageerror: ${e.message}`));
    page.on("requestfailed", (r) => {
      // Navigating away aborts in-flight media; that is not a defect.
      if (r.failure()?.errorText !== "net::ERR_ABORTED") problems.push(`request: ${r.url()} ${r.failure()?.errorText}`);
    });
    page.on("response", (r) => { if (r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`); });

    for (const path of pages) {
      await open(page, path);
      await page.evaluate(async () => {
        for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
      });
      const broken = await page.evaluate(() =>
        [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.currentSrc || img.src)
      );
      for (const src of broken) problems.push(`broken image on ${path}: ${src}`);
    }
    expect(problems).toEqual([]);
  });
});

test.describe("mobile menu", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test("opens, locks scroll, closes on Escape and returns focus", async ({ page }) => {
    await open(page, "/");
    const toggle = page.getByRole("button", { name: "Menüyü aç" });
    await toggle.click();
    const menu = page.getByRole("dialog", { name: "Mobil menü" });
    await expect(menu).toBeVisible();
    await expect(page.locator("html")).toHaveCSS("overflow", "hidden");
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();
  });
});

test.describe("display type", () => {
  // The reveal masks clip to a tight line box, and gradient text only paints
  // inside its own box. Turkish capitals are taller than
  // that, so a tight mask cuts the dots off İ Ö Ü on every heading at once.
  test("no heading loses the top or bottom of its letters to a mask", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const clipped: string[] = [];
    for (const path of pages) {
      await open(page, path);
      const found = await page.evaluate(() => {
        const ctx = document.createElement("canvas").getContext("2d")!;
        const out: string[] = [];
        for (const el of document.querySelectorAll<HTMLElement>("[data-word], [data-hero-line] > span, .marquee-track .display")) {
          const mask = el.closest<HTMLElement>(".overflow-hidden");
          if (!mask) continue;
          const cs = getComputedStyle(el);
          const raw = (el.textContent ?? "").trim();
          const lang = el.closest("[lang]")?.getAttribute("lang") ?? "tr";
          const text = cs.textTransform === "uppercase" ? raw.toLocaleUpperCase(lang) : raw;
          ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
          const ink = ctx.measureText(text);
          const probe = document.createElement("span");
          probe.style.cssText = "display:inline-block;width:0;height:0";
          el.insertBefore(probe, el.firstChild);
          const baseline = probe.getBoundingClientRect().bottom;
          probe.remove();
          const boxes = [mask, ...(el.matches(".gradient-text") ? [el] : [])].map((b) => b.getBoundingClientRect());
          const top = Math.max(...boxes.map((b) => b.top)) - (baseline - ink.actualBoundingBoxAscent);
          const bottom = baseline + ink.actualBoundingBoxDescent - Math.min(...boxes.map((b) => b.bottom));
          if (top > 1 || bottom > 1) out.push(`${text}: top ${top.toFixed(1)}px, bottom ${bottom.toFixed(1)}px`);
        }
        return [...new Set(out)];
      });
      clipped.push(...found.map((f) => `${path} ${f}`));
    }
    expect(clipped).toEqual([]);
  });
});
