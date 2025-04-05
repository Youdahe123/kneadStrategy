import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

interface MarketClockData {
  is_open: boolean;
  next_open: string;
  next_close: string;
}

const MarketStatus: React.FC = () => {
  const [marketData, setMarketData] = useState<MarketClockData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const lastUpdatedRef = useRef<Date | null>(null);
  const marketDataRef = useRef<MarketClockData | null>(null);

  useEffect(() => {
    marketDataRef.current = marketData;
  }, [marketData]);

  useEffect(() => {
    const fetchMarketStatus = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:3001/clock");
        setMarketData(response.data);
        lastUpdatedRef.current = new Date();
        setError(null);
      } catch (err) {
        console.error("Failed to fetch market status:", err);
        setError("Unable to load market status");
      } finally {
        setLoading(false);
      }
    };

    // Helper function to determine if we need to update
    const shouldUpdate = () => {
      if (!lastUpdatedRef.current || !marketDataRef.current) return true;

      const now = new Date();

      // If it's been more than 12 hours since our last update, update again
      if (
        now.getTime() - lastUpdatedRef.current.getTime() >
        12 * 60 * 60 * 1000
      ) {
        return true;
      }

      // If market status has changed (open/closed transition), update
      const isMarketOpen = marketDataRef.current.is_open;
      const nextTransitionTime = new Date(
        isMarketOpen
          ? marketDataRef.current.next_close
          : marketDataRef.current.next_open
      );

      if (now > nextTransitionTime) {
        return true;
      }

      return false;
    };

    // Fetch on initial load
    fetchMarketStatus();

    // Set up a check every hour to see if we need to update
    const intervalId = setInterval(
      () => {
        if (shouldUpdate()) {
          console.log("Fetching market clock data...");
          fetchMarketStatus();
        } else {
          console.log("Market clock data still valid, skipping fetch");
        }
      },
      60 * 60 * 1000
    );

    return () => clearInterval(intervalId);
  }, []);

  if (loading && !marketData) {
    return (
      <div className="flex items-center px-3 py-2 text-sm text-muted-foreground italic">
        Loading market status...
      </div>
    );
  }

  if (error && !marketData) {
    return (
      <div className="flex items-center px-3 py-2 text-sm text-destructive">
        Market status unavailable
      </div>
    );
  }

  if (!marketData) {
    return null;
  }

  const formatTime = (timeString: string) => {
    const date = new Date(timeString);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className="flex items-center gap-2 px-3 py-2 rounded-md bg-muted/50 dark:bg-muted text-sm">
      <div
        className={`w-2 h-2 rounded-full ${
          marketData.is_open
            ? "bg-green-500 shadow-sm shadow-green-500/25"
            : "bg-red-500 shadow-sm shadow-red-500/25"
        }`}
      ></div>
      <span className="font-medium">
        Market {marketData.is_open ? "Open" : "Closed"}
      </span>
      <span className="text-muted-foreground text-xs">
        {marketData.is_open
          ? `Closes at ${formatTime(marketData.next_close)}`
          : `Opens at ${formatTime(marketData.next_open)}`}
      </span>
    </div>
  );
};

export default MarketStatus;
