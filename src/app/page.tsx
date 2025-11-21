import {Banner} from '@components/Banner'
import {RSVPMobile, RSVPDesktop} from '@components/RSVP'
import {Location} from '@components/Location'
import {Footer} from '@components/Footer'

export default function Home() {
  return (
    <main>
      <Banner />

      <div className="lg:hidden">
        <RSVPMobile />
      </div>

      <div className="hidden lg:block">
        <RSVPDesktop />
      </div>

      <Location />
      <Footer />
    </main>
  )
}
