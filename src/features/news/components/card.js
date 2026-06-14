"use client"
import { Button } from "@/app/shared/components";
export default function Card({
  image,
  imageAlt = "Article image",
  title,
  category,
  likes,
  comments,
  likeIcon,
  commentIcon,
  onReadMore,
  buttonLabel = "Read More",
  buttonIcon,
}) {
  return (
    <article className="flex flex-col bg-[#1a1a1a] rounded-xl overflow-hidden w-full">

      <div className="w-full h-[200px] overflow-hidden relative">
        {image}
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col gap-2 p-4">

        {/* Title */}
        <h2 className="text-white font-bold text-base leading-snug m-0">
          {title}
        </h2>

        {/* Category */}
        <p className="text-[#a0a0a0] text-sm m-0">{category}</p>

        {/* Footer: Stats + Button */}
        <div className="flex items-center justify-between gap-3 mt-1">

          {/* Stats */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-[#7a7a7a] text-sm hover:text-[#c0c0c0] transition-colors duration-200 cursor-default select-none">
              {likeIcon && <span className="w-4 h-4 flex items-center justify-center">{likeIcon}</span>}
              {likes}
            </span>
            <span className="flex items-center gap-1.5 text-[#7a7a7a] text-sm hover:text-[#c0c0c0] transition-colors duration-200 cursor-default select-none">
              {commentIcon && <span className="w-4 h-4 flex items-center justify-center">{commentIcon}</span>}
              {comments}
            </span>
          </div>

          {/* CTA Button */}
           <Button
            onClick={onReadMore}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#e0e0e0] bg-transparent border border-[#262626] rounded-md cursor-pointer whitespace-nowrap hover:bg-[#2a2a2a] hover:border-[#555] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#888] focus-visible:outline-offset-2 transition-all duration-200"
          >
            {buttonLabel}
            {buttonIcon && <span className="w-4 h-4 flex items-center justify-center text-yellow-400">{buttonIcon}</span>}
          </Button>

        </div>
      </div>
    </article>
  );
}