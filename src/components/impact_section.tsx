import { ArrowRight } from "lucide-react"

export function ImpactSection() {
    const metrics = [
        {
            value: "+70%",
            text: "of financial assistance recipients are prevented from experiencing homelessness",
        },
        {
            value: "71%",
            text: "of financial assistance clients are prevented from experiencing food insecurity",
        },
        {
            value: "+180",
            text: "languages supported by our call center",
        },
        {
            value: "13%",
            text: "improvement in anxiety and depression symptoms among clients",
        },
        {
            value: "238K",
            text: "days of rent provided to food service workers in crisis",
        },
        {
            value: "865",
            text: "resources available via Stability Network",
        },
    ]

    return (
        <div className="relative overflow-hidden pt-20">
            {/* Halftone Dot Pattern (Separation Area) */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-[radial-gradient(#bcd6d9_1.5px,transparent_1.5px)] bg-size-[15px_15px] opacity-60" />

            {/* Slanted Section Transition */}
            <div
                className="absolute top-0 left-0 right-0 h-40 bg-[#CAE6EA] z-1"
                style={{
                    clipPath:
                        "polygon(0 35%, 25% 30%, 65% 10%, 100% 0, 100% 100%, 0 100%)",
                }}
            />

            <section className="relative z-10 bg-[#CAE6EA] pb-32 font-sans text-[#1D3557]">
                {/* Athletic Font Import */}
                <style>{`
                    @import url('https://fonts.googleapis.com/css2?family=Graduate&family=Barlow+Condensed:wght@700;800;900&display=swap');
                    
                    .font-varsity {
                        font-family: 'Graduate', serif;
                    }
                    .font-impact {
                        font-family: 'Barlow Condensed', sans-serif;
                    }
                `}</style>

                <div className="container mx-auto px-4 flex flex-col items-center text-center">
                    {/* Header */}
                    <div className="mb-20 flex flex-col items-center">
                        <h2 className="font-impact text-4xl font-black tracking-tight text-[#1D3557] relative inline-block uppercase md:text-5xl lg:text-6xl text-center">
                            Why Giving Kitchen
                            <div className="absolute -bottom-3 left-0 right-0 h-1.5 bg-white/40" />
                        </h2>
                        <p className="font-impact text-center mx-auto mt-10 max-w-3xl text-sm font-semibold leading-relaxed tracking-wider opacity-90 uppercase md:text-base">
                            Every day, food service workers face unexpected
                            crises. For over a decade, Giving Kitchen has
                            provided emergency assistance to food service
                            workers through financial support and a network of
                            community resources.
                        </p>
                    </div>

                    {/* Metrics Grid */}
                    <div className="grid w-full max-w-5xl grid-cols-1 gap-x-16 gap-y-24 md:grid-cols-2 justify-items-center">
                        {metrics.map((metric, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <span className="font-varsity text-[#EB5E42] text-6xl md:text-7xl lg:text-8xl mb-3">
                                    {metric.value}
                                </span>
                                <p className="font-impact text-[#1D3557] font-black text-xs md:text-sm leading-tight tracking-tight uppercase max-w-[240px] text-center mx-auto">
                                    {metric.text}
                                </p>
                                {/* Decorative Dotted Line for Grid Separation (Desktop Only) */}
                                {i < 4 && (
                                    <div className="hidden md:block absolute w-full h-px border-b border-dotted border-[#1D3557]/20 mt-32 transform translate-y-10" />
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Footer Actions */}
                    <div className="mt-24 flex flex-wrap items-center justify-center gap-6">
                        <button className="bg-[#EB5E42] text-white font-impact font-black text-xs tracking-widest px-10 py-4 uppercase shadow-md hover:brightness-110 active:scale-95 transition-all">
                            Why Giving Kitchen
                        </button>
                        <button className="flex items-center gap-2 group font-impact font-black text-xs tracking-widest text-[#1D3557] uppercase hover:opacity-80 transition-all">
                            Our Impact
                            <ArrowRight className="h-4 w-4 text-[#DFA62D] group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    )
}
