import assert from "node:assert/strict";
import { test } from "node:test";

// Opt in against a disposable local dev/production server. Never signs into production.
const origin = process.env.ROUTING_TEST_ORIGIN;
if (origin && !["localhost", "127.0.0.1"].includes(new URL(origin).hostname)) {
  throw new Error("Routing integration tests require a local disposable server");
}

test("deployed subpath: redirects, sessions, resources and legacy URLs", { skip: !origin }, async (t) => {
  const request = (path: string, cookie = "", init: RequestInit = {}) =>
    fetch(new URL(path, origin), {
      ...init, redirect: "manual", headers: { Cookie: cookie, ...init.headers },
    });
  async function destination(path: string, expected: string, cookie = "") {
    const response = await request(path, cookie);
    const html = await response.text();
    if (response.status === 200) {
      // Async layouts can start streaming before redirect() is reached.
      const meta = html.match(/<meta[^>]+http-equiv="refresh"[^>]+content="[01];url=([^"]+)"/);
      assert.equal(meta?.[1], expected, `${path}: streamed redirect`);
    } else {
      assert.ok([307, 308].includes(response.status), `${path}: ${response.status}`);
      assert.equal(response.headers.get("location"), expected, path);
    }
    return response;
  }
  await t.test("entry is session-aware, never prerendered or shared-cacheable", async () => {
    await destination("/supplier", "/supplier/");
    const response = await destination("/supplier/", "/supplier/login/");
    assert.match(response.headers.get("cache-control") ?? "", /private|no-store/);
    assert.doesNotMatch(response.headers.get("cache-control") ?? "", /s-maxage=[1-9]/);
    assert.equal(response.headers.get("x-nextjs-prerender"), null);
    for (const path of ["projects/", "costs/", "reports/", "reports/create/", "monthly-billing/", "settings/", "account/", "projects/project-1046192/subsamples/"]) {
      await destination(`/supplier/${path}`, "/supplier/login/");
    }
    await destination("/supplier/", "/supplier/login/", "ipsos_supplier_session=invalid");
  });
  await t.test("old duplicate URLs are repaired and retain query values", async () => {
    for (const path of ["projects/", "login/", "settings/organization/", ""]) {
      await destination(`/supplier/supplier/${path}`, `/supplier/${path}`);
    }
    await destination("/supplier/supplier/projects/?view=all", "/supplier/projects/?view=all");
    await destination("/supplier/supplier/supplier/projects/", "/supplier/supplier/projects/");
  });
  await t.test("login renders assets and internal links under the prefix", async () => {
    const response = await request("/supplier/login/");
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /href="\/supplier\/forgot-password\/"/);
    const resources = [...html.matchAll(/(?:src|href)="(\/supplier\/(?:_next\/static\/[^"?]+|logos\/[^"?]+))(?:\?[^" ]*)?"/g)].map(match => match[1]);
    assert.ok(resources.length > 0);
    for (const path of new Set(resources)) {
      const resource = await request(path);
      assert.equal(resource.status, 200, path);
      await resource.arrayBuffer();
    }
    assert.equal((await request("/supplier/_health/")).status, 200);
    assert.equal((await request("/supplier/nonexistent-route/")).status, 404);
  });
  for (const email of ["admin@supplier.com", "user@supplier.com"]) {
    await t.test(`login, protected routes and logout: ${email}`, async () => {
      const login = await request("/supplier/api/auth/mock-session/", "", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password: "local-routing-test", keepMeSignedIn: false }),
      });
      assert.equal(login.status, 200);
      const cookie = login.headers.get("set-cookie")?.split(";")[0];
      assert.ok(cookie?.startsWith("ipsos_supplier_session="));
      await destination("/supplier/", "/supplier/projects/", cookie);
      await destination("/supplier/login/", "/supplier/projects/", cookie);
      for (const path of ["projects/", "costs/", "monthly-billing/", "reports/", "account/"]) {
        const response = await request(`/supplier/${path}`, cookie);
        assert.equal(response.status, 200, path);
        const html = await response.text();
        assert.doesNotMatch(html, /NEXT_REDIRECT[^<]*\/supplier\/supplier/);
        assert.doesNotMatch(html, /"digest":"\d+"|__next_error__/);
      }
      await destination("/supplier/projects/project-1046192/", "/supplier/projects/project-1046192/subsamples/", cookie);
      if (email.startsWith("admin")) {
        await destination("/supplier/settings/organization/", "/supplier/settings/", cookie);
      } else {
        await destination("/supplier/settings/", "/supplier/projects/", cookie);
      }
      const logout = await request("/supplier/api/auth/mock-session/", cookie, { method: "DELETE" });
      assert.equal(logout.status, 200);
      assert.match(logout.headers.get("set-cookie") ?? "", /ipsos_supplier_session=;/);
      await destination("/supplier/", "/supplier/login/");
    });
  }
});
