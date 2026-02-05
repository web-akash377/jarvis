import { expect, test } from 'vitest'
import { existsSync } from 'node:fs'
import { join } from 'node:path'

test('security infrastructure files exist', () => {
  const root = process.cwd()
  expect(existsSync(join(root, 'SECURITY.md'))).toBe(true)
  expect(existsSync(join(root, '.gitignore'))).toBe(true)
  expect(existsSync(join(root, 'package.json'))).toBe(true)
  expect(existsSync(join(root, '.jules/sentinel.md'))).toBe(true)
})
