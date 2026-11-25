import assert from "node:assert/strict";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const output = resolve("dist");
const base = "/Chen13754/";
const origin = "https://chen13754.github.io";
const pages = new Map(
  ["index.html", "cv/index.html"].map((file) => [
    file,
    readFileSync(resolve(output, file), "utf8"),
  ]),
);

for (const [file, html] of pages) {
  const pageUrl = new URL(base + file, origin);
  assert.match(html, /<main\b/i, `${file} needs a main landmark`);
  assert.match(html, /<h1\b/i, `${file} needs a page heading`);
  assert.doesNotMatch(html, /<script\b/i, `${file} must work without scripts`);
  assert(!html.includes("%BASE_URL%"), `Unresolved base URL in ${file}`);

  for (const [, reference] of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    if (/^[a-z][a-z0-9+.-]*:/i.test(reference)) continue;

    const url = new URL(reference, pageUrl);
    assert(
      url.pathname.startsWith(base),
      `Invalid Pages URL in ${file}: ${reference}`,
    );

    const path = url.pathname.endsWith("/")
      ? `${url.pathname}index.html`
      : url.pathname;
    const target = decodeURIComponent(path.slice(base.length));
    assert(
      statSync(resolve(output, target)).isFile(),
      `Missing file: ${target}`,
    );

    if (url.hash) {
      const anchor = decodeURIComponent(url.hash.slice(1));
      assert(
        pages.get(target)?.includes(`id="${anchor}"`),
        `Missing anchor: ${reference}`,
      );
    }
  }
}

for (const id of ["home", "about", "research", "journey", "contact"]) {
  assert(
    pages.get("cv/index.html").includes(`id="${id}"`),
    `Missing legacy CV anchor #${id}`,
  );
}

const pdf = "documents/yuyang-chen-cv.pdf";
assert(
  readFileSync(resolve(output, pdf)).equals(
    readFileSync(resolve("public", pdf)),
  ),
  "The built CV PDF must match the public source PDF",
);

console.log(
  "Static pages, internal links, legacy CV anchors, and CV PDF verified.",
);
