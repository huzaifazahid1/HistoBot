"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { GlassPanel } from "../../components/GlassmorphicUI";
import { NeumorphicButton } from "../../components/GlassmorphicUI";
import {
  FiHome,
  FiClock,
  FiBookOpen,
  FiUser,
  FiSettings,
  FiMessageCircle,
  FiHelpCircle,
  FiMenu,
  FiPlusCircle,
  FiLogOut,
  FiSearch,
  FiChevronLeft,
  FiMoreVertical,
} from "react-icons/fi";

export default function ChatLayout({ children }) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeNav, setActiveNav] = useState("chat");
  const [searchOpen, setSearchOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Detect mobile screens
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSidebarOpen(false);
      }
    };

    handleResize(); // Initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Mock chat history data
  const chatHistory = [
    { id: 1, title: "Ancient Egypt and the Pyramids", date: "2 days ago" },
    { id: 2, title: "World War II Timeline", date: "5 days ago" },
    { id: 3, title: "Renaissance Artists and Works", date: "1 week ago" },
    { id: 4, title: "Industrial Revolution Innovations", date: "2 weeks ago" },
    { id: 5, title: "Ancient Greece Philosophers", date: "3 weeks ago" },
  ];

  const handleSignOut = () => {
    // Add sign out logic here
    console.log("Signing out...");
    // Redirect to home page
    router.push("/");
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const startNewChat = () => {
    console.log("Starting new chat...");
    // Implement new chat logic
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900/20 to-black transition-colors duration-300">
      {/* Background abstract elements */}
      
        <main className="flex-1 overflow-hidden">{children}</main>
      
    </div>
  );
}

// Navigation Button Component
const NavButton = ({ icon, isActive, onClick, label }) => {
  return (
    <div className="relative group">
      <button
        onClick={onClick}
        className={`
          relative p-3 rounded-xl transition-all duration-300
          ${
            isActive
              ? "bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-600 dark:text-blue-400 shadow-lg"
              : "hover:bg-white/30 dark:hover:bg-white/10 text-gray-600 dark:text-gray-400"
          }
        `}
        aria-label={label}
      >
        <div className="w-5 h-5">{icon}</div>

        {isActive && (
          <span className="absolute left-0 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-r-md"></span>
        )}
      </button>

      {/* Tooltip */}
      <div className="absolute left-full ml-2 p-2 bg-white dark:bg-gray-800 rounded-md shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 text-xs whitespace-nowrap">
        {label}
      </div>
    </div>
  );
};
