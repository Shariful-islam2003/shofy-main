"use client";

import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import { useState } from "react";
import React from "react";
import { RiMenu3Fill } from "react-icons/ri";
import { RxCross2 } from "react-icons/rx";
import Link from "next/link";
import { FaGithub, FaFacebook, FaYoutube, FaLinkedin, FaEnvelope } from "react-icons/fa";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Cart", href: "/cart" },
  { label: "Orders", href: "/order" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

// 👇 Add your actual links here
const socialLinks = [
  { icon: <FaGithub size={22} />, href: "https://github.com/yourusername", label: "GitHub" },
  { icon: <FaFacebook size={22} />, href: "https://facebook.com/yourusername", label: "Facebook" },
  { icon: <FaYoutube size={22} />, href: "https://youtu.be/Uq9gPaIzbe8?si=wqjmqLyz65EsvKtZ", label: "YouTube" }, // ✅ Updated
  { icon: <FaLinkedin size={22} />, href: "https://linkedin.com/in/yourusername", label: "LinkedIn" },
  { icon: <FaEnvelope size={22} />, href: "mailto:your@email.com", label: "Email" },
];


const SocialLink = () => {
  return (
    <div className="flex justify-center gap-4 mt-4">
      {socialLinks.map(({ icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white hover:text-sky-400 transition"
          aria-label={label}
        >
          {icon}
        </a>
      ))}
    </div>
  );
};

const MobileNavigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Menu Icon */}
      <div
        className="text-2xl md:hidden text-gray-700 hover:text-themeColor duration-200 cursor-pointer"
        onClick={() => setIsOpen(true)}
      >
        <RiMenu3Fill />
      </div>

      {/* Mobile Dialog */}
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50 md:hidden">
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" aria-hidden="true" />

        {/* Dialog Panel */}
        <div className="fixed inset-0 flex items-center justify-center p-4">
          <DialogPanel className="relative w-full max-w-sm rounded-xl bg-black p-6 shadow-lg">
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 text-white hover:text-themeColor transition"
              aria-label="Close menu"
            >
              <RxCross2 size={24} />
            </button>

            {/* Title */}
            <DialogTitle className="text-lg font-semibold mb-5 text-white">
              Navigation Menu
            </DialogTitle>

            {/* Navigation Links */}
            <ul className="space-y-4">
              {navItems.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className="relative text-white hover:text-sky-400 group block"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full border border-white/80 inline-flex group-hover:border-sky-400" />
                      <span>{label}</span>
                    </div>
                    <span className="absolute w-full h-[1px] bg-white/80 left-0 -bottom-1 group-hover:bg-sky-400 duration-200" />
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social Icons */}
            <div className="mt-6">
              <p className="text-sm text-white/70 text-center mb-2">Follow us</p>
              <SocialLink />
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};

export default MobileNavigation;
