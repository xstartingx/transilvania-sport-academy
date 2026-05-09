import { FC } from "react";
import { assets } from "../../assets";

interface iCardItem {
  title: string;
  description: string;
  tag: string;
  src: string;
  link: string;
  color: string;
  textColor: string;
}

interface iCardProps extends Omit<iCardItem, "src" | "link" | "tag"> {
  i: number;
  src: string;
}

const Card: FC<iCardProps> = ({ title, description, color, textColor, src }) => {
  return (
    <div className="h-screen flex items-center justify-center sticky top-0 px-4">
      <div
        className="relative flex flex-col h-[440px] w-[90vw] py-12 px-10 md:px-16
        rotate-0 md:h-[560px] md:w-[900px] items-center justify-center mx-auto
        shadow-md"
        style={{ backgroundColor: color }}
      >
        <span className="font-bold relative text-5xl md:text-7xl mt-5">
          <span
            className="relative z-10 font-ntf font-black tracking-tight"
            style={{ color: textColor }}
          >
            {title}
          </span>
        </span>
        <div
          className="font-rubik text-lg md:text-2xl font-medium text-center mb-0 z-50 mt-3 lowercase tracking-wide"
          style={{ lineHeight: 1.4, color: textColor }}
        >
          {description}
        </div>
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src={src}
            alt=""
            aria-hidden="true"
            className="card-bg-img"
            loading="lazy"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
            }}
          />
        </div>
      </div>
    </div>
  );
};

interface iCardSlideProps {
  items: iCardItem[];
}

const CardsParallax: FC<iCardSlideProps> = ({ items }) => {
  return (
    <div style={{ position: 'relative', zIndex: 2 }}>
    <div className="min-h-screen red-section">
      <div className="container our-teams-header" style={{ paddingTop: '60px', paddingBottom: '0' }}>
        <h2
          className="font-ntf text-white"
          style={{
            fontSize: 'clamp(3rem, 12vw, 8rem)',
            lineHeight: 0.88,
            letterSpacing: '-0.01em',
            margin: 0,
          }}
        >
          Our Teams
        </h2>
      </div>
      {items.map((project, i) => (
        <Card key={`p_${i}`} {...project} i={i} />
      ))}
    </div>
    </div>
  );
};

export { CardsParallax, type iCardItem };
