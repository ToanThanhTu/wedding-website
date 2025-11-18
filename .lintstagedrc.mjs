import Path from 'node:path'

const buildEslintCommand = (filenames = []) =>
  `eslint --fix ${filenames.map((f) => Path.relative(process.cwd(), f)).join(' ')}`

const config = {
  '*.{js,jsx,ts,tsx}': ["prettier --write '**/*.{js,jsx,ts,tsx}'", buildEslintCommand],
  '*.{json,md,css,scss}': ["prettier --write '**/*.{json,md,css,scss}'"],
}

export default config
