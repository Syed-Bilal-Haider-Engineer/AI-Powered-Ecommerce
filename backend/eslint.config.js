import js from "@eslint/js";
import tseslint from "typescript-eslint";
import prettier from "eslint-config-prettier";

export default [
  js.configs.recommended,

  ...tseslint.configs.recommended,

  prettier,

  {
    files: ["**/*.ts"],
    rules: {
        semi: ["error", "always"],
        quotes: ["error", "single"],
        indent: ["error", 2],
        "comma-dangle": ["error", "always-multiline"],

        "no-unused-vars": "warn",
        "@typescript-eslint/no-unused-vars": "warn",
        "no-duplicate-imports": "error",
        "no-multi-assign": "error",
        "import/no-duplicates": "error",
        "no-console": "off",
    },
  },
];