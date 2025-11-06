import js from '@eslint/js'
import ts from 'typescript-eslint'
import vue from 'eslint-plugin-vue'
import prettier from 'eslint-config-prettier'

const config = [
  js.configs.recommended,
  ...ts.configs.recommended, // 仅语法级别（无类型）
  ...vue.configs['flat/essential'],
  {
    name: 'repo:base',
    files: ['**/*.{ts,tsx,vue,js}'],
    languageOptions: {
      parserOptions: {
        project: false, // ❗️不要在共享层启用类型感知
      },
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'warn',
    },
  },
  {
    ignores: ['dist', 'node_modules', '.turbo', 'coverage'],
  },
  prettier,
]

export default config
