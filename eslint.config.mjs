import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import unusedImports from 'eslint-plugin-unused-imports';

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'dist/**',
    'coverage/**',
    'node_modules/**',
  ]),
  {
    plugins: {
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports,
    },
    rules: {
      'react/display-name': 'off',
      'react-hooks/exhaustive-deps': 'off',

      'simple-import-sort/imports': 'error',
      'simple-import-sort/exports': 'error',

      'no-useless-escape': 'off',
      'no-constant-condition': 'off',

      'no-unused-vars': [
        'error',
        { vars: 'all', args: 'none', ignoreRestSiblings: false },
      ],

      // 네가 올린 JSON의 no-unused-imports-ts는 규칙명이 환경/버전마다 달라서
      // flat config에선 이 규칙으로 가는 게 가장 안전함
      'unused-imports/no-unused-imports': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
    },
  },
]);

export default eslintConfig;
