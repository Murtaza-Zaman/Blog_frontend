"use client";
import Image from "next/image";
import {
  Button,
  CtaSection,
  FeatureCard,
  GeneralCard,
  TabbedPostFeed,
  Testimonial,
} from "./shared/components";
import { posts, POST_TABS } from "./data/posts";
import pics from "../assets/randomPics.png";
import startIcon from "../assets/Icon.png";
import button from "../assets/Button.png";
import eyeIcon from "../assets/Icon1.png";
import styleIcon from "../assets/Icon2.png";
import Icon1 from "../assets/Icon3.png"
import Icon2 from "../assets/Icon4.png"
import person1 from "../assets/Profile.png"
import person2 from "../assets/Profile1.png"
import person3 from "../assets/Profile2.png"
import logo from "../assets/Logo.png"

const CTA_CARDS = [
  {
    id: "resource-access",
    title: "Resource Access",
    description:
      "Visitors can access a wide range of resources, including ebooks, whitepapers, reports.",
  },
  {
    id: "community-forum",
    title: "Community Forum",
    description:
      "Join our active community forum to discuss industry trends and collaborate with peers.",
  },
  {
    id: "tech-events",
    title: "Tech Events",
    description:
      "Stay updated on upcoming tech events, webinars and conferences to enhance your knowledge.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#141414] text-white font-sans">

      {/* TOP SECTION */}
      <div className="flex flex-col lg:flex-row items-stretch min-h-screen relative">

        {/* LEFT HERO */}
        <section className="flex-1 flex flex-col relative z-10">

          <div className="pt-10 sm:pt-16 px-6 sm:px-10 lg:pl-20 pb-6">
            <p className="text-[#666666] text-xs sm:text-sm tracking-widest uppercase mb-5 flex items-center gap-2">
              <span className="inline-block w-5 h-px bg-[#ffd119]" />
              Your Journey to Tomorrow Begins Here
            </p>

            <h1 className="text-3xl sm:text-5xl xl:text-6xl font-bold leading-tight sm:leading-[1.08] tracking-tight mb-6">
              Explore the Frontiers<br />of Artificial Intelligence
            </h1>

            <p className="text-[#666666] text-sm leading-relaxed max-w-md">
              Welcome to the epicenter of AI innovation. FutureTech AI News is your passport to a world where machines think, learn, and reshape the future. Join us on this visionary expedition into the heart of AI, where breakthroughs emerge daily and ideas turn into reality.
              Explore cutting-edge research, breakthrough technologies, and real-world applications that are transforming industries, redefining human potential, and shaping what comes next. Stay ahead of the curve, stay inspired, and be part of the future as it unfolds.
            </p>
          </div>

          {/* STATS */}
        <div className="mt-auto border-t border-[#262626] grid grid-cols-3 sm:grid-cols-3">
          
          <div className="border-b sm:border-b-0 sm:border-r border-[#262626] ml-12 sm:px-8 py-6 sm:py-7">
            <p className="text-2xl sm:text-3xl font-bold">
              300<span className="text-[#ffd119]">+</span>
            </p>
            <p className="text-sm text-[#666666]">Resources available</p>
          </div>
        
          <div className="border-b sm:border-b-0 sm:border-r border-[#262626] ml-12 sm:px-8 py-6 sm:py-7">
            <p className="text-2xl sm:text-3xl font-bold">
              12k<span className="text-[#ffd119]">+</span>
            </p>
            <p className="text-sm text-[#666666]">Total Downloads</p>
          </div>
        
          <div className="ml-12 sm:px-8 py-6 sm:py-7">
            <p className="text-2xl sm:text-3xl font-bold">
              10k<span className="text-[#ffd119]">+</span>
            </p>
            <p className="text-sm text-[#666666]">Active Users</p>
          </div>
        
        </div>
        </section>

        {/* RIGHT PANEL */}
        <section className="w-full lg:w-[40%] border-t lg:border-t-0 lg:border-l border-[#262626] flex flex-col justify-center px-6 sm:px-10 py-10 gap-6">

          <Image
            src={pics}
            alt="Avatar group"
            className="w-full h-auto"
          />

          <div>
            <h2 className="text-lg sm:text-xl font-bold mb-1">
              Explore 1000+ resources
            </h2>
            <p className="text-[#444444] text-sm leading-relaxed">
              Over 1,000 articles on emerging tech trends and breakthroughs.
            </p>
          </div>

          <Button className="border border-[#333333] text-white text-sm py-3 px-6 rounded hover:border-[#ffd119]/40 hover:bg-[#ffd119]/5 transition-all w-fit">
            Explore Resources <span className="text-[#ffd119] text-xl pl-2">↗</span>
          </Button>

        </section>
      </div>

      {/* FEATURE CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#262626]">

        <FeatureCard
          icon={<Image src={startIcon} alt="Start icon" className="w-6 h-6" />}
          button={<Image src={button} alt="Button icon" className="w-4 h-4" />}
          title="Latest News Updates"
          subtitle="Stay Current"
          detail="Over 1,000 articles published monthly"
        />

        <FeatureCard
          icon={<Image src={eyeIcon} alt="Eye icon" className="w-6 h-6" />}
          button={<Image src={button} alt="Button icon" className="w-4 h-4" />}
          title="Expert Contributors"
          subtitle="Trusted Insights"
          detail="50+ renowned AI experts on our team"
        />

        <FeatureCard
          icon={<Image src={styleIcon} alt="Style icon" className="w-6 h-6" />}
          button={<Image src={button} alt="Button icon" className="w-4 h-4" />}
          title="Global Readership"
          subtitle="Worldwide Impact"
          detail="2 million monthly readers"
        />

      </div>

      {/* FUTURE TECH */}
      <section className="bg-[#141414] border-b border-[#262626]">

        {/* Header */}
        <div className="bg-[#191919] px-10 lg:px-20 py-16">
          <h3 className="bg-[#333333] inline-block px-3 py-1 rounded-sm text-sm text-white">
            Unlock the Power of
          </h3>
          <h1 className="text-3xl lg:text-4xl font-bold pt-4">FutureTech Features</h1>
        </div>

        {/* ROW 1 */}
        <div className="flex flex-col lg:flex-row bg-[#141414]">

          {/* Left 40% — icon + title + desc, right border divider */}
          <div className="lg:w-[40%] w-full border-b lg:border-b-0 lg:border-r border-[#262626] flex flex-col justify-center gap-5 px-10 lg:px-16 py-14">
            <Image src={Icon1} alt="Blog icon" className="w-10 h-10" />
            <h2 className="text-2xl font-bold text-white">Future Technology Blog</h2>
            <p className="text-sm text-[#666666] leading-relaxed max-w-xs">
              Stay informed with our blog section dedicated to future technology.
            </p>
          </div>

          {/* Right 60% — 2x2 grid */}
          <div className="lg:w-[60%] w-full grid grid-cols-1 sm:grid-cols-2 gap-5 p-8">
            <GeneralCard
              className="border-b border-r border-[#262626] bg-[#191919] rounded"
              title="Quantity"
              subtitle="Over 1,000 articles on emerging tech trends and breakthroughs."
            />
            <GeneralCard
              className="border-b border-[#262626] bg-[#191919] rounded"
              title="Variety"
              subtitle="Articles cover fields like AI, robotics, biotechnology, and more."
            />
            <GeneralCard
              className="border-r border-[#262626] bg-[#191919] rounded"
              title="Frequency"
              subtitle="Fresh content added daily to keep you up to date."
            />
            <GeneralCard
              className="bg-[#191919] rounded"
              title="Authoritative"
              subtitle="Written by our team of tech experts and industry professionals."
            />
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-[#262626]" />

        {/* ROW 2 */}
        <div className="flex flex-col lg:flex-row bg-[#141414]">

          {/* Left 40% */}
          <div className="lg:w-[40%] w-full border-b lg:border-b-0 lg:border-r border-[#262626] flex flex-col justify-center gap-5 px-10 lg:px-16 py-14">
            <Image src={Icon2} alt="Research icon" className="w-10 h-10" />
            <h2 className="text-2xl font-bold text-white">Research Insights Blogs</h2>
            <p className="text-sm text-[#666666] leading-relaxed max-w-xs">
              Dive deep into future technology concepts with our research section.
            </p>
          </div>

          {/* Right 60% — 2x2 grid */}
          <div className="lg:w-[60%] w-full grid grid-cols-1 sm:grid-cols-2 gap-5 p-8 border-b-[#262626] ">
            <GeneralCard
              className="border-b border-r border-[#262626] bg-[#191919] rounded"
              title="Depth"
              subtitle="500+ research articles for in-depth understanding."
            />
            <GeneralCard
              className="border-b border-[#262626] bg-[#191919] rounded"
              title="Graphics"
              subtitle="Visual aids and infographics to enhance comprehension."
            />
            <GeneralCard
              className="border-r border-[#262626] bg-[#191919] rounded"
              title="Trends"
              subtitle="Explore emerging trends in future technology research."
            />
            <GeneralCard
              className="bg-[#191919] rounded"
              title="Contributors"
              subtitle="Contributions from tech researchers and academics."
            />
          </div>

        </div>

      </section>

      {/* Testimonial Section */}
      <section className="bg-[#141414]">

        {/* Header */}
        <div className="bg-[#191919] px-10 lg:px-20 py-16 flex justify-between items-center">
          <div>
            <h3 className="bg-[#333333] inline-block px-3 py-1 rounded-sm text-sm text-white">
              What Our Readers Say
            </h3>
            <h1 className="text-3xl lg:text-4xl font-bold pt-4">Voices From Our Community</h1>
          </div>
          <div>
            <Button onClick={() => { }}
              className="px-3 py-3 text-[#777778] bg-[#141414] rounded-md "
            >View All Testimonials <span className="text-[#ffd119] text-xl pl-2">↗</span></Button>  
          </div>
        </div>

        {/* Row 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 p-8 gap-4">
          <Testimonial
            className="flex flex-col justify-between items-center"
            image={person1}
            imageAlt="Sarah Johnson"
            name="Sarah Johnson"
            city="New York"
            country="USA"
            rating={5}
            description="This blog has completely changed how I view technology. The insights are sharp, relevant, and always ahead of the curve. Highly recommended for anyone passionate about AI and innovation!"
          />
          <Testimonial
            className="flex flex-col justify-between items-center"
            image={person2}
            imageAlt="Michael Chen"
            name="Michael Chen"
            city="San Francisco"
            country="USA"
            rating={5}
            description="An incredible resource for staying up to date with AI trends. Every article is well-researched and easy to understand, even for non-experts."
          />
          <Testimonial
            className="flex flex-col justify-between items-center"
            image={person3}
            imageAlt="Emily Rodriguez"
            name="Emily Rodriguez"
            city="London"
            country="UK"
            rating={5}
            description="The ebooks on AI in education have been a game-changer for my research. They provide in-depth insights and case studies that are invaluable for staying updated."
          />
        </div>


        {/* Row 2 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 px-8 pb-4 gap-4 ">
          <Testimonial
            className="flex flex-col justify-between items-center "
            image={person2}
            imageAlt="James Patel"
            name="James Patel"
            city="Toronto"
            country="Canada"
            rating={5}
            description="FutureTech is my go-to platform for everything AI. The quality of content here is unmatched — I always leave with something new to think about."
          />
          <Testimonial
            className="flex flex-col justify-between items-center"
            image={person3}
            imageAlt="Aiko Nakamura"
            name="Aiko Nakamura"
            city="Tokyo"
            country="Japan"
            rating={5}
            description="Beautifully written articles that make complex AI topics approachable. I've shared many posts with my team and they've loved every single one."
          />
          <Testimonial
            className="flex flex-col justify-between items-center"
            image={person1}
            imageAlt="Lena Fischer"
            name="Lena Fischer"
            city="Berlin"
            country="Germany"
            rating={5}
            description="I've tried many tech blogs, but FutureTech stands apart. The depth of analysis and the clarity of writing make it an indispensable daily read."
          />
        </div>
      </section>

      {/* LATEST POSTS — TABBED FEED */}
      <div className="flex justify-between items-center px-10 lg:px-20 py-16 bg-[#191919] mt-10 border-y border-[#262626]">
        <div>
          <h3 className="inline-block px-3 py-1 rounded-sm text-[#F98E46]">A knowledge treasure trove</h3>
          <h1 className="text-3xl lg:text-4xl font-bold pt-4">Explore FutureTech's In-Depth Blog Posts</h1>
        </div>
        <Button
          onClick={() => { }}
          className="px-3 py-3 text-[#777778] bg-[#141414] rounded-md "
        >View All Posts <span className="text-[#ffd119] text-xl pl-2">↗</span></Button>
      </div>
      <TabbedPostFeed
        tabs={POST_TABS}
        posts={posts}
        postsPerPage={4}
        className="border-t-0"
      />

      {/* JOIN CTA SECTION */}
      <CtaSection
        logo={logo}
        logoAlt="FutureTech logo"
        badge="Learn, Connect, and Innovate"
        heading="Be Part of the Future Tech Revolution"
        description="Immerse yourself in the world of future technology. Explore our comprehensive resources, connect with fellow tech enthusiasts, and drive innovation in the industry. Join a dynamic community of forward-thinkers."
        cards={CTA_CARDS}
        arrowIcon={button}
        className=""
      />


    </main>
  );
}