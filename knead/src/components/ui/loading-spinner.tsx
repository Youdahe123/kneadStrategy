import React from "react";

type SpinnerSize = "small" | "medium" | "large";

interface LogoSpinnerProps {
  logoSrc: string;
  size?: SpinnerSize;
  className?: string;
  isLoading?: boolean;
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
}) => {
  if (!isLoading) return null;

  const validSize = Object.keys(sizes).includes(size) ? size : "medium";

  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{
        width: sizes[validSize].container.width,
        height: sizes[validSize].container.height,
      }}
    >
      <div className="animate-spin">
        <img
          src={logoSrc}
          alt="Loading"
          width={sizes[validSize].logo.width}
          height={sizes[validSize].logo.height}
          className="rounded-md shadow-md"
        />
      </div>
    </div>
  );
};

export default LogoSpinner;
