import { describe, expect, test } from "bun:test";

import { renderToStaticMarkup } from "react-dom/server";

import AdjustmentLog from "./AdjustmentLog";

describe("AdjustmentLog", () => {
  test("shows a loading state, not the empty state, while adjustments load", () => {
    const html = renderToStaticMarkup(
      <AdjustmentLog adjustments={[]} loading />,
    );
    expect(html).toContain("Loading adjustments");
    expect(html).not.toContain("No adjustments yet");
  });

  test("shows the empty state once loaded with no adjustments", () => {
    const html = renderToStaticMarkup(<AdjustmentLog adjustments={[]} />);
    expect(html).toContain("No adjustments yet");
  });
});
