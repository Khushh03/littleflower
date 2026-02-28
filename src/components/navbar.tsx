import { Link } from "@tanstack/react-router"
import { Menu, X, Search, Globe, ChevronDown } from "lucide-react"
import { useState, useEffect } from "react"

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll)
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    const navLinks = [
        { name: "OUR STORY", href: "/" },
        { name: "HOW WE HELP", href: "/" },
        { name: "WHY GIVING KITCHEN", href: "/" },
        { name: "GET INVOLVED", href: "/" },
        { name: "EVENTS", href: "/" },
    ]

    return (
        <nav
            className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? "bg-[#CAE6EA] text-[#1D3557]" : "text-white"}`}
        >
            {/* Top Utility Bar */}
            {!scrolled && (
                <div className="hidden border-b border-white/10 bg-black/40 backdrop-blur-md md:block">
                    <div className="container mx-auto flex h-10 items-center justify-end gap-6 px-4 text-[11px] font-bold tracking-widest text-white/90">
                        <button className="flex items-center gap-1.5 transition-colors hover:text-white">
                            <Search className="h-3.5 w-3.5" />
                            SEARCH
                        </button>
                        <button className="transition-colors hover:text-white">
                            CONTACT US
                        </button>
                        <div className="h-4 w-[1px] bg-white/20" />
                        <button className="flex items-center gap-1.5 transition-colors hover:text-white">
                            <Globe className="h-3.5 w-3.5" />
                            ENGLISH
                            <ChevronDown className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </div>
            )}

            {/* Main Navigation Row */}
            <div
                className={`${!scrolled ? "bg-black/20 backdrop-blur-sm" : ""}`}
            >
                <div className="container mx-auto flex h-20 items-center justify-between px-4">
                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-3">
                        <div className="flex flex-col items-start leading-none">
                            <span
                                className={`text-3xl font-black tracking-tighter ${scrolled ? "text-[#1D3557]" : "text-white"}`}
                            >
                                GIVING
                            </span>
                            <span
                                className={`text-sm font-bold tracking-[0.2em] ${scrolled ? "text-[#1D3557]" : "text-white"}`}
                            >
                                KITCHEN
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden items-center gap-8 lg:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className={`text-[13px] font-extrabold tracking-widest transition-all hover:underline hover:underline-offset-8 ${scrolled ? "text-[#1D3557] hover:text-[#1D3557]" : "text-white/90 hover:text-white"}`}
                                activeProps={{
                                    className: scrolled
                                        ? "text-[#1D3557]"
                                        : "text-white",
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="hidden items-center gap-4 md:flex">
                        {/* Donate Button (Slanted Outline) */}
                        <button
                            className={`group relative px-8 py-3 text-sm font-black tracking-widest transition-all ${scrolled ? "text-[#1D3557]" : "text-white"}`}
                        >
                            <span className="relative z-10 uppercase">
                                Donate
                            </span>
                            {/* Custom Slanted Background (Outline) */}
                            <div
                                className={`absolute inset-0 border-2 transition-all ${scrolled ? "border-[#1D3557] group-hover:bg-[#1D3557]/5" : "border-white/80 group-hover:bg-white/10"}`}
                                style={{
                                    clipPath:
                                        "polygon(0 0, 100% 0, 100% 100%, 8% 100%)",
                                }}
                            />
                        </button>

                        {/* Ask For Help Button (Slanted Solid Orange) */}
                        <button className="group relative px-8 py-3 text-sm font-black tracking-widest text-white transition-all">
                            <span className="relative z-10 uppercase">
                                Ask For Help
                            </span>
                            {/* Custom Slanted Background (Solid) */}
                            <div
                                className="absolute inset-0 bg-[#EB5E42] transition-all group-hover:brightness-110"
                                style={{
                                    clipPath:
                                        "polygon(0 0, 92% 0, 100% 100%, 10% 100%)",
                                }}
                            />
                        </button>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <div className="flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`p-2 ${scrolled ? "text-[#1D3557]" : "text-white"}`}
                        >
                            {isOpen ? (
                                <X className="h-8 w-8" />
                            ) : (
                                <Menu className="h-8 w-8" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isOpen && (
                <div
                    className={`fixed inset-0 z-40 pt-20 md:hidden ${scrolled ? "bg-[#CAE6EA]" : "bg-black"}`}
                >
                    <div
                        className={`flex flex-col items-start gap-6 px-8 text-2xl font-black tracking-tighter ${scrolled ? "text-[#1D3557]" : "text-white"}`}
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.href}
                                className="hover:text-[#EB5E42]"
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="mt-10 flex w-full flex-col gap-4">
                            <button
                                className={`py-5 text-lg font-black ${scrolled ? "border-2 border-[#1D3557] text-[#1D3557]" : "bg-white text-black"}`}
                            >
                                DONATE
                            </button>
                            <button className="bg-[#EB5E42] py-5 text-lg font-black text-white">
                                ASK FOR HELP
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    )
}
