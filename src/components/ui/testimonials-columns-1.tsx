import React from "react"
import { motion } from "motion/react"

export type Testimonial = {
  text: string
  image: string
  name: string
  role: string
}

interface Props {
  className?: string
  testimonials: Testimonial[]
  duration?: number
}

export const TestimonialsColumn: React.FC<Props> = ({ className, testimonials, duration = 10 }) => (
  <div className={className}>
    <motion.div
      animate={{ translateY: "-50%" }}
      transition={{ duration, repeat: Infinity, ease: "linear", repeatType: "loop" }}
      className="flex flex-col gap-6 pb-6"
    >
      {[...new Array(2)].map((_, dupIdx) => (
        <React.Fragment key={dupIdx}>
          {testimonials.map(({ text, image, name, role }, i) => (
            <div
              key={i}
              className="p-8 rounded-3xl border border-white/15 bg-[rgba(0,20,80,0.45)] shadow-lg shadow-black/30 max-w-xs w-full text-white"
            >
              <div className="text-sm leading-relaxed text-white/90 font-rubik">{text}</div>
              <div className="flex items-center gap-3 mt-5">
                <img
                  width={40}
                  height={40}
                  src={image}
                  alt={name}
                  loading="lazy"
                  decoding="async"
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <div className="font-medium tracking-tight leading-5 font-ntf uppercase text-[14px]">{name}</div>
                  <div className="leading-5 opacity-60 tracking-tight text-xs">{role}</div>
                </div>
              </div>
            </div>
          ))}
        </React.Fragment>
      ))}
    </motion.div>
  </div>
)
