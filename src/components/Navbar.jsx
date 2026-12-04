import { useEffect, useState } from "react";
import { HashLink } from "react-router-hash-link";
import { navLinks } from "/constants";

const LOGO_PATH = "/assets/logo/logo-1.png";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [hoveredLink, setHoveredLink] = useState(null);

    const closeMenu = () => setIsOpen(false);
    const toggleMenu = () => setIsOpen((previous) => !previous);

    // Navbar scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // Menu scroll lock and Escape key
    useEffect(() => {
        if (!isOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                closeMenu();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [isOpen]);

    return (
        <>
            {/* Loader-style Logo Shine on Hover Only */}
            <style>{`
                @keyframes nav-logo-shine {
                    0% {
                        background-position: 200% 0;
                    }

                    100% {
                        background-position: -100% 0;
                    }
                }

                .nav-logo-link .nav-logo-img {
                    transition: transform 450ms cubic-bezier(0.16, 1, 0.3, 1);
                }

                .nav-logo-link .nav-logo-shine {
                    opacity: 0;
                    background: linear-gradient(
                        110deg,
                        transparent 35%,
                        rgba(255, 255, 255, 0.75) 50%,
                        transparent 65%
                    );
                    background-size: 200% 100%;
                    background-position: 200% 0;
                    mask-image: url("${LOGO_PATH}");
                    mask-position: center;
                    mask-repeat: no-repeat;
                    mask-size: contain;
                    -webkit-mask-image: url("${LOGO_PATH}");
                    -webkit-mask-position: center;
                    -webkit-mask-repeat: no-repeat;
                    -webkit-mask-size: contain;
                    transition: opacity 200ms ease;
                }

                .nav-logo-link:hover .nav-logo-shine {
                    opacity: 1;
                    animation: nav-logo-shine 1.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                }

                @media (prefers-reduced-motion: reduce) {
                    .nav-logo-link .nav-logo-img,
                    .nav-logo-link .nav-logo-shine {
                        animation: none !important;
                        transition: none !important;
                        transform: none !important;
                    }
                }
            `}</style>

            {/* Navbar Header */}
            <header className="fixed inset-x-0 top-0 z-[70]">
                <nav
                    className={`flex h-[76px] items-center justify-between px-5 transition-all duration-500 ease-out sm:h-[88px] sm:px-8 lg:px-12 ${
                        isScrolled
                            ? "border-b border-white/15 bg-black/40 backdrop-blur-xl shadow-lg"
                            : "border-b border-transparent bg-transparent backdrop-blur-none shadow-none"
                    }`}
                >
                    {/* Logo (Hover-only Loader Shine + Subtle Slide) */}
                    <HashLink
                        smooth
                        to="/#hero"
                        onClick={closeMenu}
                        aria-label="Hotel Ambasewana home"
                        className="nav-logo-link relative inline-flex items-center"
                    >
                        <img
                            src={LOGO_PATH}
                            alt="Hotel Ambasewana"
                            className="nav-logo-img relative block h-auto w-[82px] object-contain sm:w-[100px]"
                        />
                        <span
                            aria-hidden="true"
                            className="nav-logo-shine pointer-events-none absolute inset-0"
                        />
                    </HashLink>

                    {/* Right Side Controls (Quick Book + Menu Toggle) */}
                    <div className="flex items-center gap-3 sm:gap-4">
                        <HashLink
                            smooth
                            to="/#booking"
                            onClick={closeMenu}
                            className="hidden rounded-full border border-white/30 bg-white/5 px-5 py-2.5 text-xs font-medium uppercase tracking-widest text-white backdrop-blur-md transition-all duration-300 hover:border-main hover:bg-main hover:text-bg sm:inline-flex"
                        >
                            Reserve Stay
                        </HashLink>

                        {/* Menu Toggle Button */}
                        <button
                            type="button"
                            onClick={toggleMenu}
                            aria-label={
                                isOpen
                                    ? "Close navigation menu"
                                    : "Open navigation menu"
                            }
                            aria-expanded={isOpen}
                            aria-controls="navigation-drawer"
                            className="relative z-[80] flex size-12 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/20 text-white backdrop-blur-md transition-all duration-300 ease-out hover:border-main hover:bg-main hover:text-bg active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main"
                        >
                            <span className="relative flex h-5 w-5 items-center justify-center">
                                <span
                                    className={`absolute h-[2px] w-5 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                        isOpen
                                            ? "rotate-45"
                                            : "-translate-y-[5px]"
                                    }`}
                                />
                                <span
                                    className={`absolute h-[2px] w-5 rounded-full bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                        isOpen
                                            ? "-rotate-45"
                                            : "translate-y-[5px]"
                                    }`}
                                />
                            </span>
                        </button>
                    </div>
                </nav>
            </header>

            {/* Backdrop Overlay (Click outside to close) */}
            <div
                onClick={closeMenu}
                aria-hidden="true"
                className={`fixed inset-0 z-[55] bg-black/60 backdrop-blur-sm transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen
                        ? "pointer-events-auto opacity-100"
                        : "pointer-events-none opacity-0"
                }`}
            />

            {/* Responsive Drawer: Full-screen on Mobile/Tablet, Half-screen on Desktop */}
            <aside
                id="navigation-drawer"
                aria-hidden={!isOpen}
                inert={!isOpen}
                className={`fixed inset-y-0 right-0 z-[60] flex h-[100dvh] w-full flex-col justify-between overflow-y-auto border-l border-white/10 bg-[#121212]/95 px-6 pt-24 pb-8 backdrop-blur-2xl transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none sm:px-10 lg:w-[50vw] lg:max-w-[680px] lg:px-14 lg:pt-28 lg:pb-10 ${
                    isOpen
                        ? "pointer-events-auto translate-x-0"
                        : "pointer-events-none translate-x-full"
                }`}
            >
                {/* Main Navigation Links */}
                <div className="my-auto flex flex-col gap-1 py-6">
                    {navLinks.map((link, index) => {
                        const isDimmed =
                            hoveredLink !== null && hoveredLink !== link.id;

                        return (
                            <HashLink
                                key={link.id}
                                smooth
                                to={`/#${link.id}`}
                                onClick={closeMenu}
                                onMouseEnter={() => setHoveredLink(link.id)}
                                onMouseLeave={() => setHoveredLink(null)}
                                tabIndex={isOpen ? 0 : -1}
                                style={{
                                    transitionDelay: isOpen
                                        ? `${150 + index * 75}ms`
                                        : "0ms",
                                }}
                                className={`group flex items-center justify-between border-b border-white/10 py-3.5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] sm:py-4 ${
                                    isOpen
                                        ? "translate-x-0 opacity-100"
                                        : "translate-x-10 opacity-0"
                                } ${isDimmed ? "opacity-40" : "opacity-100"}`}
                            >
                                <div className="flex items-baseline gap-4">
                                    <span className="font-mono text-xs text-main/70 transition-colors duration-300 group-hover:text-main">
                                        0{index + 1}
                                    </span>
                                    <span className="font-heading text-[clamp(1.5rem,3vw,2.5rem)] font-normal leading-tight text-white transition-transform duration-300 ease-out group-hover:translate-x-2 group-hover:text-main">
                                        {link.title}
                                    </span>
                                </div>

                                {/* Hover Arrow Indicator */}
                                <span className="flex size-9 items-center justify-center rounded-full border border-white/10 text-white/40 transition-all duration-300 group-hover:rotate-45 group-hover:border-main group-hover:bg-main group-hover:text-bg">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 20 20"
                                        fill="currentColor"
                                        className="size-4"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M5.22 14.78a.75.75 0 001.06 0l7.22-7.22v5.69a.75.75 0 001.5 0v-7.5a.75.75 0 00-.75-.75h-7.5a.75.75 0 000 1.5h5.69l-7.22 7.22a.75.75 0 000 1.06z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </span>
                            </HashLink>
                        );
                    })}
                </div>

                {/* Interactive Contact & Location Footer */}
                <div
                    style={{ transitionDelay: isOpen ? "380ms" : "0ms" }}
                    className={`grid grid-cols-1 gap-5 pt-6 text-sm text-white/75 transition-all duration-700 sm:grid-cols-2 ${
                        isOpen
                            ? "translate-y-0 opacity-100"
                            : "translate-y-6 opacity-0"
                    }`}
                >
                    {/* Address with Google Maps Link */}
                    <div className="space-y-1.5">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-main">
                            Heritage Walawwa
                        </p>
                        <a
                            href="https://maps.google.com/?q=Hotel+Ambasewana+Ussapitiya"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-start gap-2 leading-relaxed transition-colors hover:text-white"
                        >
                            <span>
                                Ambasewana Walawwa,
                                <br />
                                Ussapitiya, Mawanella, Sri Lanka
                            </span>
                        </a>
                    </div>

                    {/* Direct Contact Actions */}
                    <div className="space-y-2">
                        <p className="text-[11px] font-semibold uppercase tracking-widest text-main">
                            Reservations & Inquiries
                        </p>
                        <div className="flex flex-col gap-1.5">
                            <a
                                href="tel:+94770000000"
                                className="w-fit transition-colors hover:text-main"
                            >
                                +94 77 000 0000
                            </a>
                            <a
                                href="mailto:info@hotelambasewana.com"
                                className="w-fit transition-colors hover:text-main"
                            >
                                info@hotelambasewana.com
                            </a>
                        </div>

                        {/* Interactive Pills */}
                        <div className="flex flex-wrap gap-2 pt-2">
                            <a
                                href="https://wa.me/94770000000"
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-full border border-white/20 px-3.5 py-1 text-xs text-white transition-all hover:border-main hover:bg-main hover:text-bg"
                            >
                                WhatsApp
                            </a>
                            <a
                                href="https://maps.google.com/?q=Hotel+Ambasewana+Ussapitiya"
                                target="_blank"
                                rel="noreferrer"
                                className="rounded-full border border-white/20 px-3.5 py-1 text-xs text-white transition-all hover:border-main hover:bg-main hover:text-bg"
                            >
                                Get Directions ↗
                            </a>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Navbar;
