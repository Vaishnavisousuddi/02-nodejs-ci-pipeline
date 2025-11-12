const assert = require('assert');
const { add } = require('../app');

describe('Addition Function Test', () => {
  it('should return 5 when adding 2 + 3', () => {
    assert.strictEqual(add(2, 3), 5);
  });
});
