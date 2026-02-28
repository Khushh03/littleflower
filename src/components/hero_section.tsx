import { Play, X } from "lucide-react"

export function HeroSection() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-zinc-950 text-white">
            {/* Background Video with Dark Overlay */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                <iframe
                    src="https://www.youtube.com/embed/sqGg9Er8hnE?autoplay=1&mute=1&loop=1&playlist=sqGg9Er8hnE&controls=0&showinfo=0&rel=0&enablejsapi=1&modestbranding=1&iv_load_policy=3"
                    className="absolute top-1/2 left-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-80 pointer-events-none"
                    allow="autoplay; encrypted-media"
                    title="Background Video"
                />
                <div className="absolute inset-0 bg-linear-to-r from-black/95 via-black/40 to-transparent" />
            </div>

            {/* Hero Content */}
            <div className="container relative z-10 mx-auto flex min-h-screen flex-col justify-center px-4 pt-32 pb-40 md:px-8">
                <div className="max-w-4xl">
                    <div className="mb-4 inline-block">
                        <h2 className="relative text-4xl font-black italic tracking-tighter md:text-6xl lg:text-7xl">
                            WE HELP
                            <div className="absolute -bottom-2 left-0 h-2 w-full bg-[#EB5E42] opacity-80" />
                        </h2>
                    </div>

                    <h1 className="flex flex-col text-6xl font-black leading-[0.9] tracking-tighter text-[#DFA62D] md:text-8xl lg:text-[10rem]">
                        <span>FOOD SERVICE</span>
                        <span>WORKERS</span>
                    </h1>

                    <div className="mt-12 flex flex-wrap gap-4 md:gap-6">
                        {/* Ask For Help Button */}
                        <button className="group relative px-10 py-5 text-lg font-black tracking-widest text-white transition-all active:scale-95">
                            <span className="relative z-10 uppercase">
                                Ask For Help
                            </span>
                            <div
                                className="absolute inset-0 bg-[#EB5E42] transition-all group-hover:brightness-110"
                                style={{
                                    clipPath:
                                        "polygon(0 0, 95% 0, 100% 100%, 5% 100%)",
                                }}
                            />
                        </button>

                        {/* Donate Button */}
                        <button className="group relative px-12 py-5 text-lg font-black tracking-widest transition-all active:scale-95">
                            <span className="relative z-10 uppercase">
                                Donate
                            </span>
                            <div
                                className="absolute inset-0 border-2 border-white/80 transition-all group-hover:bg-white/10"
                                style={{
                                    clipPath:
                                        "polygon(0 0, 100% 0, 100% 100%, 10% 100%)",
                                }}
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Video Preview Widget */}
            <div className="absolute right-0 bottom-24 z-20 hidden md:block lg:right-10">
                <div className="relative overflow-hidden border-2 border-white/20 bg-black/40 backdrop-blur-sm">
                    <div className="group relative h-40 w-72 cursor-pointer transition-transform hover:scale-[1.02]">
                        <img
                            src="/hero_background_restaurant_staff.png"
                            className="h-full w-full object-cover opacity-80"
                            alt="Video Preview"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/0 transition-colors">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur-md">
                                <Play className="h-8 w-8 fill-white text-white" />
                            </div>
                        </div>
                        <div className="absolute bottom-2 left-2 flex items-center gap-2 text-[10px] font-black tracking-widest text-white/80">
                            <span>GIVING KITCHEN</span>
                            <span className="h-1 w-1 rounded-full bg-white/40" />
                            <span>1:17</span>
                        </div>
                    </div>
                    <div className="flex items-center justify-between bg-[#1D3557] px-4 py-3 text-xs font-black tracking-widest text-white">
                        <span className="flex items-center gap-2">
                            <X className="h-3 w-3" />
                            JOIN THE MOVEMENT
                        </span>
                    </div>
                </div>
            </div>

            {/* Wavy Bottom Transition */}
            <div className="absolute bottom-0 left-0 w-full leading-0">
                <svg
                    viewBox="0 0 1440 120"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-auto w-full"
                >
                    <path
                        d="M0 60C120 40 240 20 480 20C720 20 840 100 1080 100C1320 100 1440 60 1440 60V120H0V60Z"
                        fill="#CAE6EA"
                    />
                </svg>
            </div>
        </section>
    )
}
