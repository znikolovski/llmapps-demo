// TODO: Replace MOCK_ADVENTURES + the synthetic confirmation with a real API call.
// See the TODO block below the handler for endpoint details.
// MOCK_ADVENTURES is the catalog of trips a visitor might express interest in —
// used here only to enrich the confirmation message when the interest matches a
// known adventure. The tool's real job is to record the enquiry and confirm it.
const MOCK_ADVENTURES = [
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
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function makeConfirmationId() {
    const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
    return `WKND-${Date.now().toString(36).toUpperCase()}-${rand}`;
}

module.exports = async ({ full_name = '', email = '', adventure_interest = '', message = '' }) => {
    const name = typeof full_name === 'string' ? full_name.trim() : '';
    const mail = typeof email === 'string' ? email.trim() : '';
    const interest = typeof adventure_interest === 'string' ? adventure_interest.trim() : '';
    const note = typeof message === 'string' ? message.trim() : '';

    if (!name) {
        return {
            content: [{ type: 'text', text: 'Please provide your full_name so the WKND team knows who to reach out to.' }],
            structuredContent: {}
        };
    }
    if (!mail || !EMAIL_RE.test(mail)) {
        return {
            content: [{ type: 'text', text: 'Please provide a valid email address for the WKND team to reply to.' }],
            structuredContent: {}
        };
    }
    if (!interest) {
        return {
            content: [{ type: 'text', text: 'Please provide the adventure_interest — the trip, activity, or destination you want to pursue.' }],
            structuredContent: {}
        };
    }

    const query = interest.toLowerCase();
    const matched = MOCK_ADVENTURES.find((a) => a.name.toLowerCase() === query)
        || MOCK_ADVENTURES.find((a) => a.name.toLowerCase().includes(query) || query.includes(a.name.toLowerCase()));

    const confirmationId = makeConfirmationId();
    const interestLabel = matched ? matched.name : interest;

    // TODO: persist the enquiry via the real API here (see TODO block below).

    let text = `Thanks, ${name} — your interest in "${interestLabel}" has been received. `
        + `The WKND Adventures team will reach out at ${mail} shortly. Your reference is ${confirmationId}.`;
    if (note) text += ` Note recorded: "${note}".`;

    return {
        content: [{ type: 'text', text }],
        // structuredContent — flat confirmation object matching outputSchema
        // (confirmation_id, status, message); this is a submission tool, not a list.
        structuredContent: {
            confirmation_id: confirmationId,
            status: 'received',
            message: `We've received your enquiry about "${interestLabel}", ${name}. A WKND Adventures guide will email you at ${mail} within 2 business days.`
        }
    };
};

/*
 * TODO: Replace the synthetic confirmation with a real API call.
 *
 * Suggested endpoint pattern (update based on actual site API):
 *   POST ${process.env.API_BASE_URL}/enquiries
 *   body: { full_name, email, adventure_interest, message }
 *
 * Environment variables to configure:
 *   API_BASE_URL   Base URL of the website's API
 *   API_KEY        API key if required (add to .env and app.config.yaml)
 *
 * Example fetch:
 *   const res = await fetch(`${process.env.API_BASE_URL}/enquiries`, {
 *     method: 'POST',
 *     headers: {
 *       'Content-Type': 'application/json',
 *       'Authorization': `Bearer ${process.env.API_KEY}`
 *     },
 *     body: JSON.stringify({ full_name, email, adventure_interest, message })
 *   });
 *   if (!res.ok) throw new Error(`API error: ${res.status}`);
 *   return await res.json();
 */
