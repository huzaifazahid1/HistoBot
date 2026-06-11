"use client";

import React from "react";
import { motion } from "framer-motion";

// Glass Panel component with customizable blur and opacity
export const GlassPanel = ({
  children,
  className = "",
  blurIntensity = "md",
  opacity = 20,
  border = true,
  hoverable = false,
  ...props
}) => {
  // Define blur values based on intensity
  const blurValues = {
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md",
    lg: "backdrop-blur-lg",
    xl: "backdrop-blur-xl",
  };

  const blurClass = blurValues[blurIntensity] || blurValues.md;

  // Define the base classes
  const baseClasses = `
    ${blurClass}
    bg-white bg-opacity-${opacity} dark:bg-black dark:bg-opacity-${opacity}
    ${border ? "border border-gray-200/30 dark:border-gray-700/30" : ""}
    rounded-xl shadow-xl
    ${
      hoverable
        ? "transition-all duration-300 hover:shadow-2xl hover:scale-[1.01]"
        : ""
    }
    ${className}
  `;

  return (
    <div className={baseClasses} {...props}>
      {children}
    </div>
  );
};

// Neumorphic Button component
export const NeumorphicButton = ({
  children,
  className = "",
  accent = "blue", // blue, purple, green, pink
  size = "md", // sm, md, lg
  onClick,
  disabled = false,
  type = "button",
  icon = null,
  ...props
}) => {
  // Define accent color classes
  const accentColors = {
    blue: "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white",
    purple:
      "bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white",
    pink: "bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white",
    green:
      "bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white",
  };

  // Define size classes
  const sizeClasses = {
    sm: "text-xs py-1.5 px-3",
    md: "text-sm py-2 px-4",
    lg: "text-base py-2.5 px-5",
  };

  const accentClass = accentColors[accent] || accentColors.blue;
  const sizeClass = sizeClasses[size] || sizeClasses.md;

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      whileHover={{
        boxShadow: "0 0 15px rgba(var(--accent-glow-color), 0.5)",
      }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${accentClass}
        ${sizeClass}
        rounded-full font-medium
        flex items-center justify-center gap-2
        transition-all duration-200
        shadow-lg
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-${accent}-500
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
      {...props}
    >
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
    </motion.button>
  );
};

// Message Bubble component
export const MessageBubble = ({
  isUser = false,
  content,
  timestamp,
  style = "rounded", // rounded, rectangular, speech
  className = "",
  ...props
}) => {
  // Define bubble styles
  const bubbleStyles = {
    rounded: "rounded-2xl",
    rectangular: "rounded-md",
    speech: isUser ? "rounded-2xl rounded-tr-sm" : "rounded-2xl rounded-tl-sm",
  };

  const bubbleStyle = bubbleStyles[style] || bubbleStyles.rounded;

  return (
    <div
      className={`
        p-4 ${bubbleStyle} 
        ${
          isUser
            ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white dark:from-blue-500 dark:to-indigo-500"
            : "bg-white bg-opacity-10 dark:bg-black dark:bg-opacity-20 backdrop-blur-sm border border-gray-200/20 dark:border-gray-700/30"
        }
        shadow-lg max-w-[85%]
        ${className}
      `}
      {...props}
    >
      <div className="text-sm md:text-base whitespace-pre-wrap">{content}</div>
      {timestamp && (
        <div
          className={`text-xs mt-1 ${
            isUser ? "text-blue-100" : "text-gray-400"
          }`}
        >
          {timestamp}
        </div>
      )}
    </div>
  );
};

// Other glassmorphism styled components
export const GlassInput = ({ className = "", icon = null, ...props }) => {
  return (
    <div className="relative">
      <input
        className={`
          w-full backdrop-blur-md bg-white/10 dark:bg-black/20
          border border-gray-200/30 dark:border-gray-700/30
          text-gray-800 dark:text-white
          rounded-full py-3 px-5 ${icon ? "pl-12" : ""}
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          focus:outline-none focus:ring-2 focus:ring-blue-500/50
          shadow-inner
          ${className}
        `}
        {...props}
      />
      {icon && (
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
          {icon}
        </div>
      )}
    </div>
  );
};

// Interactive Timeline component placeholder
export const TimelineSlider = () => {
  return (
    <div className="w-full h-12 backdrop-blur-md bg-white/10 dark:bg-black/20 rounded-full mt-4 relative">
      <div className="absolute inset-0 flex items-center justify-between px-8 text-xs text-gray-400">
        <span>Ancient</span>
        <span>Medieval</span>
        <span>Renaissance</span>
        <span>Modern</span>
        <span>Present</span>
      </div>
      <div className="absolute h-full w-1 bg-gradient-to-b from-purple-500 to-blue-500 rounded-full left-1/3"></div>
    </div>
  );
};
