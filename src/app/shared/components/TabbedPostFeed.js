"use client";

import { useState } from "react";
import Image from "next/image";
import Button from "./buttons";

// ─────────────────────────────────────────────────────────────
// Icon definitions — add new stat icons here as needed
// ─────────────────────────────────────────────────────────────
const STAT_ICONS = {
  likes: (
    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
      <path
        fillRule="evenodd"
        d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z"
        clipRule="evenodd"
      />
    </svg>
  ),
  comments: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
      />
    </svg>
  ),
  shares: (
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
      />
    </svg>
  ),
};

// ─────────────────────────────────────────────────────────────
// Sub-component: Single tab button
// ─────────────────────────────────────────────────────────────
function TabButton({ label, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`px-8 py-2.5 text-sm font-medium border transition-colors duration-200 whitespace-nowrap cursor-pointer rounded-md ${
        isActive
          ? "bg-[#191919] text-white border-[#444]"
          : "bg-transparent text-[#888888] border-[#262626] hover:border-[#555] hover:text-white"
      }`}
    >
      {label}
    </button>
  );
}

// ─────────────────────────────────────────────────────────────
// Sub-component: A single stat pill (icon + count)
// stat shape: { type: "likes" | "comments" | "shares", count: string | number }
// ─────────────────────────────────────────────────────────────
function StatItem({ type, count }) {
  const icon = STAT_ICONS[type] ?? null;
  return (
    <span className="flex items-center gap-1.5 text-[#666666] text-xs">
      {icon && <span className="flex items-center">{icon}</span>}
      <span>{count}</span>
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// Sub-component: Single post row
// ─────────────────────────────────────────────────────────────
function PostRow({ post }) {
  return (
    <div className="flex flex-col sm:flex-row gap-6 py-8 px-8 border-b border-[#262626] last:border-b-0">

      {/* ── Left: Author info ── */}
      <div className="flex sm:flex-col items-center sm:items-center gap-3 sm:w-44 flex-shrink-0 sm:border-r border-[#262626] sm:pr-6">
        {post.author?.avatar && (
          <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0 border border-[#333]">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="text-center">
          <p className="text-white text-sm font-semibold">{post.author?.name}</p>
          <p className="text-[#666666] text-xs mt-0.5">{post.category}</p>
        </div>
      </div>

      {/* ── Right: Post content ── */}
      <div className="flex flex-1 items-center gap-4">

        {/* Date + Title + Excerpt + Stats */}
        <div className="flex-1 flex flex-col gap-2">
          <p className="text-[#666666] text-xs">{post.date}</p>
          <h3 className="text-white font-bold text-lg leading-snug">{post.title}</h3>
          <p className="text-[#666666] text-sm leading-relaxed line-clamp-2">
            {post.description}
          </p>

          {/* Dynamic stats row */}
          {post.stats?.length > 0 && (
            <div className="flex items-center gap-5 mt-2">
              {post.stats.map((stat) => (
                <StatItem key={stat.type} type={stat.type} count={stat.count} />
              ))}
            </div>
          )}
        </div>

        {/* Read More button */}
        <div className="flex-shrink-0 self-center hidden sm:block">
          <Button
            onClick={post.onReadMore}
            className="border border-[#333333] text-white text-xs px-4 py-2 hover:border-[#ffd119]/40 hover:bg-[#ffd119]/5 transition-all whitespace-nowrap"
          >
            Read More <span className="text-[#ffd119] ml-1">↗</span>
          </Button>
        </div>

      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// Main exported component: TabbedPostFeed
//
// Props:
//  - tabs         {string[]}   Tab labels. First = "All".
//  - posts        {Post[]}     Full post array.
//  - postsPerPage {number}     Max posts shown per tab (default: 4).
//  - className    {string}     Extra classes on the outer wrapper.
// ─────────────────────────────────────────────────────────────
export default function TabbedPostFeed({
  tabs = ["All"],
  posts = [],
  postsPerPage = 4,
  className = "",
}) {
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const isAllTab = activeTab === tabs[0];
  const filteredPosts = isAllTab
    ? posts
    : posts.filter((post) => post.category === activeTab);

  const visiblePosts = filteredPosts.slice(0, postsPerPage);

  return (
    <div className={`bg-[#141414] border border-[#262626] ${className}`}>

      {/* ── Tab row — centered, full border below ── */}
      <div className="flex flex-wrap justify-center gap-3 px-6 py-6 border-b border-[#262626]">
        {tabs.map((tab) => (
          <TabButton
            key={tab}
            label={tab}
            isActive={activeTab === tab}
            onClick={() => setActiveTab(tab)}
          />
        ))}
      </div>

      {/* ── Post list ── */}
      <div>
        {visiblePosts.length > 0 ? (
          visiblePosts.map((post) => <PostRow key={post.id} post={post} />)
        ) : (
          <p className="text-[#666666] text-sm text-center py-16">
            No posts found in this category.
          </p>
        )}
      </div>

    </div>
  );
}
