import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import tsParser from '@typescript-eslint/parser';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite
    ],
    languageOptions: {
      parser: tsParser,
      globals: globals.browser
    },
    rules: {
      // require semicolons
      semi: ['error', 'always'],
      // disallow dangling commas
      'comma-dangle': ['error', 'never']
    }
  },
  {
    files: ['**/*.js'],
    extends: [js.configs.recommended, reactRefresh.configs.vite],
    languageOptions: {
      globals: globals.browser
    },
    rules: {
      semi: ['error', 'always'],
      'comma-dangle': ['error', 'never']
    }
  }
]);
