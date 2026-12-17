import { describe, expect, test } from "bun:test";

import { workspacePrefill } from "@/features/settings/workspacePrefill";

/**
 * A new workspace profile starts from the workspace's name, logo, and first
 * public link
 */

describe("workspacePrefill", () => {
  test("takes the workspace name, logo, and first public link", () => {
    expect(
      workspacePrefill({
        name: " Acme Builders ",
        logo: "https://img.omni.dev/o/acme.png",
        links: [
          { url: "https://drive.example/internal", visibility: "members" },
          { url: "https://acme.example", title: "Website" },
          { url: "https://social.example/acme", visibility: "public" },
        ],
      }),
    ).toEqual({
      companyName: "Acme Builders",
      logoUrl: "https://img.omni.dev/o/acme.png",
      website: "https://acme.example",
    });
  });

  test("leaves logo and website empty when the workspace has none", () => {
    expect(workspacePrefill({ name: "Acme", logo: null })).toEqual({
      companyName: "Acme",
      logoUrl: null,
      website: null,
    });
  });

  test("needs a workspace", () => {
    expect(workspacePrefill(undefined)).toBeNull();
  });
});
