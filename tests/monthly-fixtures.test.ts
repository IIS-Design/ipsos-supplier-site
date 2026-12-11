import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { monthlyBillingPreview as records } from "../src/features/monthly-billing/monthly-billing-scenarios";

test("monthly catalogue covers currencies, years, pending backlog, negative reconciliation and invoice states", () => {
  assert.equal(records.length, 206);
  assert.equal(new Set(records.map(record => record.id)).size, records.length);
  assert.equal(new Set(records.map(record => record.billingEntity)).size, 8);
  assert.ok(new Set(records.map(record => record.currency)).size >= 7);
  assert.equal(new Set(records.flatMap(record => record.billingPeriod ? [record.billingPeriod.from.slice(0, 7)] : [])).size, 13);
  assert.ok(records.some(record => record.status === "pending" && record.billingPeriod?.from.startsWith("2025")));
  assert.ok(records.some(record => record.total < 0 && record.status === "pending"));
  assert.ok(records.some(record => record.status === "history" && record.invoiceNumber));
  assert.ok(records.some(record => record.status === "history" && !record.invoiceNumber));
  for (const record of records) {
    assert.ok(record.billingPeriod, `${record.id} must have a billing period`);
    assert.match(record.billingPeriod.from, /^\d{4}-\d{2}-01$/);
    const [year, month] = record.billingPeriod.from.split("-").map(Number);
    assert.equal(record.billingPeriod.to, new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10));
  }
  const histories = records.filter(record => record.status === "history");
  assert.ok(histories.some(record => histories.some(other => other.billingEntity === record.billingEntity && other.billingPeriod?.from === record.billingPeriod?.from && Boolean(other.invoiceNumber) !== Boolean(record.invoiceNumber))));
});

test("every report matches its explicit entity, billing period, currencies, totals and completes", () => {
  const urls = [...new Set(records.flatMap(record => record.reportUrl ? [record.reportUrl] : []))];
  assert.equal(urls.length, 104);
  for (const url of urls) {
    const rows = readFileSync(`public${url}`, "utf8").replace(/^\uFEFF/, "").trim().split(/\r?\n/).slice(1).map(row => row.split(","));
    const expected = records.filter(record => record.reportUrl === url);
    assert.equal(rows.length, expected.length, url);
    rows.forEach((row, index) => {
      const record = expected[index];
      assert.deepEqual(row.slice(0, 4), [record.billingEntity, record.billingPeriod!.from, record.billingPeriod!.to, record.currency], url);
      assert.equal(Number(row[4]), record.total, url);
      assert.equal(Number(row[5]), record.completes, url);
      assert.ok(Number.isFinite(record.total));
      assert.ok(record.publishedAt.slice(0, 10) > record.billingPeriod!.to);
      if (record.approvedAt) assert.ok(record.approvedAt >= record.publishedAt);
    });
  }
});
