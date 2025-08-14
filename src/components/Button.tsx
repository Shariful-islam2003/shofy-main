"use client";

import React from "react";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  href?: string;
}

const Button: React.FC<ButtonProps> = ({ children, className, href, ...rest }) => {
  const baseClasses =
    "bg-themeColor/80 text-white py-2 px-6 hover:bg-themeColor cursor-pointer duration-200";

  if (href) {
    return (
      <Link href={href}>
        <a className={twMerge(baseClasses, className)}>{children}</a>
      </Link>
    );
  }

  return (
    <button
      {...rest}
      type="button"
      className={twMerge(baseClasses, className)}
    >
      {children}
    </button>
  );
};

export default Button;
