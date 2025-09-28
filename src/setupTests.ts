import { expect } from 'vitest'
import matchers from '@testing-library/jest-dom/matchers'
import { cleanup } from '@testing-library/react'

expect.extend(matchers)

// Ensure cleanup between tests
try {
  // Vitest attaches afterEach globally
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { afterEach } = require('vitest')
  afterEach(() => {
    cleanup()
  })
} catch {}