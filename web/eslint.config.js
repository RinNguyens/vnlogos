//  @ts-check

import { tanstackConfig } from "@tanstack/eslint-config"

export default [
  ...tanstackConfig,
  {
    rules: {
      "import/no-cycle": "off",
      "import/order": "off",
      "import/consistent-type-specifier-style": "off",
      "sort-imports": "off",
      "@typescript-eslint/array-type": "off",
      "@typescript-eslint/require-await": "off",
      "pnpm/json-enforce-catalog": "off",
    },
  },
  // SenUI components, copied in with `npx shadcn add https://senui.app/r/<name>.json` and kept as
  // shipped: their guards for older browsers (Intl.Segmenter, startViewTransition) read as
  // "always truthy" to the type checker.
  {
    files: ["src/components/sen/**"],
    rules: { "@typescript-eslint/no-unnecessary-condition": "off" },
  },
  {
    ignores: ["eslint.config.js", ".prettierrc"],
  },
]
