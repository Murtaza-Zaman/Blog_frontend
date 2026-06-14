import Image from "next/image";
import Button from "./buttons";

export default function CtaSection({
  logo,
  logoAlt = "logo",
  badge = "",
  heading = "",
  description = "",
  cards = [],
  arrowIcon,
  className = "",
}) {
  return (
    <section
      className={`bg-[#191919] border-t border-b border-[#262626] ${className}`}
    >
      {/* ── Hero row ── */}
      <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-16 px-10 lg:px-20 py-16">

        {/* Logo */}
        {logo && (
          <div className="flex-shrink-0">
            <Image
              src={logo}
              alt={logoAlt}
              className="w-28 h-28 lg:w-36 lg:h-36 object-contain"
            />
          </div>
        )}

        {/* Badge + Heading + Description */}
        <div className="flex flex-col gap-5">
          {badge && (
            <span className="self-start bg-[#262626] text-white text-xs px-4 py-1.5 rounded-full tracking-wide">
              {badge}
            </span>
          )}
          {heading && (
            <h2 className="text-3xl lg:text-4xl font-bold text-white leading-tight">
              {heading}
            </h2>
          )}
          {description && (
            <p className="text-[#666666] text-sm leading-relaxed max-w-3xl">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* ── Feature cards row ── */}
      {cards.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#262626]">
          {cards.map(({ id, title, description: cardDesc, onArrowClick }, index) => (
            <div
              key={id}
              className={`flex flex-col gap-5 p-8 lg:p-10 transition-colors duration-300 hover:bg-[#141414] ${
                index < cards.length - 1
                  ? "border-b md:border-b-0 md:border-r border-[#262626]"
                  : ""
              }`}
            >
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-white font-bold text-base">{title}</h3>
                {arrowIcon && (
                  <Button
                    onClick={onArrowClick}
                    className="w-10 h-10 rounded-full bg-[#ffd119] flex-shrink-0 flex items-center justify-center text-black hover:scale-110 transition-transform"
                  >
                    <Image src={arrowIcon} alt="arrow" className="w-5 h-5" />
                  </Button>
                )}
              </div>
              <p className="text-[#666666] text-sm leading-relaxed">{cardDesc}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
