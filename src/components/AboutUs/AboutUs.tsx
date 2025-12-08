import aboutUsData from '../../data/about-us'
import PersonCard from './PersonCard'
import AboutUsDesktop from './AboutUsDesktop'

export default function AboutUs() {
  return (
    <section>
      {/* Mobile: Separate cards for groom and bride */}
      <div className="lg:hidden">
        <PersonCard {...aboutUsData.groom} />
        <PersonCard {...aboutUsData.bride} />
      </div>

      {/* Desktop: Combined view with together background */}
      <div className="hidden lg:block">
        <AboutUsDesktop />
      </div>
    </section>
  )
}
