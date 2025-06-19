import {dirname} from 'path'
import {fileURLToPath} from 'url'
import {FlatCompat} from '@eslint/eslintrc'
import {configs as EslintJSConfig} from '@eslint/js'

const fileName = fileURLToPath(import.meta.url)
const currentDirname = dirname(fileName)

const compat = new FlatCompat({
  baseDirectory: currentDirname,
  recommendedConfig: EslintJSConfig.recommended,
})

const eslintConfig = [
  ...compat.extends(
    'airbnb',
    'airbnb/hooks',
    'eslint:recommended',
    'next',
    'next/core-web-vitals',
    'next/typescript',
    'plugin:@next/next/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
    'plugin:react-hooks/recommended',
    'plugin:react/recommended',
    'prettier',
  ),
  ...compat.plugins('@typescript-eslint', 'simple-import-sort', 'unused-imports'),
  ...compat.config({
    parser: '@typescript-eslint/parser',
    parserOptions: {
      project: './tsconfig.json',
    },
    root: true,
    rules: {
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unused-vars': 'error',
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          jsx: 'never',
          ts: 'never',
          tsx: 'never',
        },
      ],
      'import/no-extraneous-dependencies': [
        'error',
        {
          devDependencies: ['**/eslint.config.mjs'],
        },
      ],
      'no-console': 'warn',
      'react/jsx-filename-extension': [1, {extensions: ['.tsx']}],
      'react/react-in-jsx-scope': 'off',
      'react/require-default-props': 'off',
    },
  }),
]

export default eslintConfig
