import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

interface LoadingSpinnerProps {
  className?: string;
  logoSrc?: string;
  size?: "sm" | "md" | "lg";
  color?: string;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  className,
  logoSrc = "/assets/kneadlogo.jpeg",
  size = "sm",
  color = "primary",
}) => {
  const [isVisible, setIsVisible] = useState(false);

  const sizes = {
    sm: {
      container: "size-24",
      spinner: "size-24",
      logo: { width: 40, height: 40 },
      borderWidth: "border-2",
    },
    md: {
      container: "size-32",
      spinner: "size-32",
      logo: { width: 56, height: 56 },
      borderWidth: "border-3",
    },
    lg: {
      container: "size-40",
      spinner: "size-40",
      logo: { width: 72, height: 72 },
      borderWidth: "border-4",
    },
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.3,
        when: "beforeChildren",
        staggerChildren: 0.1,
      },
    },
  };

  const spinnerVariants = {
    hidden: {
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.3,
      },
    },
  };

  const pulseVariants = {
    hidden: {
      opacity: 0.7,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        repeat: Infinity,
        repeatType: "reverse" as const,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.div
      className={cn(
        "absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm z-50",
        className
      )}
      initial="hidden"
      animate={isVisible ? "visible" : "hidden"}
      variants={containerVariants}
    >
      <div className="relative">
        <motion.div
          className={cn(
            `${sizes[size].spinner} rounded-full`,
            `border-t-${color} border-r-${color}/30 border-b-${color}/10 border-l-${color}/60`,
            sizes[size].borderWidth
          )}
          variants={spinnerVariants}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        {/* Centered logo with subtle pulse effect */}
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          variants={pulseVariants}
        >
          <img
            src={logoSrc}
            alt="Logo"
            width={sizes[size].logo.width}
            height={sizes[size].logo.height}
            className="rounded-md shadow-md"
          />
        </motion.div>
      </div>
    </motion.div>
  );
};

export default LoadingSpinner;
