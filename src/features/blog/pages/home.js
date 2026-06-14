"use client";

import { useState } from "react";
import Image from "next/image";
import {BlogSidebar} from "../components";
import {SimilarNewsGrid} from "../components";
import newsPostImage1 from "@/assets/newsPostImage1.png"
import newsPostImage2 from "@/assets/newsPostImage2.png"
import newsPostImage3 from "@/assets/newsPostImage3.png"
import heroBlogImage from "@/assets/heroBlogImage.png"
import { Button } from "@/app/shared/components";

const blogData = {
  hero: {
    image:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1400&q=80",
    imageAlt:
      "Doctor reviewing AI data in a futuristic medical environment",
    title: "The Rise of Artificial Intelligence in Healthcare",
  },

  stats: {
    likes: "24.3k",
    views: "50k",
    comments: "305",
  },

  meta: {
    publicationDate: "October 16, 2023",
    category: "Healthcare",
    readingTime: "10 Min",
    author: "Dr. Emily Walker",
  },

  toc: [
    { label: "Introduction", anchor: "#introduction" },
    {
      label: "AI in Diagnostic Imaging",
      anchor: "#diagnostic-imaging",
    },
    {
      label: "Predictive Analytics and Disease Prevention",
      anchor: "#predictive-analytics",
    },
    {
      label: "Personalized Treatment Plans",
      anchor: "#treatment-plans",
    },
    {
      label: "Drug Discovery and Research",
      anchor: "#drug-discovery",
    },
    { label: "AI in Telemedicine", anchor: "#telemedicine" },
    { label: "Ethical Considerations", anchor: "#ethics" },
    {
      label: "The Future of AI in Healthcare",
      anchor: "#future",
    },
    { label: "Conclusion", anchor: "#conclusion" },
  ],

  sections: [
    {
      id: "introduction",
      heading: "Introduction",
      paragraphs: [
        "Artificial Intelligence (AI) has emerged as a transformative force in the healthcare industry, reshaping patient care, diagnostics, and research. In this blog post, we explore the profound impact of AI in healthcare, from revolutionizing diagnostic accuracy to enhancing patient outcomes.",
      ],
    },
    {
      id: "diagnostic-imaging",
      heading: "Artificial Intelligence (AI)",
      paragraphs: [
        "Artificial Intelligence (AI) has permeated virtually every aspect of our lives, and healthcare is no exception. The integration of AI in healthcare is ushering in a new era of medical practice, where machines complement the capabilities of healthcare professionals, ultimately improving patient outcomes and the efficiency of the healthcare system. In this blog post, we will delve into the diverse applications of AI in healthcare, from diagnostic imaging to personalized treatment plans, and address the ethical considerations surrounding this revolutionary technology.",
        "Artificial Intelligence (AI) has permeated virtually every aspect of our lives, and healthcare is no exception. The integration of AI in healthcare is ushering in a new era of medical practice, where machines complement the capabilities of healthcare professionals, ultimately improving patient outcomes and the efficiency of the healthcare system. In this blog post, we will delve into the diverse applications of AI in healthcare, from diagnostic imaging to personalized treatment plans, and address the ethical considerations surrounding this revolutionary technology.",
      ],
    },
    {
      id: "predictive-analytics",
      heading: "Predictive Analytics and Disease Prevention",
      paragraphs: [
        "One of the most prominent applications of AI is in diagnostic imaging. AI algorithms have demonstrated remarkable proficiency in interpreting medical images such as X-rays, MRIs, and CT scans. They can identify anomalies and deviations that might be overlooked by the human eye. This is particularly valuable in early disease detection, where timely diagnosis can significantly improve patient outcomes.",
      ],
    },
  ],

  similarNews: [
    {
      image:
        "https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=600&q=80",
      imageAlt: "Two people shaking hands at sunset",
      title: "A Decisive Victory for Progressive Policies",
      category: "Politics",
      comments: "2.2k",
      likes: "60",
      href: "#",
    },
    {
      image:
        "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=600&q=80",
      imageAlt: "Abstract AI face visualization",
      title: "Tech Giants Unveil Cutting-Edge AI Innovations",
      category: "Technology",
      comments: "6k",
      likes: "92",
      href: "#",
    },
    {
      image:
        "https://images.unsplash.com/photo-1584515933487-779824d29309?w=600&q=80",
      imageAlt: "COVID-19 vaccine vial close-up",
      title: "COVID-19 Variants",
      category: "Health",
      comments: "10k",
      likes: "124",
      href: "#",
    },
  ],
};

const similarNews = [
  {
    image:       newsPostImage1,
    imageAlt:    "Two people shaking hands at sunset",
    title:       "A Decisive Victory for Progressive Policies",
    category:    "Politics",
    stats:       [
      { icon: "💬", value: "2.2k" },
      { icon: "🤍", value: "60"   },
    ],
    buttonLabel: "Read More",
    buttonIcon:  "↗",
    href:        "/articles/politics",
  },
  {
    image:       newsPostImage2,
    imageAlt:    "Abstract AI face visualization",
    title:       "Tech Giants Unveil Cutting-Edge AI Innovations",
    category:    "Technology",
    stats:       [
      { icon: "💬", value: "6k" },
      { icon: "🤍", value: "92" },
    ],
    buttonLabel: "Read More",
    buttonIcon:  "↗",
    href:        "/articles/tech",
  },
  {
    image:       newsPostImage3,
    imageAlt:    "COVID-19 vaccine vial close-up",
    title:       "COVID-19 Variants",
    category:    "Health",
    stats:       [
      { icon: "💬", value: "10k" },
      { icon: "🤍", value: "124" },
    ],
    buttonLabel: "Read More",
    buttonIcon:  "↗",
    href:        "/articles/health",
  },
];

export default function SingleBlogPage() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-[#0e0e0e] text-[#e8e8e8] text-[15px] leading-[1.7]">
      {/* HERO */}
      <section className="relative w-full h-[420px] overflow-hidden">
        <Image
          src={heroBlogImage}
          alt={"Hero Blog Image"}
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(14,14,14,0.2)] to-[rgba(14,14,14,0.85)]" />

        <h1 className="absolute bottom-9 left-1/2 -translate-x-1/2 w-[90%] max-w-[860px] text-center text-white font-serif text-[clamp(1.5rem,3vw,2.2rem)] leading-[1.25]">
          {blogData.hero.title}
        </h1>
      </section>

      {/* MAIN */}
      <div className="max-w-[1100px] mx-auto px-6">
          {/* visible for mobile, hidden for tablet and laptop */}
          <div className="block md:hidden">
            <BlogSidebar
            stats={[
              { icon: "❤️", value: blogData.stats.likes, iconColor: "#e05c5c" },
              { icon: "👁️", value: blogData.stats.views },
              { icon: "💬", value: blogData.stats.comments },
            ]}
            meta={[
              { label: "Publication Date", value: blogData.meta.publicationDate },
              { label: "Category", value: blogData.meta.category },
              { label: "Reading Time", value: blogData.meta.readingTime },
              { label: "Author Name", value: blogData.meta.author },
            ]}
            toc={blogData.toc}
            />
          </div>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-10 py-12 pb-16">
          {/* ARTICLE */}
          <main>
            <div
              className={`relative overflow-hidden transition-all duration-500 ${
                expanded ? "max-h-[9999px]" : "max-h-[420px]"
              }`}
            >
              <div>
                {blogData.sections.map((section) => (
                  <div key={section.id}>
                    <h2
                      id={section.id}
                      className="font-serif text-[1.35rem] font-normal text-white mt-9 mb-3 first:mt-0"
                    >
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((paragraph, index) => (
                      <p
                        key={index}
                        className="text-[#e8e8e8] mb-[14px] last:mb-0"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {!expanded && (
                <div className="absolute bottom-0 left-0 right-0 h-[120px] bg-gradient-to-b from-transparent to-[#0e0e0e]" />
              )}
            </div>

            <Button
            onClick={() => setExpanded(!expanded)}
            className="inline-flex items-center gap-[6px] mt-7 px-[22px] py-[10px] text-[0.85rem] font-medium text-[#e8e8e8] bg-transparent border border-[#2a2a2a] rounded-[8px] transition-all duration-200 hover:bg-[#252525] hover:border-[#444] hover:text-white"
            >
              {expanded ? "Show Less ↑" : "Read Full Blog ↓"}
            </Button>
          </main>

          {/* hidden for moible */}
          <div className="hidden md:block">
            <BlogSidebar
            stats={[
              { icon: "❤️", value: blogData.stats.likes, iconColor: "#e05c5c" },
              { icon: "👁️", value: blogData.stats.views },
              { icon: "💬", value: blogData.stats.comments },
            ]}
            meta={[
              { label: "Publication Date", value: blogData.meta.publicationDate },
              { label: "Category", value: blogData.meta.category },
              { label: "Reading Time", value: blogData.meta.readingTime },
              { label: "Author Name", value: blogData.meta.author },
            ]}
            toc={blogData.toc}
            />
          </div>
        </div>

        {/* SIMILAR NEWS */}
        <section className="pb-16">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-[1.25rem] font-normal text-white">
              Similar News
            </h2>

            <a
              href="#"
              className="text-[0.82rem] text-[#888] flex items-center gap-1 transition-colors duration-150 hover:text-white"
            >
              View All News <span>↗</span>
            </a>
          </div>

          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {blogData.similarNews.map((card, index) => (
              <article
                key={index}
                className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-[10px] overflow-hidden flex flex-col"
              >
                <div className="relative w-full h-[130px]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-[14px] flex flex-col gap-[6px] flex-1">
                  <p className="text-[0.9rem] font-semibold text-white leading-[1.35]">
                    {card.title}
                  </p>

                  <p className="text-[0.75rem] text-[#888]">
                    {card.category}
                  </p>

                  <div className="flex items-center justify-between mt-auto pt-[10px]">
                    <div className="flex items-center gap-[10px]">
                      <span className="flex items-center gap-1 text-[0.75rem] text-[#888]">
                        <span className="text-[12px]">💬</span>
                        {card.comments}
                      </span>

                      <span className="flex items-center gap-1 text-[0.75rem] text-[#888]">
                        <span className="text-[12px]">🤍</span>
                        {card.likes}
                      </span>
                    </div>

                    <a
                      href={card.href}
                      className="text-[0.75rem] text-[#888] flex items-center gap-[3px] transition-colors duration-150 hover:text-white"
                    >
                      Read More{" "}
                      <span className="text-[#c9a227] text-[13px]">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div> */}
          <SimilarNewsGrid cards={similarNews} />
          

          
        </section>
      </div>
    </div>
  );
}
