/**
 * Function used to get CACHED response for top destination cards.
 * If the response is not CACHED, it fetches from FS and caches it.
 */
import { cache } from "../services/cacheData.js";
import { db } from "../services/firebaseAdmin.js";

const cacheKey = "top-destinations";

export const getCachedFSDestinations = async (ttl) => {
  const cachedResponse = cache.get(cacheKey);
  if (cachedResponse) {
    console.log("[CACHE HIT] Returning cached response for key:", cacheKey);
    return cachedResponse;
  }
  const fsDestinationCollection = await db.collection("destinationsForCards");
  const dataForCards = await fsDestinationCollection.get();
  const itemsList = dataForCards.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));

  if (itemsList) {
    if (ttl) {
      cache.set(cacheKey, itemsList, ttl);
    } else {
      cache.set(cacheKey, itemsList);
    }
  }
  console.log(
    "[CACHE MISS] Fetched API and cached response for key:",
    cacheKey,
  );
  return itemsList;
};
