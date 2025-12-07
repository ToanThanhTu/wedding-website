import {Banner} from '@components/Banner'
import {RSVPMobile, RSVPDesktop, RSVPBackground} from '@components/RSVP'
import {Location} from '@components/Location'
import {Footer} from '@components/Footer'
import {AboutUs} from '@components/AboutUs'
import {GalleryTeaser} from '@components/GalleryTeaser'

export default function Home() {
  return (
    <main className="h-screen snap-y snap-mandatory overflow-y-scroll scroll-smooth">
      <section id="home" className="min-h-screen snap-start">
        <Banner />
      </section>

      <section id="about-us">
        <AboutUs />
      </section>

      <section id="location" className="min-h-screen snap-start">
        <Location />
      </section>

      <RSVPBackground>
        <section id="rsvp" className="min-h-screen snap-start">
          <div className="lg:hidden">
            <RSVPMobile />
          </div>

          <div className="hidden lg:block">
            <RSVPDesktop />
          </div>
        </section>

        <GalleryTeaser />
      </RSVPBackground>

      <section id="footer" className="min-h-screen snap-start">
        <Footer />
      </section>
    </main>
  )
}
