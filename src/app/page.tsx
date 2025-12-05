import {Banner} from '@components/Banner'
import {RSVPMobile, RSVPDesktop} from '@components/RSVP'
import {Location} from '@components/Location'
import {Footer} from '@components/Footer'
import {AboutUs} from '@components/AboutUs'

export default function Home() {
  return (
    <main className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
      <section id="home" className="h-screen snap-start">
        <Banner />
      </section>

      <section id="about-us" className="h-screen snap-start">
        <AboutUs />
      </section>

      <section id="location" className="h-screen snap-start">
        <Location />
      </section>

      <section id="rsvp" className="h-screen snap-start">
        <div className="lg:hidden">
          <RSVPMobile />
        </div>

        <div className="hidden lg:block">
          <RSVPDesktop />
        </div>
      </section>

      <section id="footer" className="h-screen snap-start">
        <Footer />
      </section>
    </main>
  )
}
