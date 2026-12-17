// Validates the built HTML (dist/). Exceptions are explained one by one.
export default {
  extends: ['html-validate:recommended'],
  rules: {
    // HTML5 allows ids that start with a digit; Astro derives heading ids from titles such as "1. ...".
    'valid-id': ['error', { relaxed: true }],
    // Astro writes "<!doctype html>" in its redirect pages; lowercase is valid HTML.
    'doctype-style': 'off',
    // Article titles come from the former site and are kept as is for SEO continuity.
    'long-title': 'off',
    // Safari drops list semantics when list-style is none: the explicit role="list" is deliberate.
    'no-redundant-role': 'off',
  },
};
