import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = [
    {
        ignores: [
            ".next/**",
            "out/**",
            "node_modules/**",
            "src/components/cinema/**",
            "src/components/layout/**",
            "src/components/portfolio/**",
            "src/components/sections/**",
            "src/components/ui/**",
            "src/components/vane/**",
        ],
    },
    ...nextVitals,
    ...nextTs,
];

export default eslintConfig;
