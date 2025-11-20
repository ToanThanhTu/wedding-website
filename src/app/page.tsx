import {Banner} from '@components/Banner'
import {RSVP} from '@components/RSVP'
import {Location} from '@components/Location'
import {Footer} from '@components/Footer'

export default function Home() {
  return (
    <main>
      <Banner />
      <RSVP />
      <Location />
      <Footer />
    </main>
  )
}
