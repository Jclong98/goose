import type { MaybeComputedElementRef } from "@vueuse/core";
import { tryOnScopeDispose, unrefElement } from "@vueuse/core";
import type { MaybeRefOrGetter } from "vue";
import { ref, toValue, watch } from "vue";

type NodePosition = { node: Node; offset: number };

export class UnsupportedHighlightApiError extends Error {
  constructor() {
    super("CSS Custom Highlight API is not supported in this environment");
    this.name = "UnsupportedHighlightApiError";
  }
}

function normalizeSelectors(selectors: readonly string[] | null | undefined): string[] {
  return (selectors ?? []).map((s) => s.trim()).filter(Boolean);
}

function checkHasHighlightSupport() {
  if (typeof CSS?.highlights === "undefined" || typeof Highlight === "undefined") {
    throw new UnsupportedHighlightApiError();
  }
}

/** Collects all text nodes under `root` in document order. */
function collectTextNodes(root: Node, exclude: string[]): Node[] {
  const nodes: Node[] = [];
  const walker = (root.ownerDocument ?? document).createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT,
    (node) => {
      // Text nodes without an element parent (detached/edge cases) are kept
      // so we don't drop valid content from the searchable text stream.
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_ACCEPT;

      const isExcluded = exclude.some((selector) => {
        try {
          return parent.closest(selector) !== null;
        } catch {
          // Invalid selectors should not break highlighting; ignore and continue.
          return false;
        }
      });

      return isExcluded ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  );

  let node;
  while ((node = walker.nextNode())) nodes.push(node);
  return nodes;
}

/**
 * Builds a flat character-to-node map across all text nodes.
 * Each index in the returned array corresponds to a character in the combined
 * text and points back to the source node and its local offset.
 */
function buildNodeMap(textNodes: Node[]) {
  let text = "";
  const map: NodePosition[] = [];
  for (const node of textNodes) {
    const content = node.textContent ?? "";
    for (let i = 0; i < content.length; i++) {
      map.push({ node, offset: i });
    }
    text += content;
  }
  return { map, text };
}

/**
 * Finds all case-insensitive occurrences of `query` in the node map and
 * returns a `Range` for each match. Ranges may span element boundaries.
 */
function findRanges(query: string, map: NodePosition[], text: string): Range[] {
  const lowerText = text.toLowerCase();
  const ranges: Range[] = [];
  let pos;
  while ((pos = lowerText.indexOf(query, pos)) !== -1) {
    const start = map[pos]!;
    const end = map[pos + query.length - 1]!;
    const range = start.node.ownerDocument?.createRange() ?? new Range();
    range.setStart(start.node, start.offset);
    range.setEnd(end.node, end.offset + 1);
    ranges.push(range);
    pos += query.length;
  }
  return ranges;
}

/**
 * A composable that highlights all occurrences of a search string
 * within a target element using the CSS Custom Highlight API.
 *
 * @param target target element or component ref exposing `$el`
 * @param search string to search and highlight
 * @throws {UnsupportedHighlightApiError} When the CSS Custom Highlight API is unavailable.
 */
export function useHighlight(
  target: MaybeComputedElementRef,
  search: MaybeRefOrGetter<string>,
  options?: {
    exclude?: MaybeRefOrGetter<string[]>;
    cssHighlightKey?: string;
    manual?: boolean;
    immediate?: boolean;
  },
) {
  const {
    exclude = [],
    cssHighlightKey = "search-results",
    manual = false,
    immediate = true,
  } = options ?? {};

  checkHasHighlightSupport();

  const matchCount = ref(0);

  /**
   * Removes the current CSS highlight entry and resets `matchCount` to `0`.
   */
  const clearHighlight = () => {
    CSS.highlights.delete(cssHighlightKey);
    matchCount.value = 0;
  };

  /**
   * Highlights all case-insensitive matches of the provided query (or current
   * `search` value when omitted) within the target element.
   *
   * @param queryInput Optional query override used instead of `search`.
   */
  const highlight = (queryInput?: MaybeRefOrGetter<string>) => {
    const el = unrefElement(target);
    const rawQuery = queryInput === undefined ? toValue(search) : toValue(queryInput);
    const query = rawQuery.trim().toLowerCase();

    if (!el || !query) {
      clearHighlight();
      return;
    }

    const textNodes = collectTextNodes(el, normalizeSelectors(toValue(exclude)));
    const { map, text } = buildNodeMap(textNodes);
    const ranges = findRanges(query, map, text);

    if (ranges.length > 0) {
      CSS.highlights.set(cssHighlightKey, new Highlight(...ranges));
    } else {
      clearHighlight();
    }
    matchCount.value = ranges.length;
  };

  if (!manual) {
    const stop = watch(
      // Flatten selectors into a stable primitive so the watcher reacts to
      // in-place array content/order changes without requiring deep watch.
      () => ({
        search: toValue(search),
        exclude: normalizeSelectors(toValue(exclude)).join("\u0000"),
        target: unrefElement(target),
      }),
      ({ search }) => highlight(search),
      { immediate },
    );

    tryOnScopeDispose(stop);
  }

  tryOnScopeDispose(clearHighlight);

  return {
    clearHighlight,
    highlight,
    matchCount,
  };
}
