import js from "@eslint/js";
import globals from "globals";

export default [
  js.configs.recommended,
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: "module",
      globals: { ...globals.browser, ...globals.node },
    },
  },
  {
    files: ["tests/**/*.js"],
    languageOptions: { globals: { ...globals.vitest } },
  },
  { ignores: ["node_modules/**", "dist/**", "coverage/**"] },
];
