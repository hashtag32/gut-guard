import { Header } from '@/components/header'
import { CartDrawer } from '@/components/cart-drawer'
import { HeroSection } from '@/components/sections/hero'
import { ProblemSection } from '@/components/sections/problem'
import { SolutionSection } from '@/components/sections/solution'
import { ProductShowcase } from '@/components/sections/product-showcase'
import { SocialProof } from '@/components/sections/social-proof'
import { FAQSection } from '@/components/sections/faq'
import { PricingSection } from '@/components/sections/pricing'
import { Footer } from '@/components/sections/footer'

export default function Home() {
  return (
    <>
      <Header />
      <CartDrawer />
      <main className="overflow-hidden">
        <HeroSection />
        <ProblemSection />
        <ProductShowcase />
        <SolutionSection />
        <SocialProof />
        <PricingSection />
        <FAQSection />
      </main>
      <Footer />
    </>
  )
}
