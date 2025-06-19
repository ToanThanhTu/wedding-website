/* eslint-disable @typescript-eslint/no-unsafe-argument */
import Path from 'node:path'

const buildEslintCommand = (filenames = []) =>
  `next lint --fix --file ${filenames.map((f) => Path.relative(process.cwd(), f)).join(' --file ')}`

const config = {
  '*.{js,jsx,ts,tsx}': ["prettier --write '**/*.{js,jsx,ts,tsx}'", buildEslintCommand],
  '*.{json,md,css,scss}': ["prettier --write '**/*.{json,md,css,scss}'"],
}

export default config
