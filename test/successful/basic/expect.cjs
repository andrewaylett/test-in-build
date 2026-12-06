/** @type {import('test-in-build').AssertFunction} */
const assert = (blob, expect) => {
    expect(blob).not.toMatch('error');
    expect(blob).toMatch(/(#|ℹ) pass 3/);
};

// eslint-disable-next-line no-undef
module.exports = { assert };
