import typescript from "@rollup/plugin-typescript";
import { nodeResolve } from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import dts from "rollup-plugin-dts";

const config = [
  {
    input: "src/index.ts",
    output: [
      // Minified ES Module (primary production format)
      {
        file: "dist/index.js",
        format: "es",
        sourcemap: false,
        exports: "named",
        plugins: [terser()],
      },
      // Minified UMD (for browser/CDN usage)
      {
        file: "dist/index.umd.js",
        format: "umd",
        name: "GistSDK",
        sourcemap: false,
        exports: "named",
        plugins: [terser()],
      },
    ],
    plugins: [
      nodeResolve(),
      typescript({
        tsconfig: "./tsconfig.json",
        declaration: false,
        declarationDir: null,
      }),
    ],
    external: [],
    treeshake: true,
  },
  // TypeScript declarations bundle
  {
    input: "src/index.ts",
    output: {
      file: "dist/index.d.ts",
      format: "es",
    },
    plugins: [
      dts({
        respectExternal: true,
      }),
    ],
  },
];

export default config;
