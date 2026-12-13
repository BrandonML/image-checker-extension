import js from "@eslint/js";
import globals from "globals";

// Security rules from the shared coding rules (dev.rules.security-code).
const securityRules = {
  "no-eval": "error",
  "no-implied-eval": "error",
  "no-new-func": "error",
  "no-script-url": "error"
};
const unused = { "no-unused-vars": ["error", { argsIgnorePattern: "^_", caughtErrors: "none" }] };

export default [
  { ignores: ["node_modules/**", "*.zip", "verification/**"] },
  js.configs.recommended,
  {
    files: ["background.js", "imageDetails.js", "imageUtils.js", "inspectorMode.js", "popup.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "script",
      globals: { ...globals.browser, ...globals.webextensions, chrome: "readonly", module: "writable" }
    },
    rules: { ...securityRules, ...unused }
  },
  {
    files: ["*.test.js", "build.js"],
    languageOptions: { ecmaVersion: "latest", sourceType: "commonjs", globals: { ...globals.node, ...globals.browser } },
    rules: { ...securityRules, ...unused }
  }
];
