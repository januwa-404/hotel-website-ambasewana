function Hero() {
    return (
        <section className="relative isolate flex h-svh min-h-[600px] w-full flex-col justify-between overflow-hidden bg-[#10100e]">
            {/* Background Image */}
            <img
                src="/assets/hero-image/hero-image.jpg"
                alt="Hotel Ambasewana exterior in Ussapitiya"
                fetchPriority="high"
                className="absolute inset-0 -z-20 h-full w-full scale-[1.02] object-cover object-[center_35%] transition-transform duration-1000"
            />

            {/* Enhanced Overlays: Top light for architecture visibility, darker bottom for crisp text */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,9,0.45)_0%,rgba(10,10,9,0.2)_35%,rgba(10,10,9,0.78)_85%,rgba(10,10,9,0.95)_100%),linear-gradient(90deg,rgba(10,10,9,0.75)_0%,rgba(10,10,9,0.35)_45%,rgba(10,10,9,0.45)_100%)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background:radial-gradient(ellipse_at_50%_30%,transparent_0%,rgba(0,0,0,0.65)_100%)]"
            />

            {/* Top Spacer (Keeps top area open for Navbar & Hotel Roof/Balcony visibility) */}
            <div aria-hidden="true" className="h-16 shrink-0 sm:h-20 lg:h-24" />

            {/* Main Content Area — Pushed lower so the building shines above */}
            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-6 sm:px-8 sm:pb-10 lg:px-12 lg:pb-12">
                <div className="grid min-w-0 items-end gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1.45fr)_minmax(19rem,0.75fr)] lg:gap-12">
                    {/* Left Primary Column */}
                    <div className="min-w-0 max-w-3xl">
                        <div className="mb-2.5 flex items-center gap-3 sm:mb-4">
                            <span
                                aria-hidden="true"
                                className="h-px w-2 bg-main sm:w-4"
                            />
                            <p className="font-body text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-main sm:text-xs sm:tracking-[0.32em]">
                                Ussapitiya, Sri Lanka
                            </p>
                        </div>

                        <h1 className="font-heading text-[clamp(2.5rem,6.8vw,5.25rem)] font-medium leading-[0.92] tracking-tight text-white [text-shadow:0_4px_32px_rgba(0,0,0,0.45)]">
                            Ambasewana
                        </h1>

                        <p className="mt-2.5 max-w-2xl font-description text-[clamp(1.15rem,2.3vw,2.05rem)] italic leading-[1.12] text-white/95 sm:mt-4">
                            Where heritage meets a little more
                            <span className="text-main"> wonder.</span>
                        </p>

                        <p className="mt-2.5 max-w-md font-body text-[0.75rem] leading-relaxed text-white/75 sm:mt-3.5 sm:text-sm sm:leading-6">
                            Find your place to pause, reconnect, and make
                            meaningful moments in Ussapitiya.
                        </p>

                        {/* Action Buttons */}
                        <div className="mt-5 flex flex-wrap items-center gap-4 sm:mt-7 sm:gap-7">
                            <a
                                href="#rooms"
                                className="group inline-flex min-h-10 items-center justify-center gap-3 rounded-full bg-main px-5 py-2 font-body text-[0.65rem] font-bold uppercase tracking-[0.15em] text-[#17150e] shadow-[0_8px_30px_rgba(212,197,109,0.22)] transition-[transform,background-color,box-shadow] duration-300 hover:bg-[#e2d784] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main sm:min-h-11"
                            >
                                Explore rooms
                                <span
                                    aria-hidden="true"
                                    className="flex size-6 items-center justify-center rounded-full border border-black/30 transition-transform duration-300 group-hover:translate-x-1 sm:size-7"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        className="size-3.5 sm:size-4"
                                    >
                                        <path d="M4.5 12h15m-6-6 6 6-6 6" />
                                    </svg>
                                </span>
                            </a>

                            <a
                                href="#about"
                                className="group inline-flex min-h-9 items-center gap-3 font-body text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white/85 transition-colors duration-300 hover:text-main focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main"
                            >
                                Discover our story
                            </a>
                        </div>
                    </div>

                    {/* Right Editorial Card (Desktop & Large Tablets) */}
                    <aside className="hidden max-w-sm justify-self-end lg:block">
                        <div className="rounded-r-xl border-l-2 border-main/80 bg-black/25 px-6 py-5 backdrop-blur-sm xl:px-7 xl:py-6">
                            <p className="font-body text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-main">
                                A place to belong
                            </p>
                            <p className="mt-2.5 font-heading text-[1.45rem] leading-snug text-white xl:text-[1.65rem]">
                                A warm welcome, from the very first moment.
                            </p>
                            <p className="mt-2.5 font-body text-[0.8rem] leading-relaxed text-white/75">
                                Thoughtful stays and meaningful celebrations,
                                surrounded by the charm of Sri Lanka.
                            </p>
                            <a
                                href="#events"
                                className="group mt-4 inline-flex items-center gap-2.5 font-body text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-white/90 transition-colors duration-300 hover:text-main focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main"
                            >
                                See what’s possible
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.7"
                                    className="size-3.5 transition-transform duration-300 group-hover:translate-x-1"
                                    aria-hidden="true"
                                >
                                    <path d="M4.5 12h15m-6-6 6 6-6 6" />
                                </svg>
                            </a>
                        </div>
                    </aside>
                </div>
            </div>

            {/* Bottom Location & Scroll Bar (Pinned nicely within 100svh) */}
            <div className="mx-auto w-full max-w-7xl shrink-0 px-5 pb-4 sm:px-8 sm:pb-6 lg:px-12">
                <div className="flex items-center justify-between border-t border-white/15 pt-3.5 sm:pt-4">
                    {/* Social Media Icons */}
                    <div
                        aria-label="Hotel Ambasewana social media links"
                        className="flex items-center gap-2.5 sm:gap-3"
                    >
                        {/* Facebook */}
                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Visit Hotel Ambasewana on Facebook"
                            className="flex size-8 transform-gpu items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/75 transition-all duration-300 ease-out will-change-transform hover:-translate-y-0.5 hover:border-main hover:bg-main/10 hover:text-main focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main sm:size-9"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="size-3.5 transition-transform duration-300 ease-out group-hover:scale-105 sm:size-4"
                                aria-hidden="true"
                            >
                                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                            </svg>
                        </a>

                        {/* Instagram */}
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Visit Hotel Ambasewana on Instagram"
                            className="flex size-8 transform-gpu items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/75 transition-all duration-300 ease-out will-change-transform hover:-translate-y-0.5 hover:border-main hover:bg-main/10 hover:text-main focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main sm:size-9"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="size-3.5 sm:size-4"
                                aria-hidden="true"
                            >
                                <rect
                                    width="20"
                                    height="20"
                                    x="2"
                                    y="2"
                                    rx="5"
                                    ry="5"
                                />
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                            </svg>
                        </a>

                        {/* WhatsApp */}
                        <a
                            href="https://wa.me/94000000000"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Contact Hotel Ambasewana on WhatsApp"
                            className="flex size-8 transform-gpu items-center justify-center rounded-full border border-white/20 bg-white/5 text-white/75 transition-all duration-300 ease-out will-change-transform hover:-translate-y-0.5 hover:border-main hover:bg-main/10 hover:text-main focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main sm:size-9"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="size-3.5 sm:size-4"
                                aria-hidden="true"
                            >
                                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                            </svg>
                        </a>
                    </div>

                    {/* Scroll to Discover */}
                    <a
                        href="#about"
                        aria-label="Scroll to discover Hotel Ambasewana"
                        className="group flex items-center gap-3 font-body text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/75 transition-colors duration-300 ease-out hover:text-main focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-main sm:text-[0.65rem]"
                    >
                        <span className="hidden sm:inline">
                            Scroll to discover
                        </span>
                        <span
                            aria-hidden="true"
                            className="flex size-8 transform-gpu items-center justify-center rounded-full border border-white/30 bg-white/5 transition-all duration-300 ease-out will-change-transform group-hover:translate-y-0.5 group-hover:border-main group-hover:bg-main/10 sm:size-9"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                className="size-3.5 transition-transform duration-300 ease-out group-hover:translate-y-0.5 sm:size-4"
                            >
                                <path d="M12 5v14m-6-6 6 6 6-6" />
                            </svg>
                        </span>
                    </a>
                </div>
            </div>
        </section>
    );
}

export default Hero;
