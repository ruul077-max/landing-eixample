import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Metrics } from "@/components/metrics"
import { Advantages } from "@/components/advantages"
import { ProcessSteps } from "@/components/process-steps"
import { ValuationForm } from "@/components/valuation-form"
import { SiteFooter } from "@/components/site-footer"
import { FAQ } from "@/components/faq"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Metrics />
        <Advantages />
        <ProcessSteps />
        <FAQ />
        <ValuationForm />
      </main>
      <SiteFooter />
    </div>
  )
}
