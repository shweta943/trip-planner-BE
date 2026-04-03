import js from "@eslint/js";
import globals from "globals";
import prettier from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";

export default [
  js.configs.recommended,
  {
    files: ["**/*.js", "**/*.mjs"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.node, // Enables Node.js global variables like 'process'
      },
    },
    plugins: {
      prettier: prettierPlugin,
    },
    rules: {
      "prettier/prettier": "error", // Reports Prettier issues as ESLint errors
      "no-unused-vars": "warn",
      "no-console": "off", // Usually off for backends to allow logging
    },
  },
  prettier, // Disables ESLint rules that might conflict with Prettier
];