import { minify as minifyHtml } from 'html-minifier';

// Docusaurus and html-webpack-plugin require the old API. The new minifier
// only supports import and combines the two default type options.
export function minify(html, options = {}) {
  const { sortClassName, removeScriptTypeAttributes, removeStyleLinkTypeAttributes, ...rest } = options;
  return minifyHtml(html, {
    sortClassNames: sortClassName,
    removeDefaultTypeAttributes: removeScriptTypeAttributes && removeStyleLinkTypeAttributes,
    ...rest,
  });
}
