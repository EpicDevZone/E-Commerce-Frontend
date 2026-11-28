"use client";

import { HOME_ROUTE } from "@/constants/routes.js";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

const Logo = () => {
  const router = useRouter();
  return (
    <div>
      <button
        onClick={() => router.push(HOME_ROUTE)}
        className="flex items-center space-x-3 rtl:space-x-reverse"
      >
        <span className="self-center text-xl text-heading font-semibold whitespace-nowrap">
          Electro<span className="text-primary">shop</span>
        </span>
      </button>
    </div>
  );
};

export default Logo;
