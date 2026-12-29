import assert from "node:assert/strict";
import { existsSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { chromium } from "playwright-core";
import { build as viteBuild } from "vite";

const ROOT = resolve(import.meta.dirname, "../../..");
const MANIFEST_PATH = join(ROOT, "packages/parity-spec/manifest.json");
const TOKENS_CSS = join(ROOT, "packages/tokens/dist/tokens.css");
const ALL_CSS = join(ROOT, "packages/styles/src/all.css");
const STYLES_SRC = join(ROOT, "packages/styles/src");
const CORE_LAYER_CSS = join(ROOT, "node_modules/@ui-sdk/core/dist/layer.css");

function parseDurationMs(val) {
  const trimmed = val.trim();
  if (trimmed.endsWith("ms")) return Number.parseFloat(trimmed);
  if (trimmed.endsWith("s")) return Number.parseFloat(trimmed) * 1000;
  return 0;
}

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
  const manifest = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
  const layer = readFileSync(CORE_LAYER_CSS, "utf8");
  const tokens = readFileSync(TOKENS_CSS, "utf8");
  const all = readFileSync(ALL_CSS, "utf8");

  const importedFiles = new Set();
  const visitedPaths = new Set();
  const KNOWN_EXTERNAL_IMPORTS = new Set([
    "@ui-sdk/core/layer.css",
    "@fluent-ui-sdk/tokens/tokens.css",
  ]);
  function inlineImports(cssText, fromDir) {
    return cssText.replace(/@import\s+["']([^"']+)["']\s*;/g, (_match, relPath) => {
      if (KNOWN_EXTERNAL_IMPORTS.has(relPath)) {
        return "";
      }
      const full = resolve(fromDir, relPath);
      if (!existsSync(full)) {
        throw new Error(`Broken CSS @import "${relPath}" resolved to missing file ${full}`);
      }
      const relToSrc = full.startsWith(STYLES_SRC)
        ? full.slice(STYLES_SRC.length + 1).replace(/\\/g, "/")
        : relPath.replace(/^\.\//, "");
      importedFiles.add(relToSrc);
      if (visitedPaths.has(full)) {
        return "";
      }
      visitedPaths.add(full);
      const content = readFileSync(full, "utf8");
      return inlineImports(content, resolve(full, ".."));
    });
  }
  const inlined = inlineImports(all, STYLES_SRC);

  const missingStyles = [];
  for (const comp of manifest.components) {
    if (!comp.cssFile) continue;
    const cssRel = comp.cssFile.replace(/^\.\//, "");
    const candidateRel = existsSync(join(STYLES_SRC, cssRel)) ? cssRel : `components/${cssRel}`;
    if (!existsSync(join(STYLES_SRC, candidateRel)) || !importedFiles.has(candidateRel)) {
      missingStyles.push(`${comp.id} (${candidateRel})`);
    }
  }
  assert.equal(
    missingStyles.length,
    0,
    `Manifest stylesheets missing from all.css: ${missingStyles.join(", ")}`,
  );

  return {
    css: `${layer}\n${tokens}\n${inlined}`,
    componentCount: manifest.components.length,
  };
}

async function bundleInteractiveWebScript() {
  const entryPath = join(
    ROOT,
    `packages/web/node_modules/.fluent-browser-proof-${process.pid}.mjs`,
  );
  const entrySource = `
    import { applyFluentCheckbox } from "${join(ROOT, "packages/web/dist/checkbox/index.js")}";
    import { applyFluentTabs } from "${join(ROOT, "packages/web/dist/tabs/index.js")}";
    import {
      applyFluentDrawer,
      applyFluentDrawerBackdrop,
      applyFluentDrawerClose,
      applyFluentDrawerContent,
      applyFluentDrawerTitle,
      applyFluentDrawerTrigger,
    } from "${join(ROOT, "packages/web/dist/drawer/index.js")}";

    async function boot() {
      await Promise.all([
        customElements.whenDefined("ui-checkbox"),
        customElements.whenDefined("ui-tabs"),
        customElements.whenDefined("ui-drawer"),
      ]);

      const checkbox = document.getElementById("live-checkbox");
      applyFluentCheckbox(checkbox, { shape: "square", size: "medium" });

      const tabs = document.getElementById("live-tabs");
      applyFluentTabs(tabs, { appearance: "transparent", size: "medium" });

      const drawer = document.getElementById("live-drawer");
      applyFluentDrawer(drawer, { type: "overlay", position: "end" });
      applyFluentDrawerTrigger(drawer.querySelector("ui-drawer-trigger"));
      applyFluentDrawerBackdrop(drawer.querySelector("ui-drawer-backdrop"));
      applyFluentDrawerContent(drawer.querySelector("ui-drawer-content"), {
        size: "medium",
        separator: true,
      });
      applyFluentDrawerTitle(drawer.querySelector("ui-drawer-title"));
      applyFluentDrawerClose(drawer.querySelector("ui-drawer-close"));

      window.fluentProofReady = true;
    }

    boot();
  `;

  writeFileSync(entryPath, entrySource, "utf8");
  let result;
  try {
    result = await viteBuild({
      root: join(ROOT, "packages/web"),
      configFile: false,
      logLevel: "silent",
      build: {
        write: false,
        minify: false,
        lib: {
          entry: entryPath,
          name: "FluentProof",
          formats: ["iife"],
          fileName: () => "proof-bundle.js",
        },
      },
    });
  } finally {
    rmSync(entryPath, { force: true });
  }

  const outputs = Array.isArray(result) ? result : [result];
  for (const out of outputs) {
    if ("output" in out) {
      const chunk = out.output.find((item) => item.type === "chunk");
      if (chunk) return chunk.code;
    }
  }
  throw new Error("Failed to bundle interactive @fluent-ui-sdk/web browser proof script");
}

function buildProofHtml(css) {
  return `<!doctype html>
<html lang="en" dir="ltr" data-fluent-theme="light">
<head>
  <meta charset="utf-8" />
  <style id="fluent-all-css">${css}</style>
  <style>
    /* Unlayered consumer override must win over @layer fluent */
    .consumer-override { border-radius: 99px; }
  </style>
</head>
<body>
  <main>
    <button id="btn-primary" data-fluent="button" data-slot="button" data-appearance="primary" data-size="medium" data-shape="rounded">Save</button>
    <button id="btn-override" class="consumer-override" data-fluent="button" data-slot="button" data-appearance="primary">Pill</button>
    <div id="drawer-end" data-fluent="drawer-content" data-side="end" data-separator="true" data-size="medium">Drawer</div>
    <div id="msg-error" data-fluent="message-bar" data-slot="message-bar" data-intent="error" role="alert">Sync error</div>
    <span id="badge-brand" data-fluent="badge" data-appearance="filled" data-color="brand">New</span>
    <span id="spinner-check" data-fluent="spinner"><span data-fluent="spinner-track"></span></span>

    <!-- Overlay z-index verification fixtures -->
    <div id="z-dialog" data-fluent="dialog-viewport" data-open="true">Dialog</div>
    <div id="z-popover" data-fluent="popover-content" data-open="true">Popover</div>
    <div id="z-toast" data-fluent="toast-region">Toast</div>
    <div id="z-tooltip" data-fluent="tooltip-content" data-open="true">Tooltip</div>

    <!-- Real interactive @fluent-ui-sdk/web custom elements -->
    <section id="interactive-root">
      <ui-checkbox id="live-checkbox" aria-label="Accept terms">
        <ui-checkbox-indicator>✓</ui-checkbox-indicator>
      </ui-checkbox>

      <ui-tabs id="live-tabs" default-value="tab1">
        <ui-tabs-list>
          <ui-tabs-tab value="tab1"><button id="live-tab-1" type="button">First</button></ui-tabs-tab>
          <ui-tabs-tab value="tab2"><button id="live-tab-2" type="button">Second</button></ui-tabs-tab>
        </ui-tabs-list>
        <ui-tabs-panel value="tab1">Panel 1</ui-tabs-panel>
        <ui-tabs-panel value="tab2">Panel 2</ui-tabs-panel>
      </ui-tabs>

      <ui-drawer id="live-drawer" side="end">
        <ui-drawer-trigger>
          <button id="live-drawer-trigger" type="button">Open Live Drawer</button>
        </ui-drawer-trigger>
        <ui-drawer-backdrop></ui-drawer-backdrop>
        <ui-drawer-content id="live-drawer-content">
          <ui-drawer-title><h2>Live Drawer</h2></ui-drawer-title>
          <ui-drawer-close><button type="button">Close</button></ui-drawer-close>
        </ui-drawer-content>
      </ui-drawer>
    </section>
  </main>
</body>
</html>`;
}

async function runBrowserProof() {
  if (!existsSync(TOKENS_CSS)) {
    throw new Error(`Missing ${TOKENS_CSS}. Run "pnpm run build" first.`);
  }

  const { css, componentCount } = bundleStylesCss();
  const bundledJs = await bundleInteractiveWebScript();
  const html = buildProofHtml(css);

  const executablePath = findChromiumExecutable();
  let browser;
  try {
    browser = await chromium.launch({
      headless: true,
      ...(executablePath ? { executablePath } : {}),
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });
  } catch (err) {
    throw new Error(
      `Failed to launch Chromium for browser proof. Install Playwright Chromium with "pnpm exec playwright-core install chromium" or set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH. Original error: ${err instanceof Error ? err.message : String(err)}`,
      { cause: err },
    );
  }

  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
    const pageErrors = [];
    page.on("pageerror", (err) => {
      console.error("PAGEERROR:", err);
      pageErrors.push(err.message);
    });
    page.on("console", (msg) => {
      if (msg.type() === "error") console.error("CONSOLE:", msg.text());
    });

    await page.setContent(html, { waitUntil: "load" });
    await page.addScriptTag({ content: bundledJs });
    await page.waitForFunction(() => window.fluentProofReady === true, null, {
      timeout: 10000,
    });

    // 1. Verify reduced-motion media query via real base.css & spinner.css rules (no global override hack)
    const baselineSpinnerAnim = await page.evaluate(() => {
      const spinnerTrack = document.querySelector('[data-fluent="spinner-track"]');
      if (!spinnerTrack) throw new Error("Missing spinner-track");
      return getComputedStyle(spinnerTrack).animationDuration;
    });
    const baselineSpinnerMs = parseDurationMs(baselineSpinnerAnim);
    assert.ok(
      baselineSpinnerMs > 0 && baselineSpinnerMs < 4000,
      `Baseline spinner animationDuration must be faster than 4s (got ${baselineSpinnerMs}ms)`,
    );

    await page.emulateMedia({ reducedMotion: "reduce" });
    const reducedMotionRaw = await page.evaluate(() => {
      const btn = document.getElementById("btn-primary");
      const spinnerTrack = document.querySelector('[data-fluent="spinner-track"]');
      if (!btn || !spinnerTrack) throw new Error("Missing motion elements");
      return {
        btnTransition: getComputedStyle(btn).transitionDuration,
        spinnerAnim: getComputedStyle(spinnerTrack).animationDuration,
      };
    });
    const reducedMotionCheck = {
      btnTransitionMs: parseDurationMs(reducedMotionRaw.btnTransition),
      spinnerAnimMs: parseDurationMs(reducedMotionRaw.spinnerAnim),
    };
    assert.ok(
      reducedMotionCheck.btnTransitionMs <= 1,
      `prefers-reduced-motion must clamp button transitionDuration (got ${reducedMotionCheck.btnTransitionMs}ms)`,
    );
    assert.ok(
      reducedMotionCheck.spinnerAnimMs >= 4000,
      `prefers-reduced-motion must slow spinner animationDuration to >= 4000ms (got ${reducedMotionCheck.spinnerAnimMs}ms)`,
    );
    await page.emulateMedia({ reducedMotion: "no-preference" });

    // 2. Verify Light theme tokens, @layer cascade override, and LTR logical border
    const lightCheck = await page.evaluate(() => {
      const btn = document.getElementById("btn-primary");
      const overrideBtn = document.getElementById("btn-override");
      const drawer = document.getElementById("drawer-end");
      const msgError = document.getElementById("msg-error");
      if (!btn || !overrideBtn || !drawer || !msgError) throw new Error("Missing test elements");
      const btnStyle = getComputedStyle(btn);
      const overrideStyle = getComputedStyle(overrideBtn);
      const drawerStyle = getComputedStyle(drawer);
      const msgStyle = getComputedStyle(msgError);
      return {
        btnBg: btnStyle.backgroundColor,
        msgErrorBg: msgStyle.backgroundColor,
        btnWidth: btn.getBoundingClientRect().width,
        overrideRadius: overrideStyle.borderRadius,
        drawerBorderLeft: drawerStyle.borderLeftWidth,
        drawerBorderRight: drawerStyle.borderRightWidth,
        sheetRules: document.styleSheets[0]?.cssRules.length ?? 0,
      };
    });

    assert.ok(lightCheck.sheetRules > 0, "Bundled CSSOM must parse cleanly with non-zero rules");
    assert.notEqual(
      lightCheck.btnBg,
      "rgba(0, 0, 0, 0)",
      "Primary button must have non-transparent Fluent token background",
    );
    assert.notEqual(
      lightCheck.msgErrorBg,
      "rgba(0, 0, 0, 0)",
      "Error MessageBar must have non-transparent Fluent error background token",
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

    // 3. Verify Dark & High-Contrast theme token switching
    await page.evaluate(() => {
      document.documentElement.setAttribute("data-fluent-theme", "dark");
    });
    await page.evaluate(() => {
      for (const anim of document.getElementById("btn-primary")?.getAnimations() ?? [])
        anim.finish();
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

    await page.evaluate(() => {
      document.documentElement.setAttribute("data-fluent-theme", "high-contrast");
    });
    await page.evaluate(() => {
      for (const anim of document.getElementById("btn-primary")?.getAnimations() ?? [])
        anim.finish();
    });
    const hcBg = await page.evaluate(() => {
      const btn = document.getElementById("btn-primary");
      return btn ? getComputedStyle(btn).backgroundColor : "";
    });
    assert.notEqual(hcBg, "rgba(0, 0, 0, 0)", "High-contrast theme must resolve button background");

    // 4. Verify forced-colors: active media query against real spinner.css & base.css rules
    await page.evaluate(() => {
      document.documentElement.setAttribute("data-fluent-theme", "light");
    });
    const baselineTrackColor = await page.evaluate(() => {
      const spinner = document.getElementById("spinner-check");
      if (!spinner) throw new Error("Missing spinner-check");
      return getComputedStyle(spinner).getPropertyValue("--fluent-spinner-track-color").trim();
    });
    assert.notEqual(
      baselineTrackColor,
      "transparent",
      "Spinner track color must not be transparent when forced-colors is none",
    );
    await page.emulateMedia({ forcedColors: "active" });
    await page.keyboard.press("Tab");
    const forcedColorsCheck = await page.evaluate(() => {
      const spinner = document.getElementById("spinner-check");
      const btn = document.getElementById("btn-primary");
      if (!spinner || !btn) throw new Error("Missing forced-colors elements");
      const btnStyle = getComputedStyle(btn);
      return {
        spinnerTrackColor: getComputedStyle(spinner)
          .getPropertyValue("--fluent-spinner-track-color")
          .trim(),
        btnFocusVisible: btn.matches(":focus-visible"),
        btnOutlineStyle: btnStyle.outlineStyle,
        btnOutlineWidth: btnStyle.outlineWidth,
      };
    });
    assert.equal(
      forcedColorsCheck.spinnerTrackColor,
      "transparent",
      "forced-colors: active must set --fluent-spinner-track-color to transparent (spinner.css)",
    );
    assert.equal(
      forcedColorsCheck.btnFocusVisible,
      true,
      "Tab must trigger :focus-visible on #btn-primary under forced-colors",
    );
    assert.notEqual(
      forcedColorsCheck.btnOutlineStyle,
      "none",
      "forced-colors: active must apply visible focus-visible outline style (base.css)",
    );
    assert.notEqual(
      forcedColorsCheck.btnOutlineWidth,
      "0px",
      "forced-colors: active must apply non-zero focus-visible outline width (base.css)",
    );
    await page.emulateMedia({ forcedColors: "none" });

    // 5. Verify RTL (dir="rtl") flips logical border-inline-start/end on Drawer [data-side="end"]
    await page.evaluate(() => {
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
    await page.evaluate(() => {
      document.documentElement.setAttribute("dir", "ltr");
    });

    // 6. Verify z-index layering scale (--fluent-z-*)
    const zRaw = await page.evaluate(() => {
      const ids = ["z-dialog", "z-popover", "z-toast", "z-tooltip"];
      return Object.fromEntries(
        ids.map((id) => {
          const el = document.getElementById(id);
          if (!el) throw new Error(`Missing ${id}`);
          return [id, getComputedStyle(el).zIndex];
        }),
      );
    });
    const zCheck = {
      dialog: Number.parseInt(zRaw["z-dialog"], 10),
      popover: Number.parseInt(zRaw["z-popover"], 10),
      toast: Number.parseInt(zRaw["z-toast"], 10),
      tooltip: Number.parseInt(zRaw["z-tooltip"], 10),
    };
    assert.ok(zCheck.dialog > 0, `dialog z-index must be positive (got ${zCheck.dialog})`);
    assert.ok(
      zCheck.popover >= zCheck.dialog,
      `popover z-index (${zCheck.popover}) must be >= dialog (${zCheck.dialog})`,
    );
    assert.ok(
      zCheck.tooltip > zCheck.popover,
      `tooltip z-index (${zCheck.tooltip}) must be > popover (${zCheck.popover})`,
    );
    assert.ok(
      zCheck.toast >= zCheck.popover,
      `toast z-index (${zCheck.toast}) must be >= popover (${zCheck.popover})`,
    );
    await page.evaluate(() => {
      for (const id of ["z-dialog", "z-popover", "z-toast", "z-tooltip"]) {
        document.getElementById(id)?.remove();
      }
    });

    // 7. Real interactive keyboard & :focus-visible proof on mounted @fluent-ui-sdk/web components
    await page.mouse.click(1, 1);
    await page.keyboard.press("Tab");
    const focusVisibleCheck = await page.evaluate(() => {
      const active = document.activeElement;
      if (!active) return { matched: false, outlineStyle: "none" };
      return {
        id: active.id,
        matched: active.matches(":focus-visible"),
        outlineStyle: getComputedStyle(active).outlineStyle,
      };
    });
    assert.equal(focusVisibleCheck.id, "btn-primary", "First Tab must focus primary button");
    assert.equal(focusVisibleCheck.matched, true, "Keyboard Tab must trigger :focus-visible");
    assert.notEqual(
      focusVisibleCheck.outlineStyle,
      "none",
      ":focus-visible button must show a visible focus outline",
    );

    // Checkbox Space toggle
    await page.locator("#live-checkbox").focus();
    await page.keyboard.press("Space");
    const checkboxState = await page.locator("#live-checkbox").getAttribute("aria-checked");
    assert.equal(checkboxState, "true", "Space key must toggle mounted ui-checkbox to checked");

    // Tabs ArrowRight keyboard navigation
    await page.locator("#live-tab-1").focus();
    await page.keyboard.press("ArrowRight");
    const tab2Selected = await page.locator("#live-tab-2").getAttribute("aria-selected");
    const tab2Focused = await page.evaluate(() => document.activeElement?.id === "live-tab-2");
    assert.ok(
      tab2Selected === "true" || tab2Focused,
      "ArrowRight on ui-tabs must move focus/selection to second tab",
    );

    // Drawer open via click + dismiss via Escape
    await page.locator("#live-drawer-trigger").click();
    const drawerOpenBefore = await page
      .locator("#live-drawer-content")
      .evaluate((el) => el.hasAttribute("data-open"));
    assert.equal(drawerOpenBefore, true, "Clicking drawer trigger must open ui-drawer");
    await page.keyboard.press("Escape");
    const drawerOpenAfter = await page
      .locator("#live-drawer-content")
      .evaluate((el) => el.hasAttribute("data-open"));
    assert.equal(drawerOpenAfter, false, "Pressing Escape must close ui-drawer");

    assert.equal(
      pageErrors.length,
      0,
      `Browser proof encountered uncaught page errors: ${pageErrors.join("; ")}`,
    );

    console.log(
      `Browser proof passed in headless Chromium (${componentCount} manifest stylesheets, Light/Dark/High-Contrast tokens, @layer override, LTR/RTL logical borders, prefers-reduced-motion, forced-colors, z-index scale, and live @fluent-ui-sdk/web keyboard/:focus-visible interactions verified).`,
    );
  } finally {
    await browser.close();
  }
}

await runBrowserProof();
