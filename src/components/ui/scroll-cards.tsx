import { useRef, type FC } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "motion/react"

interface iCardItem {
  title: string;
  description: string;
  tag: string;
  src: string;
  link: string;
  color: string;
  textColor: string;
}

interface iCardProps {
  title: string;
  description: string;
  src: string;
  i: number;
  total: number;
  isLast: boolean;
  scrollYProgress: MotionValue<number>;
}

const Card: FC<iCardProps> = ({ title, description, src, i, total, isLast, scrollYProgress }) => {
  const start = i / total
  const mid = start + 0.5 / total
  const scale = useTransform(scrollYProgress, [start, mid], [1, 0.85])

  return (
    <div
      className="sticky"
      style={{
        top: 0,
        height: '100svh',
        overflow: 'hidden',
        padding: '88px 10px 10px',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
      }}
    >
      <motion.div
        style={{
          scale: isLast ? 1 : scale,
          width: '100%',
          aspectRatio: '3 / 2',
          maxHeight: 'calc(100svh - 98px)',
          position: 'relative',
          overflow: 'hidden',
          borderRadius: 12,
        }}
      >
        <img
          src={src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          width={1600}
          height={900}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to top, rgba(10,12,30,0.88) 0%, rgba(10,12,30,0.35) 55%, transparent 100%)',
        }} />
        <div style={{ position: 'absolute', bottom: 40, left: 40, right: 40, zIndex: 10 }}>
          <h3
            className="font-ntf text-white"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', lineHeight: 0.9, margin: '0 0 10px', letterSpacing: '-0.01em' }}
          >
            {title}
          </h3>
          <p
            className="font-rubik"
            style={{ fontSize: 15, color: 'rgba(255,255,255,0.7)', margin: 0 }}
          >
            {description}
          </p>
        </div>
      </motion.div>
    </div>
  )
}

interface iCardSlideProps {
  items: iCardItem[];
}

const CardsParallax: FC<iCardSlideProps> = ({ items }) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: containerRef })

  return (
    <div style={{ position: 'relative', zIndex: 2, background: '#0d1117' }}>
      <div ref={containerRef} style={{ background: '#0d1117' }}>
        <div className="container our-teams-header" style={{ paddingTop: '40px', paddingBottom: '0' }}>
          <h2
            className="font-ntf text-white"
            style={{ fontSize: 'clamp(3rem, 12vw, 8rem)', lineHeight: 0.88, letterSpacing: '-0.01em', margin: 0 }}
          >
            Our Teams
          </h2>
        </div>
        {items.map((project, i) => (
          <Card
            key={`p_${i}`}
            title={project.title}
            description={project.description}
            src={project.src}
            i={i}
            total={items.length}
            isLast={i === items.length - 1}
            scrollYProgress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  )
}

export { CardsParallax, type iCardItem }
