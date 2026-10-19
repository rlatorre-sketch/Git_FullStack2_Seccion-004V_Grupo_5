import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'

// Vitest no limpia el DOM entre tests por si solo (sin globals), asi que lo hacemos aqui
afterEach(() => {
  cleanup()
})
