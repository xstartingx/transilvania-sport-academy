import { assets } from '../assets'
import { TestimonialsColumn } from './ui/testimonials-columns-1'

const TESTIMONIALS = [
  {
    text: "My son joined the U9 squad last year — the coaches treat every kid like a future pro. He looks forward to every training.",
    image: "https://randomuser.me/api/portraits/women/12.jpg",
    name: "Andreea P.",
    role: "Parent of U9 Player",
  },
  {
    text: "The training intensity and the focus on technique are next level. I've improved more here in six months than in two years at my old club.",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    name: "Matei R.",
    role: "U16 Player",
  },
  {
    text: "What surprised us most is the off-pitch culture — respect, discipline, school comes first. Exactly what we hoped to find.",
    image: "https://randomuser.me/api/portraits/women/34.jpg",
    name: "Diana M.",
    role: "Parent of U14 Player",
  },
  {
    text: "We travel 40 minutes each way for training and it's worth every minute. The academy structure is unlike anything else in the region.",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    name: "Bogdan T.",
    role: "Parent of U17 Player",
  },
  {
    text: "Playing for TSA opened doors I didn't know existed. Tournaments abroad, exposure, real coaching — all of it.",
    image: "https://randomuser.me/api/portraits/men/58.jpg",
    name: "Alex D.",
    role: "U19 Player",
  },
  {
    text: "The coaches actually know my kid — his strengths, what he needs to work on. It feels like a family, not a factory.",
    image: "https://randomuser.me/api/portraits/women/67.jpg",
    name: "Ioana V.",
    role: "Parent of U11 Player",
  },
  {
    text: "From the first training I knew this was different. Zeno and the staff push us hard but care even harder.",
    image: "https://randomuser.me/api/portraits/men/71.jpg",
    name: "Stefan L.",
    role: "U15 Player",
  },
  {
    text: "Two years in and my daughter's confidence on and off the pitch has transformed. The environment here is genuinely special.",
    image: "https://randomuser.me/api/portraits/women/82.jpg",
    name: "Cristina B.",
    role: "Parent of U13 Player",
  },
  {
    text: "Quality coaching, modern facilities, and a clear path of development from U9 all the way to seniors. TSA is the real deal.",
    image: "https://randomuser.me/api/portraits/men/93.jpg",
    name: "Radu N.",
    role: "Seniors Squad",
  },
]

const firstColumn  = TESTIMONIALS.slice(0, 3)
const secondColumn = TESTIMONIALS.slice(3, 6)
const thirdColumn  = TESTIMONIALS.slice(6, 9)

export default function Travel() {
  return (
    <section
      className="section blue-section pb-20 md:pb-36"
      style={{ paddingTop: 0, overflow: 'hidden', position: 'relative' }}
    >
      {/* Red→Blue transition shape at top */}
      <img
        src={assets.sectionRedBottom}
        alt=""
        aria-hidden="true"
        loading="lazy"
        style={{ display: 'block', width: '100%', marginTop: '-2px' }}
      />

      {/* Travel background image */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <img
          src={assets.travelBg}
          alt=""
          aria-hidden="true"
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.2,
          }}
        />
      </div>

      <div className="container pt-14 md:pt-28" style={{ position: 'relative', zIndex: 1 }}>

        {/* Section heading */}
        <h2
          className="font-ntf text-white"
          style={{
            fontSize: 'clamp(3rem, 12vw, 8rem)',
            lineHeight: 0.88,
            letterSpacing: '-0.01em',
            textTransform: 'lowercase',
            margin: '0 0 24px',
          }}
        >
          Testimonials
        </h2>

        {/* Animated testimonial columns */}
        <div className="flex justify-center gap-6 mt-4 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)] max-h-[640px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={18} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={22} />
          <TestimonialsColumn testimonials={thirdColumn}  className="hidden lg:block" duration={20} />
        </div>
      </div>
    </section>
  )
}
