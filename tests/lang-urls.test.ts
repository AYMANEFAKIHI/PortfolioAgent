import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { langUrl, pageAlternates } from "../lib/seo";

const root = path.join(__dirname, "..");

test("English lives at the root, French under /fr", () => {
  assert.equal(langUrl("en", "/"), "/");
  assert.equal(langUrl("fr", "/"), "/fr");
  assert.equal(langUrl("en", "/about"), "/about");
  assert.equal(langUrl("fr", "/projects/x"), "/fr/projects/x");
});

test("hreflang alternates point at both languages and x-default is English", () => {
  const a = pageAlternates("fr", "/about");
  assert.equal(a.canonical, "/fr/about");
  assert.deepEqual(a.languages, { en: "/about", fr: "/fr/about", "x-default": "/about" });
  assert.equal(pageAlternates("en", "/").canonical, "/");
});

test("middleware only touches pages and handles /fr and /en", () => {
  const src = fs.readFileSync(path.join(root, "middleware.ts"), "utf8");
  assert.match(src, /matcher/);
  assert.match(src, /x-lang/);
  assert.match(src, /NextResponse\.rewrite/);
  assert.match(src, /NextResponse\.redirect/);
  assert.match(src, /api\|_next/);
});

test("about page and sitemap exist and cover French URLs", () => {
  assert.ok(fs.existsSync(path.join(root, "app/about/page.tsx")));
  const sm = fs.readFileSync(path.join(root, "app/sitemap.ts"), "utf8");
  assert.match(sm, /\/fr/);
  assert.match(sm, /\/about/);
});
