/**
 * Controller for fetching top destinations from FireStore for home page.
 */

import { getCachedFSDestinations } from "../utils/getCachedFSDestinations.utils.js";

const ONE_MONTH_MS = 30 * 24 * 60 * 60 * 1000;

export const getTopDestinations = async (req, res) => {
  try {
    const fsDestinations = await getCachedFSDestinations(ONE_MONTH_MS);
    return res.status(200).json(fsDestinations);
  } catch (error) {
    console.error("No data present in FS destinations collection");
    return res.status(500).json({
      error: error.message,
    });
  }
};
