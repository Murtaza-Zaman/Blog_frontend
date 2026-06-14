import Image from "next/image";

export default function Testimonial({
  className = "",
  image = null,
  imageAlt = "Testimonial avatar",
  name = "",
  city = "",
  country = "",
  rating = 5,
  maxRating = 5,
  description = "",
  icon = null,
}) {
  return (
    <div
      className={`bg-[#191919] border border-[#262626] rounded-lg p-5 gap-4 ${className}`}
    >
      {/* Avatar + Name + Location row */}
      <div className="flex items-center gap-3">
        {/* Circular avatar */}
        {image && (
          <div className="relative w-11 h-11 rounded-full overflow-hidden flex-shrink-0 border border-[#333333]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Name + Location */}
        <div>
          {name && (
            <p className="text-white font-semibold text-sm leading-snug">
              {name}
            </p>
          )}
          {(city || country) && (
            <p className="text-[#666666] text-xs">
              {[city, country].filter(Boolean).join(", ")}
            </p>
          )}
        </div>

        {/* Optional icon (top-right) */}
        {icon && <div className="ml-auto">{icon}</div>}
      </div>

      {/* Star Rating */}
      {rating > 0 && (
        <div className="flex items-center gap-0.5">
          {Array.from({ length: maxRating }).map((_, i) => (
            <svg
              key={i}
              className={`w-4 h-4 ${
                i < rating ? "text-[#ffd119]" : "text-[#444444]"
              }`}
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118L10 14.347l-3.95 2.868c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
            </svg>
          ))}
        </div>
      )}

      {/* Description */}
      {description && (
        <p className="text-[#888888] text-sm leading-relaxed text-center">{description}</p>
      )}
    </div>
  );
}