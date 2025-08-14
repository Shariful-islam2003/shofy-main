"use client";

import React from "react";
import {
  FaFacebook,
  FaGithub,
  FaYoutube,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";
import { twMerge } from "tailwind-merge";

const linksData = [
  { icon: <FaGithub />, href: "https://github.com/" },
  { icon: <FaFacebook />, href: "https://facebook.com/" },
  {
    icon: <FaYoutube />,
    href:
      "https://www.youtube.com/watch?v=4nX9CF-oTEY&list=RD4nX9CF-oTEY&start_radio=1",
  },
  { icon: <FaLinkedin />, href: "https://linkedin.com/in/your-profile" },
  { icon: <FaEnvelope />, href: "mailto:your@email.com" },
];

interface SocialLinkProps {
  className?: string;
  iconStyle?: string;
}

const SocialLink: React.FC<SocialLinkProps> = ({ className, iconStyle }) => {
  return (
    <div className={twMerge("flex justify-start gap-3 mt-5", className)}>
      {linksData.map(({ icon, href }, index) => (
        <a
          key={index}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={twMerge(
            "border border-black inline-flex p-2 rounded-md shadow hover:text-skyColor hover:border-skyColor transition duration-300 cursor-pointer",
            iconStyle
          )}
        >
          {icon}
        </a>
      ))}
    </div>
  );
};

export default SocialLink;
