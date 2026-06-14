export default function GeneralCard({
  className = "",
  icon = null,
  title = "",
  subtitle = "",
  button = null,
  children = null,
}) {
  return (
    <div
      className={`flex flex-col gap-1 p-6 ${className}`}
    >
      {/* Icon */}
      {icon && <div className="text-[#ffd119] text-2xl">{icon}</div>}

      {/* Title */}
      {title && (
        <h2 className="text-xl sm:text-2xl font-semibold text-white">
          {title}
        </h2>
      )}

      {/* Subtitle */}
      {subtitle && (
        <p className="text-sm text-[#888] leading-relaxed">
          {subtitle}
        </p>
      )}

      {/* Extra custom content (VERY IMPORTANT for flexibility) */}
      {children}

      {/* Button */}
      {button && <div className="mt-auto">{button}</div>}
    </div>
  );
}