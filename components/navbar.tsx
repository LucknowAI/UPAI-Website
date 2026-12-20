"use client"

import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { UpaiWordmark } from "@/components/ui/upai-logo"

// Five links and one button. Research and Projects are reached from What we do
// and the footer; FAQs and Contact live in the footer.
const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "What we do", href: "/what-we-do" },
  { name: "Events", href: "/events" },
  { name: "Partner with us", href: "/partner" },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // While the mobile menu is open the page behind it does not scroll.
  useEffect(() => {
    if (!mobileMenuOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previous
    }
  }, [mobileMenuOpen])

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!mobileMenuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [mobileMenuOpen])

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full transition-all duration-300",
        scrolled ? "bg-black/85 backdrop-blur-md border-b border-white/10" : "bg-transparent",
      )}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" aria-label="UPAI Labs Foundation, home" className="flex items-center text-white">
          <UpaiWordmark className="h-7 w-[108px]" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium text-white/90 hover:text-community transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/support"
            className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black transition-colors hover:bg-white/90"
          >
            Support us
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-foreground hover:text-primary transition-colors"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden bg-card border-b border-white/10 shadow-2xl shadow-black">
          <nav aria-label="Main" className="container py-4 flex flex-col">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-foreground hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-4">
              <Link
                href="/support"
                onClick={() => setMobileMenuOpen(false)}
                className="block rounded-full bg-white px-4 py-2 text-center text-sm font-medium text-black transition-colors hover:bg-white/90"
              >
                Support us
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
