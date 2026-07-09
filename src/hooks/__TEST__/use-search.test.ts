import {expect, describe, it} from 'vitest'
import { renderHook } from '@testing-library/react'
import { useSearch } from '../use-search'
import generateTestWrapper from '../../__mocks__/test-wrapper'

describe('Test use-search functionality', () => {
    it('should have correct initial value when no query params', async () => {
        const {result} = renderHook(() => useSearch(), {
            wrapper: generateTestWrapper(''),
        })
        
        expect(result.current.searchValue).toBe('')
    })

    it('should have correct initial value based on the query params', async () => {
        const {result} = renderHook(() => useSearch(), {
            wrapper: generateTestWrapper('search=search character'),
        })
        
        expect(result.current.searchValue).toBe('search character')
    })

    it('should have correct debounce search functionality', async () => {
        const {result, rerender} = renderHook(() => useSearch(), {
            wrapper: generateTestWrapper(''),
        })

        result.current.updateSearchValue('1')
        result.current.updateSearchValue('12')
        result.current.updateSearchValue('123')
        result.current.updateSearchValue('1234')
        result.current.updateSearchValue('12345')

        await rerender()
        expect(result.current.searchValue).toBe('12345')
    })

})

