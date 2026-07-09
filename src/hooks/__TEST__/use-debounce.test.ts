import {expect, describe, it, vi} from 'vitest'
import { renderHook } from '@testing-library/react'
import generateTestWrapper from '../../__mocks__/test-wrapper'
import useDebounce from '../use-debounce'

describe('Test use-debounce functionality', async () => {
    it('should stop the interval only when typing under 300ms', async () => {
        const {result} = renderHook(() => useDebounce(), {
            wrapper: generateTestWrapper(''),
        })

        const reset = vi.spyOn(globalThis, 'clearTimeout').mockImplementationOnce((id) => id)

        result.current(() => {})
        expect(reset).not.toHaveBeenCalled()

        await new Promise((resolve) => setTimeout(() => resolve(''), 100))

        result.current(() => {})
        expect(reset).toHaveBeenCalled()
    })
})

