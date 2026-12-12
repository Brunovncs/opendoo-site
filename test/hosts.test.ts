import assert from "node:assert/strict";
import { test } from "node:test";
import { canonicalRedirect, isOwnHost } from "../worker/hosts.ts";

const at = (href: string, method = "GET") => canonicalRedirect(method, new URL(href));

test("www and workers.dev pages move to opendoo.app, keeping path and query", () => {
  assert.equal(at("https://www.opendoo.app/pt/"), "https://opendoo.app/pt/");
  assert.equal(at("https://opendoo.brunovncs.workers.dev/pt/"), "https://opendoo.app/pt/");
  assert.equal(at("https://opendoo.brunovncs.workers.dev/actions/faxina-disco/?utm_source=x"), "https://opendoo.app/actions/faxina-disco/?utm_source=x");
  assert.equal(at("https://www.opendoo.app/robots.txt", "HEAD"), "https://opendoo.app/robots.txt");
});

test("the app's API never moves", () => {
  for (const path of ["/api/app/ping", "/api/app/report", "/api/e", "/api/admin", "/api"]) {
    assert.equal(at(`https://opendoo.brunovncs.workers.dev${path}`), null, path);
    assert.equal(at(`https://opendoo.brunovncs.workers.dev${path}`, "POST"), null, path);
  }
  assert.equal(at("https://www.opendoo.app/api/app/ping", "POST"), null);
});

test("/admin/ moves to opendoo.app, where its passkey lives", () => {
  assert.equal(at("https://opendoo.brunovncs.workers.dev/admin/"), "https://opendoo.app/admin/");
});

test("only GET and HEAD move", () => {
  for (const method of ["POST", "PUT", "DELETE", "OPTIONS"]) assert.equal(at("https://www.opendoo.app/pt/", method), null, method);
});

test("opendoo.app itself and other hosts stay put", () => {
  assert.equal(at("https://opendoo.app/pt/"), null);
  assert.equal(at("http://localhost:8787/pt/"), null);
  assert.equal(at("https://something.else/pt/"), null);
  assert.equal(at("https://apiopendoo.brunovncs.workers.dev/"), null);
});

test("the three addresses are the site itself", () => {
  for (const host of ["opendoo.app", "www.opendoo.app", "opendoo.brunovncs.workers.dev", "OpenDoo.App"]) assert.ok(isOwnHost(host), host);
  for (const host of ["google.com", "opendoo.app.evil.com", null]) assert.ok(!isOwnHost(host), String(host));
});
