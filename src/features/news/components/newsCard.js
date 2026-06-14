"use client";
import { Button } from "@/app/shared/components";
export default function NewsCard({
  image,
  imageAlt = "Article image",
  title,
  description,
  category,
  publicationDate,
  author,
  likes,
  comments,
  likeIcon,
  commentIcon,
  onReadMore,
  buttonLabel = "Read More",
}) {
  return (
    <article className="flex flex-col sm:flex-row items-center gap-6 bg-[#141414] py-10 px-15 w-full border-y border-[#262626]">
      
      {/* ── Image ── */}
      <div className="flex-shrink-0 w-full sm:w-[380px] sm:h-[240px] rounded-lg overflow-hidden relative">
        {image}
      </div>

      {/* ── Content ── */}
      <div className="flex flex-col gap-6 flex-1 min-w-0 w-full">

        {/* Title */}
        <h2 className="text-white font-bold text-lg leading-snug m-0">
          {title}
        </h2>

        {/* Description */}
        <p className="text-[#a0a0a0] text-sm leading-relaxed m-0">
          {description}
        </p>

        {/* Meta: Category / Date / Author */}
        <div className="flex flex-wrap gap-6">
          <div className="flex flex-col gap-0.5">
            <span className="text-[#6b6b6b] text-xs">Category</span>
            <span className="text-[#e0e0e0] text-sm font-semibold">{category}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[#6b6b6b] text-xs">Publication Date</span>
            <span className="text-[#e0e0e0] text-sm font-semibold">{publicationDate}</span>
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[#6b6b6b] text-xs">Author</span>
            <span className="text-[#e0e0e0] text-sm font-semibold">{author}</span>
          </div>
        </div>

        {/* Footer: Stats + Button */}
        <div className="flex items-center justify-between flex-wrap gap-3 mt-1">

          {/* Stats */}
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[#7a7a7a] text-sm hover:text-[#c0c0c0] transition-colors duration-200 cursor-default select-none bg-[#191919]">
              {likeIcon && <span className="w-4 h-4 flex items-center justify-center">{likeIcon}</span>}
              {likes}
            </span>
            <span className="flex items-center gap-1.5 text-[#7a7a7a] text-sm hover:text-[#c0c0c0] transition-colors duration-200 cursor-default select-none bg-[#191919]">
              {commentIcon && <span className="w-4 h-4 flex items-center justify-center">{commentIcon}</span>}
              {comments}
            </span>
          </div>

          {/* CTA Button */}
          <Button
          onClick={onReadMore}
          className="bg-[#141414] text-[#6b6b6b] px-5 py-2  rounded-md border border-[#262626]"
          >
            {buttonLabel}
          </Button>
        </div>

      </div>
    </article>
  );
}