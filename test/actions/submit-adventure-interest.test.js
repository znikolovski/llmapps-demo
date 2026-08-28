const handler = require('../../actions/submit-adventure-interest/index.js');

describe('submit_adventure_interest handler', () => {
    const validArgs = {
        full_name: 'Jordan Reyes',
        email: 'jordan.reyes@email.com',
        adventure_interest: 'Lofoten Islands: Arctic Surfing at the Top of the World',
        message: 'Please have your team reach out about joining.'
    };

    test('content array shape', async () => {
        const out = await handler(validArgs);
        expect(Array.isArray(out.content)).toBe(true);
        expect(out.content[0]).toMatchObject({ type: 'text', text: expect.any(String) });
    });

    test('"I\'m sold on the Lofoten Islands Arctic Surfing trip" returns a confirmation', async () => {
        const out = await handler(validArgs);
        expect(out.content[0].text.length).toBeGreaterThan(0);
        expect(out.content[0].text).toMatch(/Jordan Reyes/);
        expect(out.structuredContent).toBeDefined();
        expect(out.structuredContent.confirmation_id).toEqual(expect.any(String));
        expect(out.structuredContent.status).toBe('received');
        expect(out.structuredContent.message).toMatch(/Jordan Reyes/);
    });

    test('structuredContent is a plain object, not a bare array', async () => {
        const out = await handler(validArgs);
        expect(typeof out.structuredContent).toBe('object');
        expect(Array.isArray(out.structuredContent)).toBe(false);
    });

    test('returns error message when full_name is missing', async () => {
        const out = await handler({ email: 'jordan.reyes@email.com', adventure_interest: 'Surfing' });
        expect(out.content[0].text).toMatch(/full_name|provide/i);
        expect(out.structuredContent.confirmation_id).toBeUndefined();
    });

    test('returns error message when adventure_interest is missing', async () => {
        const out = await handler({ full_name: 'Jordan Reyes', email: 'jordan.reyes@email.com' });
        expect(out.content[0].text).toMatch(/adventure_interest|provide/i);
    });

    test('rejects an invalid email address', async () => {
        const out = await handler({ full_name: 'Jordan Reyes', email: 'not-an-email', adventure_interest: 'Surfing' });
        expect(out.content[0].text).toMatch(/email/i);
        expect(out.structuredContent.confirmation_id).toBeUndefined();
    });

    test('generates a unique confirmation_id per submission', async () => {
        const a = await handler(validArgs);
        const b = await handler(validArgs);
        expect(a.structuredContent.confirmation_id).not.toEqual(b.structuredContent.confirmation_id);
    });

    test('accepts a free-form interest that does not match a known adventure', async () => {
        const out = await handler({
            full_name: 'Sam Rivers',
            email: 'sam@example.com',
            adventure_interest: 'Kayaking the Norwegian fjords'
        });
        expect(out.structuredContent.status).toBe('received');
        expect(out.content[0].text).toMatch(/Kayaking the Norwegian fjords/);
    });
});
