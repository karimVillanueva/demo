import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";

const source = fs.readFileSync(new URL("../lib/products.ts", import.meta.url), "utf8");

test("el catálogo contiene IDs únicos", () => {
  const ids = [...source.matchAll(/id: "([^"]+)"/g)].map((match) => match[1]);
  assert.ok(ids.length >= 8);
  assert.equal(new Set(ids).size, ids.length);
});

test("no se exponen secretos como variables públicas", () => {
  const env = fs.readFileSync(new URL("../.env.example", import.meta.url), "utf8");
  assert.equal(env.includes("NEXT_PUBLIC_POSTGREST_SERVICE_TOKEN"), false);
});
