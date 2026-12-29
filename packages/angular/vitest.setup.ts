import "@angular/compiler";
import { getTestBed, TestBed } from "@angular/core/testing";
import { BrowserTestingModule, platformBrowserTesting } from "@angular/platform-browser/testing";
import { afterEach } from "vitest";

globalThis.__UI_SDK_STRICT__ = true;

if (!getTestBed().platform) {
  TestBed.initTestEnvironment(BrowserTestingModule, platformBrowserTesting());
}

afterEach(() => {
  TestBed.resetTestingModule();
});
