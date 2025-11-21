import Gallery from '@components/Gallery'
import alexBrush from '@fonts/alexBrush'

export default function GalleryPage() {
  return (
    <section className="flex flex-col gap-20">
      <h1>
        <span className={`${alexBrush.className}`}>Our</span>
        <span className="uppercase">Photos</span>
      </h1>

      <Gallery />
    </section>
  )
}
