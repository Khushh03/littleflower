import { createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/")({ component: RouteComponent })

import { HeroSection } from "../components/hero_section"
import { ServicesSection } from "../components/services_section"
import { ImpactSection } from "../components/impact_section"
import NewCase from "../components/new_case"

function RouteComponent() {
    return (
        <main>
            <HeroSection />
            <ServicesSection />
            <NewCase />
            <ImpactSection />
            {/* Added extra height to ensure scroll behavior remains testable */}
            <div className="h-screen bg-white" />
        </main>
    )
}
