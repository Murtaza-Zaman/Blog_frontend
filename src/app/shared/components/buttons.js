"use client";

/**
 * Reusable Button Component
 * ─────────────────────────────────────────────
 * All styling is controlled via `className`.
 * Use the optional `variant` prop for quick presets,
 * or pass `className` directly to fully override.
 *
 * Props:
 *  - children      → button label / content
 *  - onClick       → click handler
 *  - className     → fully controls ALL styles (merges with variant base)
 *  - variant       → "primary" | "secondary" | "outline" | "ghost" | "danger"
 *  - type          → "button" | "submit" | "reset" (default: "button")
 *  - disabled      → boolean
 *  - ...rest       → any native <button> attribute (e.g. aria-label, id, etc.)
 *
 * Usage examples:
 *  <Button className="bg-[#ffd119] text-black px-6 py-3 rounded-lg font-semibold">
 *    Get Started
 *  </Button>
 *
 *  <Button variant="outline" className="w-full mt-4">
 *    View All
 *  </Button>
 *
 *  <Button variant="ghost" onClick={handleClick}>
 *    Cancel
 *  </Button>
 */

const VARIANTS = {
  primary:
    "bg-[#ffd119] text-black font-semibold hover:bg-[#ffe066] active:bg-[#f5c800] transition-colors",
  secondary:
    "bg-[#262626] text-white font-medium hover:bg-[#333333] active:bg-[#1a1a1a] transition-colors",
  outline:
    "border border-[#333333] text-white font-medium hover:border-[#ffd119]/50 hover:bg-[#ffd119]/5 transition-all",
  ghost:
    "text-[#888888] hover:text-white hover:bg-[#262626] transition-all",
  danger:
    "bg-red-600 text-white font-semibold hover:bg-red-500 active:bg-red-700 transition-colors",
};

export default function Button({
  children,
  onClick,
  className = "",
  variant = null,
  type = "button",
  disabled = false,
  ...rest
}) {
  const variantClasses = variant ? VARIANTS[variant] ?? "" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center cursor-pointer border border-[#191919] hover:border-[#ffd119]/40 hover:bg-[#ffd119]/5 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}