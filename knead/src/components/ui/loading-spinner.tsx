import React, { useState, useEffect } from "react";

type SpinnerSize = "small" | "medium" | "large";
type AnimationType = "spin" | "pulse" | "bounce" | "wave";

interface LogoSpinnerProps {
  logoSrc: string;
  size?: SpinnerSize;
  className?: string;
  isLoading?: boolean;
  loadingText?: string;
  textClassName?: string;
  animationType?: AnimationType;
  minDisplayTime?: number;
  delay?: number;
}

interface SizeConfig {
  container: {
    width: string;
    height: string;
  };
  logo: {
    width: number;
    height: number;
  };
}

const sizes: Record<SpinnerSize, SizeConfig> = {
  small: {
    container: {
      width: "48px",
      height: "48px",
    },
    logo: {
      width: 32,
      height: 32,
    },
  },
  medium: {
    container: {
      width: "64px",
      height: "64px",
    },
    logo: {
      width: 48,
      height: 48,
    },
  },
  large: {
    container: {
      width: "96px",
      height: "96px",
    },
    logo: {
      width: 72,
      height: 72,
    },
  },
};

const LogoSpinner: React.FC<LogoSpinnerProps> = ({
  logoSrc,
  size = "medium",
  className = "",
  isLoading = true,
  loadingText = "Loading...",
  textClassName = "",
  animationType = "spin",
  minDisplayTime = 500, // Once shown, display for at least 500ms
  delay = 300, // Wait 300ms before showing
}) => {
  const [shouldDisplay, setShouldDisplay] = useState(false);
  const [loadStartTime, setLoadStartTime] = useState<number | null>(null);

  useEffect(() => {
    let delayTimer: NodeJS.Timeout | null = null;
    let minDisplayTimer: NodeJS.Timeout | null = null;

    if (isLoading) {
      // Record when loading started
      if (loadStartTime === null) {
        setLoadStartTime(Date.now());
      }

      // Set a timer to show the spinner after the delay
      delayTimer = setTimeout(() => {
        setShouldDisplay(true);
      }, delay);
    } else {
      // If we're no longer loading but we've been displaying the spinner...
      if (shouldDisplay && loadStartTime !== null) {
        const currentDisplayTime = Date.now() - loadStartTime;

        // If we haven't displayed for minimum time, keep showing
        if (currentDisplayTime < minDisplayTime) {
          const remainingTime = minDisplayTime - currentDisplayTime;
          minDisplayTimer = setTimeout(() => {
            setShouldDisplay(false);
            setLoadStartTime(null);
          }, remainingTime);
        } else {
          // We've displayed long enough, so hide
          setShouldDisplay(false);
          setLoadStartTime(null);
        }
      } else {
        // Reset state
        setShouldDisplay(false);
        setLoadStartTime(null);
      }
    }

    // Cleanup timers on unmount or when dependencies change
    return () => {
      if (delayTimer) clearTimeout(delayTimer);
      if (minDisplayTimer) clearTimeout(minDisplayTimer);
    };
  }, [isLoading, loadStartTime, delay, minDisplayTime, shouldDisplay]);

  // Don't render anything if we shouldn't display
  if (!shouldDisplay) return null;

  const validSize = Object.keys(sizes).includes(size) ? size : "medium";

  const getAnimationClass = () => {
    switch (animationType) {
      case "pulse":
        return "animate-pulse";
      case "bounce":
        return "animate-bounce";
      case "wave":
        return "animate-wave";
      case "spin":
      default:
        return "animate-spin";
    }
  };

  return (
    <div
      className={`flex flex-col items-center justify-center ${className}`}
      style={{
        width:
          sizes[validSize].container.width === "48px"
            ? "auto"
            : sizes[validSize].container.width,
        height:
          sizes[validSize].container.height === "48px"
            ? "auto"
            : sizes[validSize].container.height,
      }}
    >
      <div className={getAnimationClass()}>
        <img
          src={logoSrc}
          alt="Loading"
          width={sizes[validSize].logo.width}
          height={sizes[validSize].logo.height}
          className="rounded-md shadow-md"
        />
      </div>
      {loadingText && (
        <div className="mt-3 text-center">
          <div className="flex space-x-1 justify-center">
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "0s" }}
            ></div>
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "0.2s" }}
            ></div>
            <div
              className="w-2 h-2 bg-primary rounded-full animate-bounce"
              style={{ animationDelay: "0.4s" }}
            ></div>
          </div>
          <p className={`text-sm text-muted-foreground mt-1 ${textClassName}`}>
            {loadingText}
          </p>
        </div>
      )}
    </div>
  );
};

export default LogoSpinner;
