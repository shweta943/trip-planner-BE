const DAY_MS = 24 * 60 * 60 * 1000;
const ALLOWED_TIMES = new Set(['Morning', 'Afternoon', 'Evening']);

const isRecord = (value) =>
  value !== null && typeof value === 'object' && !Array.isArray(value);

const getText = (value, maxLength) =>
  typeof value === 'string' &&
  value.trim().length > 0 &&
  value.trim().length <= maxLength
    ? value.trim()
    : null;

export const getTripDayCount = (trip) => {
  const start = new Date(trip.startDate);
  const end = new Date(trip.endDate);

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;

  const startUtc = Date.UTC(
    start.getUTCFullYear(),
    start.getUTCMonth(),
    start.getUTCDate()
  );
  const endUtc = Date.UTC(
    end.getUTCFullYear(),
    end.getUTCMonth(),
    end.getUTCDate()
  );
  return Math.floor((endUtc - startUtc) / DAY_MS) + 1;
};

export const MAX_ITINERARY_DAYS = 14;

export const validateGeneratedItinerary = (candidate, trip) => {
  const dayCount = getTripDayCount(trip);
  if (
    !isRecord(candidate) ||
    !Array.isArray(candidate.days) ||
    candidate.days.length !== dayCount
  ) {
    throw new Error('Gemini returned an invalid itinerary day list.');
  }

  const start = new Date(trip.startDate);
  const startUtc = Date.UTC(
    start.getUTCFullYear(),
    start.getUTCMonth(),
    start.getUTCDate()
  );

  const days = candidate.days.map((day, index) => {
    if (!isRecord(day) || day.dayNumber !== index + 1) {
      throw new Error('Gemini returned an invalid itinerary day.');
    }

    const expectedDate = new Date(startUtc + index * DAY_MS)
      .toISOString()
      .slice(0, 10);
    const title = getText(day.title, 100);
    if (day.date !== expectedDate || !title) {
      throw new Error('Gemini returned an invalid itinerary day.');
    }

    if (
      !Array.isArray(day.activities) ||
      day.activities.length < 1 ||
      day.activities.length > 2
    ) {
      throw new Error('Gemini returned an invalid activity list.');
    }

    const activities = day.activities.map((activity) => {
      if (!isRecord(activity) || !ALLOWED_TIMES.has(activity.timeOfDay)) {
        throw new Error('Gemini returned an invalid activity.');
      }

      const activityTitle = getText(activity.title, 100);
      const description = getText(activity.description, 240);
      const location =
        activity.location === undefined || activity.location === ''
          ? ''
          : getText(activity.location, 100);

      if (!activityTitle || !description || location === null) {
        throw new Error('Gemini returned an invalid activity.');
      }

      return {
        timeOfDay: activity.timeOfDay,
        title: activityTitle,
        description,
        location,
      };
    });

    return { dayNumber: index + 1, date: expectedDate, title, activities };
  });

  return { days };
};
