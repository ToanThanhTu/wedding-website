import aboutUsData from '../../data/about-us'
import PersonCard from './PersonCard'

export default function AboutUs() {
  return (
    <section>
      <PersonCard {...aboutUsData.groom} />
      <PersonCard {...aboutUsData.bride} />
    </section>
  )
}
