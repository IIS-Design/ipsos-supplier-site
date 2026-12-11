import assert from "node:assert/strict";
import test from "node:test";
import { paginateItems } from "../src/lib/pagination";

test("pagination retains ordering without dropping or repeating boundary records", () => {
  const rows = Array.from({ length: 23 }, (_, index) => ({ id: index }));
  const pages = [1, 2, 3].map(page => paginateItems(rows, page, 10));
  assert.deepEqual(pages.flatMap(page => page.items), rows);
  assert.deepEqual(pages.map(page => page.items.length), [10, 10, 3]);
  assert.equal(pages[2].pageCount, 3);
});
test("pagination clamps after records disappear and safely handles empty lists", () => {
  assert.deepEqual(paginateItems([], 5, 10), { page: 1, pageCount: 1, items: [] });
  assert.deepEqual(paginateItems([1, 2, 3], 5, 2), { page: 2, pageCount: 2, items: [3] });
  assert.equal(paginateItems([1, 2], 0, 10).page, 1);
});
test("entity and period pagination retain complete groups rather than splitting their currencies", () => {
  const groups = Array.from({ length: 12 }, (_, index) => ({ month: index, records: [{ currency: "USD" }, { currency: "EUR" }] }));
  const result = paginateItems(groups, 2, 10);
  assert.deepEqual(result.items, groups.slice(10));
  assert.equal(result.items.flatMap(group => group.records).length, 4);
});
