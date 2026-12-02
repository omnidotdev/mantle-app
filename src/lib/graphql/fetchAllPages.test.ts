import { describe, expect, test } from "bun:test";

import { PAGE_SIZE, fetchAllPages } from "./fetchAllPages";

import type { PageArgs } from "./fetchAllPages";

describe("fetchAllPages", () => {
  test("follows the cursor until the last page and merges every node", async () => {
    const calls: PageArgs[] = [];
    const pages = {
      start: {
        totalCount: 3,
        nodes: [{ id: 1 }, { id: 2 }],
        pageInfo: { hasNextPage: true, endCursor: "c2" },
      },
      c2: {
        totalCount: 3,
        nodes: [{ id: 3 }],
        pageInfo: { hasNextPage: false, endCursor: "c3" },
      },
    };

    const result = await fetchAllPages(async (args) => {
      calls.push(args);
      return pages[(args.after ?? "start") as keyof typeof pages];
    });

    expect(calls).toEqual([
      { first: PAGE_SIZE },
      { first: PAGE_SIZE, after: "c2" },
    ]);
    expect(result?.nodes.map((node) => node.id)).toEqual([1, 2, 3]);
    expect(result?.totalCount).toBe(3);
    expect(result?.pageInfo).toEqual({ hasNextPage: false, endCursor: "c3" });
  });

  test("stops after one page when the connection has no page info", async () => {
    let calls = 0;

    const result = await fetchAllPages(async () => {
      calls += 1;
      return { nodes: [{ id: 1 }] };
    });

    expect(calls).toBe(1);
    expect(result?.nodes).toEqual([{ id: 1 }]);
  });

  test("passes through a missing connection", async () => {
    expect(await fetchAllPages(async () => null)).toBeNull();
  });
});
