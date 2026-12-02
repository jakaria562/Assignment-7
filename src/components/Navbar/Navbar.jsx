
"use client";
import Link from "next/link";
import React from "react";
import { usePathname } from "next/navigation";
import {
  IoHomeOutline,
  IoTimeOutline,
  IoStatsChartOutline
} from "react-icons/io5";

const Navbar = () => {
  const pathname = usePathname();

  const isActive = (path) => pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">

  
          <Link href="/" className="text-2xl font-bold text-gray-800">
            Keen<span className="text-green-700">Keeper</span>
          </Link>

    
          <div className="flex items-center gap-3 sm:gap-6">

            <Link
              href="/"
                  className={`flex items-center gap-1 sm:gap-2 text-gray-600 text-sm sm:text-base ${ isActive("/")
                  ? " bg-emerald-800 font-bold px-3 py-2 rounded-xl text-white"
                  : ""} `}
            >
              <IoHomeOutline size={20} />
              Home
            </Link>

            <Link
              href="/timeLine"
              className={`flex items-center gap-1 sm:gap-2 text-gray-600  text-sm sm:text-base ${isActive("/timeLine")
                  ? " bg-emerald-800 font-bold px-3 py-2 rounded-xl text-white"
                  : ""} `}
            >
            
              <IoTimeOutline size={20} />
              Timeline
            </Link>

            <Link
              href="/stats"
             className={`flex items-center gap-1 sm:gap-2 text-gray-600  text-sm sm:text-base ${isActive("/stats")
                  ? " bg-emerald-800 font-bold px-3 py-2 rounded-xl text-white"
                  : ""} `}
            >
            
              <IoStatsChartOutline size={20} />
              Stats
            </Link>

          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
