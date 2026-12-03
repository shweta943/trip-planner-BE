import assert from 'node:assert/strict';
import test from 'node:test';
import { validateTripPayload } from '../validators/trip.validation.js';

const validTrip = {
  destination: 'Pune',
  startDate: '2026-12-10',
  endDate: '2026-12-12',
  travelers: 2,
  tripType: 'family',
  budget: 12000,
  interests: ['food'],
  vibe: 'relaxed',
};

test('accepts a valid trip and normalizes optional preferences', () => {
  const result = validateTripPayload({
    ...validTrip,
    interests: undefined,
    vibe: undefined,
  });

  assert.deepEqual(result.data.interests, []);
  assert.equal(result.data.vibe, '');
  assert.equal(result.data.destination, 'Pune');
});

test('rejects client-supplied ownership fields', () => {
  const result = validateTripPayload({ ...validTrip, ownerId: 'someone-else' });

  assert.match(result.error, /unsupported fields/);
});

test('rejects impossible calendar dates and reversed date ranges', () => {
  assert.match(
    validateTripPayload({ ...validTrip, startDate: '2026-02-30' }).error,
    /valid YYYY-MM-DD/
  );
  assert.match(
    validateTripPayload({ ...validTrip, startDate: '2026-12-13' }).error,
    /on or after/
  );
});

test('rejects invalid traveler counts, trip types, and budgets', () => {
  assert.match(
    validateTripPayload({ ...validTrip, travelers: 11 }).error,
    /between 1 and 10/
  );
  assert.match(
    validateTripPayload({ ...validTrip, tripType: 'business' }).error,
    /Trip type/
  );
  assert.match(
    validateTripPayload({ ...validTrip, budget: 500 }).error,
    /at least 1000/
  );
});
