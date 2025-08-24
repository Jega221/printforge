"use client"

import Link from "next/link"
import Image from "next/image"
import NavLink from "@/app/components/NavLink"
import { usePathname } from "next/navigation"


export default function Navbar() {
  const pathname = usePathname()

  return (
    <header className="w-full bg-white">
      <nav className="flex justify-between px-6 py-4">
        <Link href="/">
          <div className="relative cursor-pointer">
            {/* Desktop Logo */}
            <Image
              src="/printforge-logo.png"
              alt="PrintForge Logo"
              width={200}
                height={50}
              className="w-[200px] h-auto hidden md:block"
            />
            {/* Mobile Logo */}
            <Image
              src="/printforge-logo-mobile.png"
              alt="PrintForge Logo"
              width={40}
                height={40}
              className="w-[40px] h-auto block md:hidden"
            />
          </div>
        </Link>
        <ul className="flex items-center gap-1.5">
          <NavLink href="/3d-models" isActive={pathname === "/3d-models"}>3D Models</NavLink>
          <NavLink href="/about" isActive={pathname === "/about"}>About</NavLink>
        </ul>
      </nav>
    </header>
  )
}