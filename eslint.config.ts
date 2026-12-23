import './scripts/eslint-typescript6.ts';
import eslint from '@eslint/js';
import tslint from 'typescript-eslint';
import eslintPluginCompat from 'eslint-plugin-compat';
import jsdoc from 'eslint-plugin-jsdoc';
import globals from 'globals';
import { defineConfig } from 'eslint/config';

export default defineConfig({ ignores: [ 'node_modules/**', 'tests/**', 'dist/**', '*.config.ts', 'benchmark/**' ] }, {
	extends: [
		eslint.configs.recommended,
		...tslint.configs.recommended,
		...tslint.configs.recommendedTypeChecked,
		jsdoc.configs['flat/recommended-typescript'],
		eslintPluginCompat.configs['flat/recommended']
	],
	plugins: { '@typescript-eslint': tslint.plugin, eslintPluginCompat, jsdoc },
	languageOptions: {
		globals: { ...globals['shared-node-browser'] },
		parser: tslint.parser,
		parserOptions: {
			projectService: true,
			ecmaFeatures: { impliedStrict: true },
			tsconfigRootDir: import.meta.dirname,
			allowAutomaticSingleRunInference: true,
			warnOnUnsupportedTypeScriptVersion: false
		}
	},
	settings: {
		jsdoc: {
			mode: 'typescript',
			structuredTags: {
				template: { name: 'namepath-defining', type: true }
			}
		}
	},
	rules: {
		'jsdoc/no-types': [ 'error', { contexts: ['any'] } ],
		'jsdoc/check-param-names': [ 'error', { checkDestructured: false	}	],
		'jsdoc/require-param': [ 'error',	{ checkDestructured: false } ],
		'jsdoc/tag-lines': 0,
		'jsdoc/no-defaults': 0,
		'jsdoc/require-jsdoc': [ 'error',	{
				exemptEmptyConstructors: true,
				require: {
					ArrowFunctionExpression: true,
					ClassDeclaration: true,
					FunctionExpression: true,
					MethodDefinition: true
				}
			}
		],
		indent:  ['error', 'tab', { SwitchCase: 1 } ],
		'linebreak-style': ['error', 'unix'],
		quotes: ['error', 'single'],
		semi: ['error', 'always', {
			omitLastInOneLineBlock: true,
			omitLastInOneLineClassBody: true
		}],
		'@typescript-eslint/unbound-method': 'off',
		'@typescript-eslint/restrict-template-expressions': 'off',
		'@typescript-eslint/no-unsafe-enum-comparison': 'off',
		'@typescript-eslint/no-unused-vars': ['error', {
			args: 'all',
			argsIgnorePattern: '^_',
			caughtErrors: 'all',
			caughtErrorsIgnorePattern: '^_',
			destructuredArrayIgnorePattern: '^_',
			varsIgnorePattern: '^_',
			ignoreRestSiblings: true
		}]
	}
}, {
	...tslint.configs.disableTypeChecked,
	files: ['scripts/**/*.ts']
});