import next from "eslint-config-next/core-web-vitals";
import typescript from "eslint-config-next/typescript";

const config = [
  { ignores: [".next/**", "next-env.d.ts"] },
  ...next,
  ...typescript,
  {
    rules: {
      curly: ["error", "all"],
      eqeqeq: "error",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { fixStyle: "inline-type-imports" },
      ],
      "padding-line-between-statements": [
        "error",
        { blankLine: "always", prev: "*", next: ["block-like", "return"] },
        { blankLine: "always", prev: "block-like", next: "*" },
      ],
    },
  },
];

export default config;
