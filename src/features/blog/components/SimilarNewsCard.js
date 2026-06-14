import { Button } from "@/app/shared/components";
import Image from "next/image";

// ── Single Card ────────────────────────────────────────────────────────────

function SimilarNewsCard({
  image,
  imageAlt = "News image",
  title,
  category,
  stats = [],
  buttonLabel = "Read More",
  buttonIcon,
  href = "#",
  className = "",
}) {
  return (
    <article
      className={`bg-[#1a1a1a] border border-[#2a2a2a] rounded-[10px] overflow-hidden flex flex-col ${className}`}
    >
      {/* Image */}
      <div className="relative w-full h-[130px]">
        <Image src={image} alt={imageAlt} fill className="object-cover" />
      </div>

      {/* Body */}
      <div className="p-[14px] flex flex-col gap-[6px] flex-1">
        <p className="text-[0.9rem] font-semibold text-white leading-[1.35]">
          {title}
        </p>

        <p className="text-[0.75rem] text-[#888]">{category}</p>

        <div className="flex items-center justify-between mt-auto pt-[10px]">

          {/* Stats */}
          <div className="flex items-center gap-[10px]">
            {stats.map((stat, index) => (
              <span
                key={index}
                className="flex items-center gap-1 text-[0.75rem] text-[#888]"
              >
                <span className="text-[12px]">{stat.icon}</span>
                {stat.value}
              </span>
            ))}
          </div>

          {/* Read More */}
          <Button
            className=" text-white px-2 py-1 rounded-md border border-[#262626] text-sm"
          > {buttonLabel}
            {buttonIcon && (
              <span className="text-[#c9a227] text-xl">{buttonIcon}</span>
            )}</Button>

        </div>
      </div>
    </article>
  );
}

export default SimilarNewsCard;

