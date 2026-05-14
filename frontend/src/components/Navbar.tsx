"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [subdomain, setSubdomain] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const host = window.location.hostname;
      const parts = host.split('.');
      if (parts.length > 2 && parts[0] !== 'www') {
        setSubdomain(parts[0]);
      }
    }
  }, []);

  return (
    <nav className="bg-white border-b p-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600">
          TodoApp {subdomain && (
            <span className="text-gray-400 font-normal">
              | {subdomain.length > 12 ? `${subdomain.substring(0, 8)}...` : subdomain}
            </span>
          )}
        </Link>
        <div className="space-x-4">
          {!subdomain ? (
            <Link href="/register" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Get Started
            </Link>
          ) : (
            <span className="text-gray-600 italic">Welcome back!</span>
          )}
        </div>
      </div>
    </nav>
  );
}
