"use client";
import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <h1 className="text-xl font-bold text-blue-600">My Website</h1>
      <div className="space-x-6">
        <Link href="/" className="hover:text-blue-500 font-medium">Home</Link>
        <Link href="/about" className="hover:text-blue-500 font-medium">About</Link>
        <Link href="/contact" className="hover:text-blue-500 font-medium">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
