import { describe, expect, test } from "bun:test";

import {
  buildModuleNav,
  filterModuleNav,
  moduleNav,
} from "@/components/core/moduleNav";
import app from "@/lib/config/app.config";

/** The build's modules with Partners switched on, as a self-host build could */
const withPartners = buildModuleNav({
  ...app.modules,
  partners: { ...app.modules.partners, enabled: true },
});

const coreKeys = ["people", "invoices", "quotes", "inventory", "campaigns"];

const keys = (items: { key: string }[]) => items.map((item) => item.key);

describe("filterModuleNav", () => {
  test("keeps every core module while the workspace modules load", () => {
    expect(keys(filterModuleNav(withPartners, undefined))).toEqual(coreKeys);
  });

  test("keeps every core module when the workspace lists none", () => {
    expect(keys(filterModuleNav(withPartners, []))).toEqual(coreKeys);
  });

  test("keeps core modules even if the list says they are off", () => {
    const modules = coreKeys.map((id) => ({ id, enabled: false }));
    expect(keys(filterModuleNav(withPartners, modules))).toEqual(coreKeys);
  });

  test("shows Partners only when the workspace turned it on", () => {
    expect(
      keys(filterModuleNav(withPartners, [{ id: "partners", enabled: true }])),
    ).toEqual([...coreKeys, "partners"]);
    expect(
      keys(filterModuleNav(withPartners, [{ id: "partners", enabled: false }])),
    ).toEqual(coreKeys);
  });

  test("never shows Partners when the build switches it off", () => {
    const off = buildModuleNav({
      ...app.modules,
      partners: { ...app.modules.partners, enabled: false },
    });
    expect(
      keys(filterModuleNav(off, [{ id: "partners", enabled: true }])),
    ).toEqual(coreKeys);
  });

  test("the shipped build shows Partners once a workspace turns it on", () => {
    expect(app.modules.partners.enabled).toBe(true);
    expect(
      keys(filterModuleNav(moduleNav, [{ id: "partners", enabled: true }])),
    ).toEqual([...coreKeys, "partners"]);
  });
});
