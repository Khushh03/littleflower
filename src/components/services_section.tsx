import {
    ArrowUp,
    Utensils,
    Truck,
    Coffee,
    Beer,
    Store,
    School,
    ChefHat,
} from "lucide-react"

export function ServicesSection() {
    const categories = [
        {
            name: "CATERING",
            icon: ChefHat,
            slant: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)",
        },
        {
            name: "FOOD TRUCKS",
            icon: Truck,
            slant: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)",
        },
        {
            name: "CAFETERIAS",
            icon: School,
            slant: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)",
        },
        {
            name: "COFFEE SHOPS",
            icon: Coffee,
            slant: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)",
        },
        {
            name: "BARS + TAPROOMS",
            icon: Beer,
            slant: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)",
        },
        {
            name: "CONCESSIONS",
            icon: Store,
            slant: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)",
        },
        {
            name: "RESTAURANTS",
            icon: Utensils,
            slant: "polygon(10% 0, 100% 0, 90% 100%, 0 100%)",
        },
    ]

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" })
    }

    return (
        <section className="relative bg-[#CAE6EA] pt-40 pb-56 text-[#1D3557]">
            {/* Athletic Font Import */}
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Graduate&family=Barlow+Condensed:wght@800;900&display=swap');
                
                .font-athletic {
                    font-family: 'Graduate', serif;
                }
                .font-condensed {
                    font-family: 'Barlow Condensed', sans-serif;
                }
            `}</style>

            <div className="container mx-auto px-4">
                {/* Statistics Counter */}
                <div className="mb-40 flex flex-col items-center text-center">
                    <h2 className="font-athletic mb-8 text-[10rem] leading-none tracking-normal text-[#EB5E42] md:text-[15rem] lg:text-[15rem]">
                        35,000
                    </h2>
                    <div className="font-condensed flex flex-col items-center gap-4 font-black leading-[1.1] tracking-tight uppercase text-[#1D3557]">
                        <p className="text-2xl md:text-4xl lg:text-5xl">
                            Food service workers helped by programs
                        </p>
                        <p className="text-2xl opacity-90 md:text-4xl lg:text-5xl">
                            provided by Giving Kitchen
                        </p>
                    </div>
                </div>

                {/* Service Categories Grid */}
                <div className="flex flex-col items-center gap-6 lg:gap-8">
                    {/* Row 1: 4 items */}
                    <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
                        {categories.slice(0, 4).map((cat) => (
                            <div
                                key={cat.name}
                                className="group relative flex cursor-pointer items-center gap-4 bg-[#42A5F5] px-10 py-6 text-[#1D3557] transition-all hover:brightness-105 active:scale-95"
                                style={{ clipPath: cat.slant }}
                            >
                                <cat.icon className="h-7 w-7 stroke-[2.5]" />
                                <span className="font-condensed text-xl font-black tracking-widest whitespace-nowrap">
                                    {cat.name}
                                </span>
                            </div>
                        ))}
                    </div>
                    {/* Row 2: 3 items */}
                    <div className="flex flex-wrap justify-center gap-4 lg:gap-6">
                        {categories.slice(4).map((cat) => (
                            <div
                                key={cat.name}
                                className="group relative flex cursor-pointer items-center gap-4 bg-[#42A5F5] px-10 py-6 text-[#1D3557] transition-all hover:brightness-105 active:scale-95"
                                style={{ clipPath: cat.slant }}
                            >
                                <cat.icon className="h-7 w-7 stroke-[2.5]" />
                                <span className="font-condensed text-xl font-black tracking-widest whitespace-nowrap">
                                    {cat.name}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Back to Top */}
            <div className="absolute bottom-10 left-10">
                <button
                    onClick={scrollToTop}
                    className="flex items-center gap-4 border-none bg-[#F1F1EF] px-6 py-5 text-[11px] font-black tracking-[0.25em] text-[#1D3557] uppercase shadow-md transition-all hover:bg-white active:scale-95"
                >
                    <ArrowUp className="h-5 w-5 stroke-4 text-[#DFA62D]" />
                    Back to Top
                </button>
            </div>
        </section>
    )
}
