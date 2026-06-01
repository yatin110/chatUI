import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
  {
    ignores: [".next/**", ".tools/**", "node_modules/**", "pnpm-lock.yaml"]
  },
  ...nextVitals,
  ...nextTs
];

export default eslintConfig;
