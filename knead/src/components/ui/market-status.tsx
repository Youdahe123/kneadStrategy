import React, { useEffect, useState } from "react";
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

  useEffect(() => {
    const fetchMarketStatus = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:3001/clock");
        setMarketData(response.data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch market status:", err);
        setError("Unable to load market status");
      } finally {
        setLoading(false);
      }
    };

    // Fetch immediately
    fetchMarketStatus();

    // Update every minute
    const intervalId = setInterval(fetchMarketStatus, 60000);

    return () => clearInterval(intervalId);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center px-3 py-2 text-sm text-muted-foreground italic">
        Loading market status...
      </div>
    );
  }

  if (error) {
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
