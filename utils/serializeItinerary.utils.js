export const serializeItinerary = (itinerary) => ({
  generatedAt: itinerary.generatedAt.toISOString(),
  days: itinerary.days.map((day) => ({
    dayNumber: day.dayNumber,
    date: day.date,
    title: day.title,
    activities: day.activities.map((activity) => ({
      timeOfDay: activity.timeOfDay,
      title: activity.title,
      description: activity.description,
      location: activity.location,
    })),
  })),
});
