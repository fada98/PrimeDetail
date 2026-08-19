import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: handler } = await import(workerUrl.href);

  return handler(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
  );
}

test("server-renders the PrimeDetail landing page and SEO metadata", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<html[^>]+lang="en"/i);
  assert.match(html, /<title>PrimeDetail \| Premium Car Detailing in Gdańsk<\/title>/i);
  assert.match(html, /<meta[^>]+name="description"[^>]+Professional car detailing in Gdańsk/i);
  assert.match(html, /<link[^>]+rel="canonical"[^>]+primedetail\.example\.com/i);
  assert.match(html, /<meta[^>]+property="og:image"[^>]+\/og\.jpg/i);
  assert.equal((html.match(/<h1\b/gi) ?? []).length, 1);

  for (const id of ["top", "services", "results", "process", "pricing", "about", "contact", "faq"]) {
    assert.match(html, new RegExp(`<section[^>]+id="${id}"`, "i"));
  }

  assert.doesNotMatch(html, /<img[^>]+src="https?:\/\//i);
  assert.doesNotMatch(html, /<img(?![^>]+alt="[^"]+")[^>]*>/i);
});

test("keeps local imagery and interactive accessibility contracts intact", async () => {
  const [component, data] = await Promise.all([
    readFile(new URL("../components/PrimeDetailSite.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/data.ts", import.meta.url), "utf8"),
  ]);

  const images = [
    "hero.jpg",
    "service-ceramic-detailing.webp",
    "service-interior.jpg",
    "service-exterior.jpg",
    "paint-correction.jpg",
    "result-paint-before.jpg",
    "result-paint-after.jpg",
    "result-interior-before.jpg",
    "result-interior-after.jpg",
    "result-wheel-before.jpg",
    "result-wheel-after.jpg",
  ];
  await Promise.all(images.map((name) => access(new URL(`../public/images/${name}`, import.meta.url))));
  await access(new URL("../public/og.jpg", import.meta.url));
  await access(new URL("../public/favicon.svg", import.meta.url));

  assert.match(component, /aria-controls="mobile-navigation"/);
  assert.match(component, /aria-describedby=\{errors\.service/);
  assert.match(component, /role="status"/);
  assert.match(component, /aria-busy=\{loading\}/);
  assert.match(component, /onInput=\{\(e\) => setPosition/);
  assert.match(component, /onKeyDown=/);
  assert.match(data, /price: "1 499 zł"/);
  assert.doesNotMatch(data, /https?:\/\//i);
});

test("renders legal routes", async () => {
  const privacy = await render("/privacy");
  const terms = await render("/terms");
  assert.equal(privacy.status, 200);
  assert.equal(terms.status, 200);
  assert.match(await privacy.text(), /<h1>Privacy Policy<\/h1>/i);
  assert.match(await terms.text(), /<h1>Service Terms<\/h1>/i);
});
