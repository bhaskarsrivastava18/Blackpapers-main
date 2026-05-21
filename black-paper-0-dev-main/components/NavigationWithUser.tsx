"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Menu,
  X,
  ChevronDown,
  Linkedin,
  Instagram,
  Youtube,
  Twitter,
  LogIn,
  User,
  LogOut,
} from "lucide-react";
import UserDropdown from "./UserDropdown";

export default function NavigationWithUser() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [showUserTypeModal, setShowUserTypeModal] = useState(false);

  // Check if user is logged in on mount and when localStorage changes
  useEffect(() => {
    const checkLoginStatus = () => {
      const userId = localStorage.getItem("userId");
      const storedUsername = localStorage.getItem("username");
      
      if (userId && storedUsername) {
        setIsLoggedIn(true);
        setUsername(storedUsername);
      } else {
        setIsLoggedIn(false);
        setUsername("");
      }
    };

    // Check on mount
    checkLoginStatus();

    // Listen for storage changes (when user logs in/out in another tab)
    window.addEventListener('storage', checkLoginStatus);
    
    // Listen for custom event (when user logs in/out in same tab)
    window.addEventListener('loginStatusChanged', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', checkLoginStatus);
      window.removeEventListener('loginStatusChanged', checkLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    localStorage.removeItem("useremail");
    setIsLoggedIn(false);
    setUsername("");
    
    // Dispatch custom event to update other components
    window.dispatchEvent(new Event('loginStatusChanged'));
  };

  const handleLoginSuccess = (userId: string) => {
    const storedUsername = localStorage.getItem("username");
    if (storedUsername) {
      setIsLoggedIn(true);
      setUsername(storedUsername);
      
      // Dispatch custom event to update other components
      window.dispatchEvent(new Event('loginStatusChanged'));
    }
  };

  return (
    <nav className="fixed left-0 right-0 z-50 bg-primary/95 backdrop-blur-sm transition-all duration-300 ease-in-out shadow-[0_4px_15px_#cc6ce633] top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          {/* LEFT: logo + socials + CTA */}
          <div className="flex items-center gap-3 md:gap-4">
            <Link href="/" className="flex items-center">
              <img
                src="/logo_white.png"
                alt="BlackPapers"
                className="h-10 md:h-12 w-auto object-contain"
              />
            </Link>

            {/* Social links - your existing code */}
            <div className="hidden md:flex items-center gap-2 pl-1">
              {/* Your social links */}
            </div>

            <div className="hidden md:block pl-1">
              <Button className="btn-gradient text-white font-medium">
                Get Started
              </Button>
            </div>
          </div>

          {/* RIGHT: nav items + Login/User */}
          <div className="ml-auto hidden md:flex items-center gap-8">
            {/* Your navigation items */}
            
            {/* Login Button or User Dropdown */}
            {isLoggedIn ? (
              <UserDropdown username={username} onLogout={handleLogout} />
            ) : (
              <Button
                className="bg-accent hover:bg-accent/90 text-white font-medium flex items-center gap-2"
                onClick={() => setShowUserTypeModal(true)}
              >
                <LogIn className="w-4 h-4" />
                Login
              </Button>
            )}
          </div>

          {/* Mobile menu button */}
          <button className="ml-auto md:hidden text-primary-foreground">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* User Type Selector Modal - your existing modal */}
      {showUserTypeModal && (
        <div>
          {/* Your UserTypeSelector component with handleLoginSuccess callback */}
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </nav>
  );
}