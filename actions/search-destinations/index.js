// TODO: Replace MOCK_DATA with a real API call.
// See the TODO block below the handler for endpoint details.
const MOCK_DATA = [
    {
        name: 'Lofoten Islands: Arctic Surfing at the Top of the World',
        description: 'Seven days surfing between the Lofoten peaks in Norway — 7°C seas, Atlantic swell windows, and the legendary Unstad break under arctic skies.',
        image_url: 'https://wknd-adventures.run.place/blog/media_1bd10685af4f3d38127de55d4da60d4ef86518b8d.jpg?width=1200&format=pjpg&optimize=medium',
        category: 'Surf'
    },
    {
        name: 'W Circuit: 9 Days, 115 km — Patagonia',
        description: 'A day-by-day journal of the W Circuit through Torres del Paine — permit strategy, refugio logistics, Patagonian wind, and Grey Glacier.',
        image_url: 'https://wknd-adventures.run.place/blog/media_1e4b49be43a70d306b1c312d0d78dd369b5ccce40.jpg?width=750&format=jpg&optimize=medium',
        category: 'Expedition'
    },
    {
        name: 'Six Days Through the High Alps by Bike',
        description: "A self-supported touring ride over Col du Galibier, Col d'Izoard, and Col du Télégraphe from Saint-Jean-de-Maurienne to Briançon.",
        image_url: 'https://wknd-adventures.run.place/blog/media_1e56ff87aeb7dc7d3d4eb4acd41d468f583a00303.jpg?width=750&format=jpg&optimize=medium',
        category: 'Cycling'
    },
    {
        name: 'First Light on the Valley: Yosemite Rock Climbing',
        description: "A beginner's guide to Yosemite climbing — Swan Slab crack routes, the Yosemite Decimal grading system, trad gear lists, and season permits.",
        image_url: 'https://wknd-adventures.run.place/blog/media_13abc2aa7399e068d346e9f883c5be81f0bdfabf5.avif?width=750&format=avif&optimize=medium',
        category: 'Climbing'
    },
    {
        name: 'Why Cold Routes Demand Warm Minds: Winter Mountaineering',
        description: 'A winter mountaineering primer covering ice axe technique, crampon use, avalanche awareness, and a Ben Nevis case study.',
        image_url: 'https://wknd-adventures.run.place/blog/media_12bab1a689efff46698aae2d4591400d1208853ff.avif?width=750&format=avif&optimize=medium',
        category: 'Winter'
    },
    {
        name: 'Pavones and Playa Negra: Costa Rica Surf Guide',
        description: "Finding your feet on Costa Rica's Pacific and Caribbean breaks — wave-reading basics, reef ethics, and the reality of Pavones at six feet.",
        image_url: 'https://wknd-adventures.run.place/blog/media_168d4df680b92c68b36d08772450bd3d2ec2d19ce.jpg?width=750&format=jpg&optimize=medium',
        category: 'Surf'
    },
    {
        name: '48 Hours in the Sonoran: A Field Guide to Desert Survival',
        description: 'A field guide to the Sonoran Desert — water discipline, dawn-start heat management, arroyo navigation, and flash-flood awareness.',
        image_url: 'https://wknd-adventures.run.place/blog/media_19a5af1a42e99ed270bfc14e36e044ac83731bd28.jpg?width=750&format=jpg&optimize=medium',
        category: 'Desert'
    },
    {
        name: 'Reading a River: Wild Swimming Guide',
        description: 'A hybrid guide-essay on wild swimming — reading rivers, access ethics, cold-water management, and the gear for safe open-water swimming.',
        image_url: 'https://wknd-adventures.run.place/blog/media_183099ae6d06ddd8bbd52f5416f41782c6d9af77c.jpg?width=750&format=jpg&optimize=medium',
        category: 'Water'
    },
    {
        name: 'Sub-10 lb: What to Cut, What to Keep — Ultralight Backpacking',
        description: 'An honest gear guide to ultralight backpacking — where the weight lives, what to cut, what to keep, and when to ignore the dogma.',
        image_url: 'https://wknd-adventures.run.place/blog/media_11542d7349fe7aaf3224ac0eaa71c09bc9c82ea2f.jpg?width=750&format=jpg&optimize=medium',
        category: 'Hiking'
    }
]

module.exports = async ({ category = '', query = '' } = {}) => {
    const categoryFilter = typeof category === 'string' ? category.trim() : ''
    const queryFilter = typeof query === 'string' ? query.trim().toLowerCase() : ''

    const results = MOCK_DATA.filter((item) => {
        if (categoryFilter && item.category !== categoryFilter) return false
        if (queryFilter) {
            const haystack = `${item.name} ${item.description}`.toLowerCase()
            if (!haystack.includes(queryFilter)) return false
        }
        return true
    })

    if (results.length === 0) {
        const criteria = [
            categoryFilter ? `category "${categoryFilter}"` : '',
            queryFilter ? `matching "${query.trim()}"` : ''
        ].filter(Boolean).join(' ')
        return {
            content: [{ type: 'text', text: `No WKND adventures found${criteria ? ` for ${criteria}` : ''}.` }],
            // structuredContent.destinations — derived from action name "search_destinations" (bare array outputSchema rule)
            structuredContent: { destinations: [] }
        }
    }

    const summary = `Found ${results.length} WKND ${results.length === 1 ? 'adventure' : 'adventures'}`
        + `${categoryFilter ? ` in the ${categoryFilter} category` : ''}: `
        + `${results.map((r) => r.name).join('; ')}.`

    return {
        content: [{ type: 'text', text: summary }],
        // structuredContent.destinations — derived from action name "search_destinations" (bare array outputSchema rule)
        structuredContent: { destinations: results }
    }
}

/*
 * TODO: Replace MOCK_DATA with a real API call.
 *
 * Suggested endpoint pattern (update based on actual site API):
 *   GET ${process.env.API_BASE_URL}/adventures?category=${category}&query=${query}
 *
 * Environment variables to configure:
 *   API_BASE_URL   Base URL of the website's API
 *   API_KEY        API key if required (add to .env and app.config.yaml)
 *
 * Authentication: check the website's developer docs or network requests
 *   captured during browsing for the correct auth header pattern.
 *
 * Example fetch:
 *   const res = await fetch(
 *     `${process.env.API_BASE_URL}/adventures?category=${encodeURIComponent(category)}`,
 *     { headers: { 'Authorization': `Bearer ${process.env.API_KEY}` } }
 *   )
 *   if (!res.ok) throw new Error(`API error: ${res.status}`)
 *   return await res.json()
 */
