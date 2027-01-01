const assert = require('node:assert/strict');
const { test } = require('node:test');
const { getHtmlMinifier } = require('@docusaurus/bundler');
const cheerio = require('cheerio');

test('Docusaurus minifies default types and preserves React hydration markers', async () => {
  const minifier = await getHtmlMinifier({ type: 'terser' });
  const { code } = await minifier.minify(
    '<p class="b a">Hello<!-- --> world</p>' +
    '<style type="text/css">p{color:red}</style>' +
    '<script type="text/javascript">init()</script>' +
    '<script type="application/json">{}</script>'
  );
  assert.ok(code.includes('<p class="b a">Hello<!-- --> world</p>'));
  assert.ok(code.includes('<style>'));
  assert.ok(code.includes('<script>'));
  assert.ok(code.includes('<script type="application/json">'));
});

test('Cheerio can select and traverse elements with domutils 4', () => {
  const $ = cheerio.load('<article><p class="intro">One</p><p>Two</p></article>');
  assert.equal($('article > p:not(.intro)').text(), 'Two');
  assert.equal($('p.intro').next().text(), 'Two');
});
