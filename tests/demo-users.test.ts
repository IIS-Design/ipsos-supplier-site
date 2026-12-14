import assert from "node:assert/strict";
import test from "node:test";
import { getRepositories } from "../src/lib/repositories";
import { mockRecoveryStore } from "../src/lib/auth/mock-recovery-store";
import users from "../src/data/users.json";

test("requested Ipsos accounts resolve case-insensitively as administrators with mock passwords", async () => {
  const names = ["andres.gandara", "Ligia.Sarbu", "Georgiana.Pirvu", "Lidia.Pascal", "Daniela.Lunguleasa", "Andreea.Popeanca", "Eliza.Cernea", "Razvan.Mihai", "Irina.Badea", "Andreea.Enache", "Hernan.Cersosimo"];
  for (const name of names) {
    const email = `${name}@ipsos.com`;
    const user = await getRepositories().users.getByEmail(` ${email.toUpperCase()} `);
    assert.ok(user, email);
    assert.equal(user.role, "admin");
    assert.equal(user.supplierId, "supplier-northstar");
    assert.equal(user.status ?? "active", "active");
    assert.equal(mockRecoveryStore.acceptsPassword(email, "presentation-demo"), true);
    assert.equal(mockRecoveryStore.acceptsPassword(email, ""), false);
  }
});

test("generic demo accounts include three admins and three users, preserving the original identities", () => {
  const generic = users.filter(user => user.email.endsWith("@supplier.com"));
  assert.equal(generic.filter(user => user.role === "admin").length, 3);
  assert.equal(generic.filter(user => user.role === "user").length, 3);
  assert.equal(generic.find(user => user.email === "admin@supplier.com")?.id, "user-admin-001");
  assert.equal(generic.find(user => user.email === "user@supplier.com")?.id, "user-ops-001");
  assert.equal(new Set(users.map(user => user.email.toLowerCase())).size, users.length);
  assert.equal(new Set(users.map(user => user.id)).size, users.length);
});
