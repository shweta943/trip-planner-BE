const TRIP_TYPES = new Set(['solo', 'couple', 'family', 'group']);
const ALLOWED_FIELDS = new Set([
  'destination',
  'startDate',
  'endDate',
  'travelers',
  'tripType',
  'budget',
  'interests',
  'vibe',
]);

const isCalendarDate = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = new Date(`${value}T00:00:00.000Z`);
  return (
    !Number.isNaN(date.valueOf()) && date.toISOString().slice(0, 10) === value
  );
};

/** Validate and normalize untrusted trip form input at the API boundary. */
export const validateTripPayload = (body) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { error: 'Request body must be a JSON object.' };
  }

  if (Object.keys(body).some((field) => !ALLOWED_FIELDS.has(field))) {
    return { error: 'Request contains unsupported fields.' };
  }

  const destination =
    typeof body.destination === 'string' ? body.destination.trim() : '';
  if (!destination) {
    return { error: 'Destination is required.' };
  }
  if (!isCalendarDate(body.startDate) || !isCalendarDate(body.endDate)) {
    return { error: 'Start and end dates must be valid YYYY-MM-DD dates.' };
  }
  if (body.endDate < body.startDate) {
    return { error: 'End date must be on or after the start date.' };
  }
  if (
    !Number.isInteger(body.travelers) ||
    body.travelers < 1 ||
    body.travelers > 10
  ) {
    return { error: 'Travelers must be a whole number between 1 and 10.' };
  }
  if (!TRIP_TYPES.has(body.tripType)) {
    return { error: 'Trip type is invalid.' };
  }
  if (
    body.budget !== undefined &&
    (!Number.isFinite(body.budget) || body.budget < 1000)
  ) {
    return {
      error: 'Budget must be a number of at least 1000, when provided.',
    };
  }
  if (
    body.interests !== undefined &&
    (!Array.isArray(body.interests) ||
      !body.interests.every((item) => typeof item === 'string'))
  ) {
    return { error: 'Interests must be an array of strings.' };
  }
  if (body.vibe !== undefined && typeof body.vibe !== 'string') {
    return { error: 'Vibe must be a string.' };
  }

  return {
    data: {
      destination,
      startDate: body.startDate,
      endDate: body.endDate,
      travelers: body.travelers,
      tripType: body.tripType,
      ...(body.budget !== undefined ? { budget: body.budget } : {}),
      interests: body.interests ?? [],
      vibe: body.vibe ?? '',
    },
  };
};
