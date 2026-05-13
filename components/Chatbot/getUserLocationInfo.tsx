interface LocationInfo {
  ip: string;
  country: string;
  timestamp: number;
}

const LOCATION_CACHE_KEY = "user_location_info";
const CACHE_EXPIRY_TIME = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

const getUserLocationInfo = async (): Promise<{
  ip: string;
  country: string;
}> => {
  try {
    // Check if we have cached data that's still valid
    const cachedData = localStorage.getItem(LOCATION_CACHE_KEY);
    if (cachedData) {
      const parsedData: LocationInfo = JSON.parse(cachedData);
      const isExpired = Date.now() - parsedData.timestamp > CACHE_EXPIRY_TIME;

      if (!isExpired) {
        console.log("Using cached location data");
        return {
          ip: parsedData.ip,
          country: parsedData.country,
        };
      }
    }

    console.log("Fetching fresh location data...");

    // Method 1: Using ipapi.co (free tier allows 1000 requests/day)
    const response = await fetch("https://ipapi.co/json/");
    const data = await response.json();

    const locationInfo = {
      ip: data.ip || "unknown",
      country: data.country_name || "unknown",
    };

    // Cache the result with timestamp
    const cacheData: LocationInfo = {
      ...locationInfo,
      timestamp: Date.now(),
    };

    localStorage.setItem(LOCATION_CACHE_KEY, JSON.stringify(cacheData));

    return locationInfo;
  } catch (error) {
    console.error("Error fetching IP info from ipapi.co:", error);

    try {
      // Method 2: Fallback to ipify + ip-api (if first method fails)
      const ipResponse = await fetch("https://api.ipify.org?format=json");
      const ipData = await ipResponse.json();

      const countryResponse = await fetch(
        `http://ip-api.com/json/${ipData.ip}`
      );
      const countryData = await countryResponse.json();

      const locationInfo = {
        ip: ipData.ip || "unknown",
        country: countryData.country || "unknown",
      };

      // Cache the fallback result with timestamp
      const cacheData: LocationInfo = {
        ...locationInfo,
        timestamp: Date.now(),
      };

      localStorage.setItem(LOCATION_CACHE_KEY, JSON.stringify(cacheData));

      return locationInfo;
    } catch (fallbackError) {
      console.error("Error with fallback IP detection:", fallbackError);

      // Check if we have any cached data (even expired) as last resort
      const cachedData = localStorage.getItem(LOCATION_CACHE_KEY);
      if (cachedData) {
        const parsedData: LocationInfo = JSON.parse(cachedData);
        console.log("Using expired cached data as fallback");
        return {
          ip: parsedData.ip,
          country: parsedData.country,
        };
      }

      return {
        ip: "unknown",
        country: "unknown",
      };
    }
  }
};

export default getUserLocationInfo;
