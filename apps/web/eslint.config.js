import base from '@repo/eslint-config'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const tsconfigRoot = dirname(fileURLToPath(import.meta.url))
const tsconfigFile = join(tsconfigRoot, 'tsconfig.json')
const tsconfigRootPosix = tsconfigRoot.replace(/\\/g, '/')

const typedFileGlobsAbsolute = [
  `${tsconfigRootPosix}/**/*.{ts,tsx,vue}`,
  `${tsconfigRootPosix}/**/*.d.ts`,
]

// Extend the shared config with project-scoped type-aware settings.
export default [
  ...base,
  {
    name: 'web:type-aware',
    files: typedFileGlobsAbsolute,
    languageOptions: {
      parserOptions: {
        project: tsconfigFile,
        projectService: true,
        tsconfigRootDir: tsconfigRoot,
      },
    },
    rules: {
      // Add stricter or app-specific rules that require type checking here.
    },
  },
]
