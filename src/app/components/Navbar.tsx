import { Link, useLocation } from "react-router";
import { User } from "lucide-react";

export function Navbar() {
  const location = useLocation();
  
  // Don't show navbar on landing page
  if (location.pathname === "/") {
    return null;
  }

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-semibold text-[#0F172A]">
              VisionJob
            </Link>
            <div className="hidden md:flex gap-6">
              <Link
                to="/dashboard"
                className={`${
                  location.pathname === "/dashboard"
                    ? "text-[#3B82F6]"
                    : "text-gray-600 hover:text-[#3B82F6]"
                } transition-colors`}
              >
                Mon profil
              </Link>
              <Link
                to="/dashboard"
                className={`${
                  location.pathname === "/dashboard"
                    ? "text-[#3B82F6]"
                    : "text-gray-600 hover:text-[#3B82F6]"
                } transition-colors`}
              >
                Résultats
              </Link>
              <Link
                to="/recommendations"
                className={`${
                  location.pathname === "/recommendations"
                    ? "text-[#3B82F6]"
                    : "text-gray-600 hover:text-[#3B82F6]"
                } transition-colors`}
              >
                Reconversion
              </Link>
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#3B82F6] flex items-center justify-center">
            <User className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>
    </nav>
  );
}
