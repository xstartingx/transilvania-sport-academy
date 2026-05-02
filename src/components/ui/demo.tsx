export default function ParallaxSection() {
  return (
    <div style={{ position: "relative", zIndex: 2 }}>
    <div
      className="mx-2 mt-8 md:mt-10 mb-16 md:mb-40"
      style={{
        position: "relative",
        overflow: "hidden",
        borderRadius: "2rem",
        height: "65vh",
      }}
    >
      <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 md:p-20 text-white">
        <p className="w-[85vw] md:w-[50vw] self-end text-xs md:text-[2vw] uppercase">
          Forged through dedication, driven by passion — excellence on every field.
        </p>
        <p className="text-[8vw] md:text-[5vw] uppercase">
          Transilvania Sport Academy
        </p>
      </div>
    </div>
    </div>
  );
}
