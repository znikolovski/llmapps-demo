const handler = require('../../actions/search-destinations/index.js')

describe('search_destinations handler', () => {
    test('content is an array of text blocks', async () => {
        const out = await handler({})
        expect(out).toHaveProperty('content')
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) })
    })

    test('happy path returns all adventures with no filters', async () => {
        const out = await handler({})
        expect(out.content[0].text.length).toBeGreaterThan(0)
        expect(out.structuredContent.destinations.length).toBe(9)
    })

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler({})
        expect(typeof out.structuredContent).toBe('object')
        expect(Array.isArray(out.structuredContent)).toBe(false)
        expect(Array.isArray(out.structuredContent.destinations)).toBe(true)
    })

    test('filters by category', async () => {
        const out = await handler({ category: 'Surf' })
        const { destinations } = out.structuredContent
        expect(destinations.length).toBe(2)
        expect(destinations.every((d) => d.category === 'Surf')).toBe(true)
    })

    test('free-text query matches name and description', async () => {
        const out = await handler({ query: 'arctic' })
        const { destinations } = out.structuredContent
        expect(destinations.length).toBeGreaterThan(0)
        expect(destinations.every((d) => `${d.name} ${d.description}`.toLowerCase().includes('arctic'))).toBe(true)
    })

    test('"cold and challenging winter surfing/mountaineering" search returns adventures', async () => {
        const out = await handler({ category: 'Winter' })
        expect(out.structuredContent.destinations.length).toBeGreaterThan(0)
    })

    test('handles missing/empty args gracefully (both optional)', async () => {
        const out = await handler()
        expect(Array.isArray(out.content)).toBe(true)
        expect(out.structuredContent.destinations.length).toBe(9)
    })

    test('returns empty destinations array on zero matches', async () => {
        const out = await handler({ query: 'zzzznomatchzzzz' })
        expect(out.content[0].text).toMatch(/no wknd adventures found/i)
        expect(out.structuredContent.destinations).toEqual([])
    })
})
