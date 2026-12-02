/** Rows requested per page (the API refuses `first`/`last` over 100) */
export const PAGE_SIZE = 100;

type PageInfo = {
  hasNextPage: boolean;
  endCursor?: string | null;
};

/** The parts of a GraphQL connection paging reads */
type Connection<TNode> = {
  nodes: TNode[];
  pageInfo?: PageInfo | null;
};

/** Cursor arguments for one page */
export type PageArgs = {
  first: number;
  after?: string | null;
};

/**
 * Read every page of a GraphQL connection, `PAGE_SIZE` rows at a time,
 * following `pageInfo.endCursor` until `hasNextPage` is false. Resolves to the
 * first page's connection (so fields like `totalCount` carry over) holding
 * every node and the last page's `pageInfo`
 */
export const fetchAllPages = async <
  TConnection extends Connection<unknown> | null | undefined,
>(
  fetchPage: (args: PageArgs) => Promise<TConnection>,
): Promise<TConnection> => {
  const first = await fetchPage({ first: PAGE_SIZE });

  if (!first) return first;

  const nodes = [...first.nodes];
  let pageInfo = first.pageInfo;

  // stop when the API reports no further page, or omits a cursor to resume from
  while (pageInfo?.hasNextPage && pageInfo.endCursor) {
    const page = await fetchPage({
      first: PAGE_SIZE,
      after: pageInfo.endCursor,
    });

    if (!page) break;

    nodes.push(...page.nodes);
    pageInfo = page.pageInfo;
  }

  return { ...first, nodes, pageInfo };
};
