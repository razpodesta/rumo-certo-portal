import { FlatCompat } from '@eslint/eslintrc';
import nxPlugin from '@nx/eslint-plugin';

const compat = new FlatCompat({
  baseDirectory: import.meta.dirname,
});

export default [
  {
    ignores: ['node_modules', 'dist', '.next', '.nx', 'coverage'],
  },
  ...compat.config(nxPlugin.configs.typescript),
  ...compat.config(nxPlugin.configs.javascript),
  {
    files: ['**/*.ts', '**/*.tsx', '**/*.js', '**/*.jsx'],
    rules: {
      '@nx/enforce-module-boundaries': [
        'error',
        {
          enforceBuildableLibDependency: true,
          allow: [],
          depConstraints: [
            {
              sourceTag: '*',
              onlyDependOnLibsWithTags: ['*'],
            },
          ],
        },
      ],
    },
  },
];
