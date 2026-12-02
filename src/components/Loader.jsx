import { useEffect, useState } from "react";

const LOGO_PATH = "/assets/logo/logo-1.png";
const HERO_PATH = "/assets/hero-image/hero-image.jpg";

const MINIMUM_DISPLAY_TIME = 900;
const MAXIMUM_LOADING_TIME = 5000;
const EXIT_DURATION = 750;

// Preload and decode an image.
const loadImage = (src, fetchPriority = "auto") =>
    new Promise((resolve) => {
        const image = new Image();
        let settled = false;

        const finish = async (loaded) => {
            if (settled) return;
            settled = true;

            if (!loaded) {
                resolve(false);
                return;
            }

            try {
                await image.decode();
            } catch {
                // Continue if image decoding fails.
            }

            resolve(image.naturalWidth > 0);
        };

        image.onload = () => finish(true);
        image.onerror = () => finish(false);

        image.fetchPriority = fetchPriority;
        image.src = src;

        if (image.complete) {
            finish(image.naturalWidth > 0);
        }
    });

const Loader = ({ onComplete }) => {
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        let isMounted = true;
        let loadingTimeout;
        let cancelLoadingWait;
        let minimumDisplayTimeout;
        let exitTimer;

        const startTime = performance.now();

        const prepareWebsite = async () => {
            const assetLoading = Promise.allSettled([
                loadImage(LOGO_PATH, "high"),
                loadImage(HERO_PATH),
                document.fonts.ready,
            ]);

            // Maximum loading time safeguard.
            await Promise.race([
                assetLoading,
                new Promise((resolve) => {
                    cancelLoadingWait = resolve;
                    loadingTimeout = setTimeout(resolve, MAXIMUM_LOADING_TIME);
                }),
            ]);

            clearTimeout(loadingTimeout);

            if (!isMounted) return;

            // Respect minimum loader display time.
            const elapsedTime = performance.now() - startTime;
            const remainingTime = Math.max(
                0,
                MINIMUM_DISPLAY_TIME - elapsedTime,
            );

            minimumDisplayTimeout = setTimeout(() => {
                if (!isMounted) return;

                setIsExiting(true);
                exitTimer = setTimeout(() => {
                    if (isMounted) onComplete?.();
                }, EXIT_DURATION);
            }, remainingTime);
        };

        prepareWebsite();

        return () => {
            isMounted = false;
            clearTimeout(loadingTimeout);
            cancelLoadingWait?.();
            clearTimeout(minimumDisplayTimeout);
            clearTimeout(exitTimer);
        };
    }, [onComplete]);

    return (
        <>
            <style>
                {`
                    @keyframes loader-reveal {
                        from {
                            opacity: 0;
                            transform: translateY(18px) scale(0.97);
                        }

                        to {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                        }
                    }

                    @keyframes loader-logo-shine {
                        0%,
                        100% {
                            background-position: 200% 0;
                        }

                        45%,
                        70% {
                            background-position: -100% 0;
                        }
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .site-loader,
                        .site-loader__content,
                        .site-loader__shine {
                            animation: none !important;
                            transition: none !important;
                        }
                    }
                `}
            </style>

            <div
                className={`
                    site-loader
                    fixed inset-0 z-9999
                    flex min-h-svh w-full
                    items-center justify-center
                    bg-bg
                    transition-[opacity,visibility]
                    duration-750
                    ease-[cubic-bezier(0.76,0,0.24,1)]
                    ${
                        isExiting
                            ? "pointer-events-none invisible opacity-0"
                            : "visible opacity-100"
                    }
                `}
                role="status"
                aria-label="Loading Hotel Ambasewana"
                aria-busy={!isExiting}
            >
                <div
                    className="
                        site-loader__content
                        flex w-[85%] max-w-90
                        flex-col items-center
                        text-center
                    "
                    style={{
                        animation:
                            "loader-reveal 900ms cubic-bezier(0.16, 1, 0.3, 1) both",
                    }}
                >
                    {/* Logo */}
                    <div
                        className="
                            relative flex min-h-22.5
                            w-full max-w-65
                            items-center justify-center
                        "
                    >
                        <img
                            src={LOGO_PATH}
                            alt="Hotel Ambasewana"
                            loading="eager"
                            decoding="async"
                            fetchPriority="high"
                            className="
                                site-loader__logo
                                relative block h-auto w-full
                                max-w-65 object-contain
                            "
                        />
                        <span
                            aria-hidden="true"
                            className="site-loader__shine pointer-events-none absolute inset-0"
                            style={{
                                background:
                                    "linear-gradient(110deg, transparent 35%, rgba(255,255,255,0.7) 50%, transparent 65%)",
                                backgroundSize: "200% 100%",
                                animation:
                                    "loader-logo-shine 3.2s ease-in-out infinite",
                                maskImage: `url("${LOGO_PATH}")`,
                                maskPosition: "center",
                                maskRepeat: "no-repeat",
                                maskSize: "contain",
                                WebkitMaskImage: `url("${LOGO_PATH}")`,
                                WebkitMaskPosition: "center",
                                WebkitMaskRepeat: "no-repeat",
                                WebkitMaskSize: "contain",
                            }}
                        />
                    </div>

                    {/* Tagline */}
                    <p
                        className="
                            mt-3
                            font-[Montserrat]
                            text-[9px] font-medium
                            leading-relaxed
                            tracking-[0.24em]
                            text-main
                        "
                    >
                        WHERE HERITAGE MEETS LUXURY
                    </p>

                    {/* Loading text */}
                    <span
                        className="
                            mt-9.5
                            font-[Montserrat]
                            text-[9px] font-normal
                            leading-relaxed
                            tracking-[0.2em]
                            text-white/50
                        "
                    >
                        PREPARING YOUR EXPERIENCE
                    </span>
                </div>
            </div>
        </>
    );
};

export default Loader;
