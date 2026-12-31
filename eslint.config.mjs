import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettierConfig from 'eslint-config-prettier';
import pluginCypress from 'eslint-plugin-cypress';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';
import { defineConfig, globalIgnores } from 'eslint/config';
import { importX } from 'eslint-plugin-import-x';
import globals from 'globals';
import tseslint from 'typescript-eslint';

const allowedCommentPattern = /^\s*@ts-expect-error\s*$/;

const localPlugin = {
  rules: {
    'no-comments': {
      meta: {
        type: 'suggestion',
        schema: [],
        messages: {
          noComments: 'Comments are banned. Make the code self-explanatory.',
        },
      },
      create(context) {
        return {
          Program() {
            for (const comment of context.sourceCode.getAllComments()) {
              if (!allowedCommentPattern.test(comment.value)) {
                context.report({ loc: comment.loc, messageId: 'noComments' });
              }
            }
          },
        };
      },
    },
  },
};

const effectHookPattern = '/^use(Layout)?Effect$/';
const effectBanMessage =
  'No effects. Derive state during render, handle it in an event handler, or fetch with React Query.';
const hiddenComponentMessage =
  'Extract this JSX into its own component file instead of storing it in a variable (see #740).';
const jsx = ':matches(JSXElement, JSXFragment)';

export default defineConfig([
  globalIgnores([
    '.claude/**',
    '.next/**',
    'out/**',
    'build/**',
    'coverage/**',
    'next-env.d.ts',
  ]),
  {
    linterOptions: {
      noInlineConfig: true,
      reportUnusedDisableDirectives: 'error',
      reportUnusedInlineConfigs: 'error',
    },
  },
  js.configs.recommended,
  ...nextVitals,
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
    ],
    languageOptions: {
      parserOptions: {
        projectService: {
          allowDefaultProject: [
            'next.config.ts',
            'cypress.config.ts',
            'jest.config.ts',
            'cypress/support/*.ts',
          ],
        },
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': 'error',
      '@typescript-eslint/restrict-template-expressions': [
        'error',
        { allowNumber: true },
      ],
      '@typescript-eslint/switch-exhaustiveness-check': 'error',
    },
  },
  {
    files: ['src/**/*.{js,jsx,ts,tsx}', 'scripts/**/*.ts'],
    plugins: { local: localPlugin, 'import-x': importX },
    rules: {
      ...reactHooks.configs['recommended-latest'].rules,
      ...jsxA11y.flatConfigs.strict.rules,
      'local/no-comments': 'error',
      'no-console': 'error',
      eqeqeq: ['error', 'always'],
      'prefer-const': 'error',
      'no-var': 'error',
      'object-shorthand': 'error',
      'prefer-template': 'error',
      'no-nested-ternary': 'error',
      'no-param-reassign': ['error', { props: true }],
      'import/no-anonymous-default-export': 'error',
      'import-x/no-cycle': 'error',
      'import-x/no-duplicates': 'error',
      'import-x/first': 'error',
      'import-x/newline-after-import': 'error',
      'import-x/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            ['parent', 'sibling', 'index'],
            'type',
          ],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],
      'react/function-component-definition': [
        'error',
        {
          namedComponents: 'arrow-function',
          unnamedComponents: 'arrow-function',
        },
      ],
      'react/hook-use-state': 'error',
      'react/jsx-boolean-value': 'error',
      'react/jsx-curly-brace-presence': ['error', 'never'],
      'react/jsx-fragments': ['error', 'syntax'],
      'react/jsx-no-constructed-context-values': 'error',
      'react/jsx-no-leaked-render': [
        'error',
        { validStrategies: ['ternary', 'coerce'] },
      ],
      'react/jsx-no-useless-fragment': 'error',
      'react/jsx-pascal-case': 'error',
      'react/no-array-index-key': 'error',
      'react/no-danger': 'error',
      'react/no-multi-comp': 'error',
      'react/no-unstable-nested-components': 'error',
      'react/self-closing-comp': 'error',
      'no-restricted-syntax': [
        'error',
        {
          selector: `ImportDeclaration[source.value='react'] > ImportSpecifier[imported.name=${effectHookPattern}]`,
          message: effectBanMessage,
        },
        {
          selector: `MemberExpression[object.name='React'][property.name=${effectHookPattern}]`,
          message: effectBanMessage,
        },
        {
          selector: `Program > VariableDeclaration > VariableDeclarator > ${jsx}`,
          message: hiddenComponentMessage,
        },
        {
          selector: `Program > ExportNamedDeclaration > VariableDeclaration > VariableDeclarator > ${jsx}`,
          message: hiddenComponentMessage,
        },
        {
          selector: `VariableDeclarator[id.name=/^[a-z]/] > ArrowFunctionExpression > ${jsx}`,
          message: hiddenComponentMessage,
        },
        {
          selector: `VariableDeclarator[id.name=/^[a-z]/] > ArrowFunctionExpression > BlockStatement > ReturnStatement > ${jsx}`,
          message: hiddenComponentMessage,
        },
        {
          selector: `FunctionDeclaration[id.name=/^[a-z]/] > BlockStatement > ReturnStatement > ${jsx}`,
          message: hiddenComponentMessage,
        },
      ],
    },
  },
  {
    files: ['src/**/*.{js,jsx,ts,tsx}', 'scripts/**/*.ts'],
    ignores: ['**/*.test.{ts,tsx}', 'src/constants/**'],
    rules: {
      'max-lines': [
        'error',
        { max: 200, skipBlankLines: true, skipComments: true },
      ],
      'max-lines-per-function': [
        'error',
        { max: 80, skipBlankLines: true, skipComments: true },
      ],
      complexity: ['error', { max: 10, variant: 'modified' }],
      'max-depth': ['error', 3],
      'max-params': ['error', 3],
    },
  },
  {
    files: ['**/*.test.{ts,tsx}'],
    languageOptions: { globals: globals.jest },
  },
  {
    files: ['cypress/**/*.{js,ts}'],
    extends: [pluginCypress.configs.recommended],
  },
  prettierConfig,
]);
