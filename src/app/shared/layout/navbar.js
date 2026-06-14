"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "../components";
import { NAV_LINKS } from "../routes/nav-links";

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => {
    if (path === "/") return pathname === "/";
    return pathname.startsWith(path);
  };

  return (
    <nav className="w-full border border-[#262626] bg-white dark:bg-[#191919] px-6">

      <div className="flex h-20 items-center justify-between md:justify-start">

        {/* ================= LOGO (LEFT ALWAYS) ================= */}
        <Link href="/" className="text-lg font-semibold">
          My Blog
        </Link>

        {/* ================= DESKTOP NAV (CENTER) ================= */}
        <div className="hidden md:flex flex-1 justify-center items-center gap-6">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`px-3 py-1.5 rounded-md text-sm transition-all
                ${
                  isActive(link.path)
                    ? "bg-black text-white border border-[#333]"
                    : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* ================= DESKTOP BUTTON (RIGHT) ================= */}
        <div className="hidden md:block">
          <Button className="bg-[#ffd119] text-black hover:bg-[#ffe066] px-4 py-2 rounded-md">
            Contact Us
          </Button>
        </div>

        {/* ================= MOBILE BUTTON (RIGHT SIDE) ================= */}
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden ml-auto text-2xl text-white bg-transparent"
        >
          {isOpen ? "✕" : "☰"}
        </Button>
      </div>

      {/* ================= MOBILE MENU ================= */}
      {isOpen && (
        <div className="md:hidden flex flex-col gap-3 pb-4">

          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className={`px-3 py-2 rounded-md text-sm transition
                ${
                  isActive(link.path)
                    ? "bg-black text-white border border-[#333]"
                    : "text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white"
                }`}
            >
              {link.name}
            </Link>
          ))}

          <Button className="bg-[#ffd119] text-black px-4 py-2 rounded-md">
            Contact Us
          </Button>

        </div>
      )}
    </nav>
  );
}