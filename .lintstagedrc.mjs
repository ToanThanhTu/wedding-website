/* eslint-disable @typescript-eslint/no-unsafe-argument */
import Path from "node:path";

const buildEslintCommand = (filenames = []) =>
  `next lint --fix --file ${filenames
    .map((f) => Path.relative(process.cwd(), f))
    .join(" --file ")}`;

const config = {
  "*.{js,jsx,ts,tsx}": [buildEslintCommand],
};

export default config;
