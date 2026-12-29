import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright-core";

const ROOT = resolve(import.meta.dirname, "../../..");
const TOKENS_CSS = join(ROOT, "packages/tokens/dist/tokens.css");
const ALL_CSS = join(ROOT, "packages/styles/src/all.css");
const STYLES_SRC = join(ROOT, "packages/styles/src");
const CORE_LAYER_CSS = join(ROOT, "node_modules/@ui-sdk/core/dist/layer.css");

function findChromiumExecutable() {
  const candidates = [
    process.env["PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH"],
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome",
    "/usr/bin/google-chrome-stable",
  ].filter((p) => typeof p === "string" && p.length > 0);
  for (const candidate of candidates) {
    if (existsSync(candidate)) {
      return candidate;
    }
  }
  return undefined;
}

function bundleStylesCss() {
  if (!existsSync(CORE_LAYER_CSS)) {
    throw new Error(
      `Missing @ui-sdk/core layer stylesheet at ${CORE_LAYER_CSS}. Run "pnpm install" first.`,
    );
  }
  const layer = readFileSync(CORE_LAYER_CSS, "utf8");
  const tokens = readFileSync(TOKENS_CSS, "utf8");
  const all = readFileSync(ALL_CSS, "utf8");
  const inlined = all.replace(/@import\s+["']([^"']+)["']\s*;/g, (_match, relPath) => {
    const full = resolve(STYLES_SRC, relPath);
    const content = readFileSync(full, "utf8");
    return content.replace(/@import\s+["'][^"']+["']\s*;\s*/g, "");
  });
  return `${layer}\n${tokens}\n${inlined}`;
}

async function runBrowserProof() {
  if (!existsSync(TOKENS_CSS)) {
    throw new Error(`Missing ${TOKENS_CSS}. Run "pnpm run build" first.`);
  }

  const executablePath = findChromiumExecutable();
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });

  try {
    const css = bundleStylesCss();
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });

    const html = `<!doctype html>
<html lang="en" dir="ltr" data-fluent-theme="light">
<head>
  <meta charset="utf-8" />
  <style>${css}</style>
  <style>
    /* Disable transitions so computed style checks read target values immediately */
    *, *::before, *::after { transition: none !important; animation: none !important; }
    /* Unlayered consumer override must win over @layer fluent */
    .consumer-override { border-radius: 99px; }
  </style>
</head>
<body>
  <button id="btn-primary" data-fluent="button" data-slot="button" data-appearance="primary" data-size="medium" data-shape="rounded">Save</button>
  <button id="btn-override" class="consumer-override" data-fluent="button" data-slot="button" data-appearance="primary">Pill</button>
  <div id="drawer-end" data-fluent="drawer-content" data-side="end" data-separator="true" data-size="medium">Drawer</div>
  <div id="msg-error" data-fluent="message-bar" data-intent="error" role="alert">Sync error</div>
  <span id="badge-brand" data-fluent="badge" data-appearance="filled" data-color="brand">New</span>
</body>
</html>`;

    await page.setContent(html, { waitUntil: "load" });

    // 1. Verify Fluent design tokens resolve to non-transparent computed colors in Light mode
    const lightCheck = await page.evaluate(() => {
      const btn = document.getElementById("btn-primary");
      const overrideBtn = document.getElementById("btn-override");
      const drawer = document.getElementById("drawer-end");
      if (!btn || !overrideBtn || !drawer) {
        throw new Error("Missing test elements");
      }
      const btnStyle = getComputedStyle(btn);
      const overrideStyle = getComputedStyle(overrideBtn);
      const drawerStyle = getComputedStyle(drawer);
      return {
        btnBg: btnStyle.backgroundColor,
        btnColor: btnStyle.color,
        btnWidth: btn.getBoundingClientRect().width,
        overrideRadius: overrideStyle.borderRadius,
        drawerBorderLeft: drawerStyle.borderLeftWidth,
        drawerBorderRight: drawerStyle.borderRightWidth,
      };
    });

    assert.notEqual(
      lightCheck.btnBg,
      "rgba(0, 0, 0, 0)",
      "Primary button must have non-transparent Fluent token background",
    );
    assert.ok(lightCheck.btnWidth > 0, "Primary button must have positive layout width");
    assert.equal(
      lightCheck.overrideRadius,
      "99px",
      "Unlayered consumer CSS must override @layer fluent",
    );
    assert.equal(
      lightCheck.drawerBorderLeft,
      "1px",
      "LTR [data-side=end] drawer separator must sit on left edge",
    );
    assert.equal(
      lightCheck.drawerBorderRight,
      "0px",
      "LTR [data-side=end] drawer must not have right border",
    );

    // 2. Verify Dark theme token switch changes computed background
    await page.evaluate(() => {
      document.documentElement.setAttribute("data-fluent-theme", "dark");
    });
    const darkBg = await page.evaluate(() => {
      const btn = document.getElementById("btn-primary");
      return btn ? getComputedStyle(btn).backgroundColor : "";
    });
    assert.notEqual(
      darkBg,
      lightCheck.btnBg,
      "Dark theme must resolve to distinct Fluent brand background token",
    );

    // 3. Verify High-Contrast theme resolves cleanly
    await page.evaluate(() => {
      document.documentElement.setAttribute("data-fluent-theme", "high-contrast");
    });
    const hcBg = await page.evaluate(() => {
      const btn = document.getElementById("btn-primary");
      return btn ? getComputedStyle(btn).backgroundColor : "";
    });
    assert.notEqual(hcBg, "rgba(0, 0, 0, 0)", "High-contrast theme must resolve button background");

    // 4. Verify RTL (dir="rtl") flips logical border-inline-start/end on Drawer [data-side="end"]
    await page.evaluate(() => {
      document.documentElement.setAttribute("data-fluent-theme", "light");
      document.documentElement.setAttribute("dir", "rtl");
    });
    const rtlDrawer = await page.evaluate(() => {
      const drawer = document.getElementById("drawer-end");
      if (!drawer) throw new Error("Missing drawer");
      const st = getComputedStyle(drawer);
      return {
        borderLeft: st.borderLeftWidth,
        borderRight: st.borderRightWidth,
      };
    });
    assert.equal(
      rtlDrawer.borderRight,
      "1px",
      "RTL [data-side=end] drawer separator must flip to right edge",
    );
    assert.equal(rtlDrawer.borderLeft, "0px", "RTL [data-side=end] drawer must clear left border");

    console.log(
      `Browser proof passed in headless Chromium (Light/Dark/High-Contrast tokens, @layer cascade override, and LTR/RTL logical borders verified).`,
    );
  } finally {
    await browser.close();
  }
}

await runBrowserProof();
