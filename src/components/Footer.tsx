"use client";

import React from "react";
import Container from "./Container";
import Image from "next/image";
import { logo } from "@/assets";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import SocialLink from "./SocialLink";

const Footer = () => {
  const links = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Categories", href: "/categories" },
    { name: "Offers", href: "/offers" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <footer className="py-10 bg-lightBg text-gray-700">
      <Container className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo & description */}
        <div>
          <Link href="/">
            <Image src={logo} alt="Logo" className="w-32 h-auto" />
          </Link>
          <p className="mt-4 text-sm text-gray-600 leading-relaxed max-w-xs">
            We are a team of designers and developers that create high quality WordPress themes.
          </p>
          <SocialLink />
        </div>

        {/* My Account */}
        <div>
          <h3 className="text-lg font-semibold mb-4">My Account</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            {links.map(link => (
              <li key={`account-${link.href}`}>
                <Link
                  href={link.href}
                  className="flex items-center gap-2 hover:text-primary transition"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-black inline-block align-middle"></span>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Information</h3>
          <ul className="space-y-2 text-sm text-gray-600">
            {links.map(link => (
              <li key={`info-${link.href}`}>
                <Link
                  href={link.href}
                  className="flex items-center gap-2 hover:text-primary transition"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-black inline-block align-middle"></span>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Talk to Us */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Talk to Us</h3>
          <p className="text-sm mb-1">Got Questions? Call us</p>
          <p className="text-xl font-bold mb-4">
            <a href="tel:+880158110976" className="hover:text-primary transition">
              +880158110976
            </a>
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <Mail className="w-4 h-4" />
            <a
              href="mailto:shofy@suppert.com"
              className="hover:text-primary transition"
            >
              shofy@suppert.com
            </a>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <a
              href="https://maps.google.com/?q=Dhaka"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              Dhaka, Bangladesh
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
