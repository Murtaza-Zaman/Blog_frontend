import Button from "./buttons";

export default function FeatureCard({ icon, title, button, subtitle, detail, className }) {
  return (
    <div className={`border border-[#262626] p-4 sm:p-6 px-6 sm:px-10 lg:px-20 flex flex-col gap-3 group hover:border-[#ffd119]/30 transition-colors duration-300 ${className}`}>

      <div className="flex items-start justify-between">
        <div className="text-2xl">{icon}</div>

        <Button className="w-9 h-9 rounded-full bg-[#ffd119] flex items-center justify-center text-black text-sm font-bold hover:scale-110 transition-transform">
          {button}
        </Button>
      </div>

      <div>
        <h3 className="text-white font-bold text-base">{title}</h3>
        <p className="text-[#666666] text-sm">{subtitle}</p>
      </div>

      <p className="text-[#444444] text-sm mt-auto">{detail}</p>
    </div>
  );
}