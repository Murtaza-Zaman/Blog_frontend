"use client";
import { NewsCard,Card } from "../components";
import { Button } from "@/app/shared/components";
import { TabbedPostFeed } from "@/app/shared/components";
import {POST_TABS, posts} from "../../../app/data/posts";
import CtaSection from "@/app/shared/components/CtaSection";

import Image from "next/image";
import ImageCard from "../../../assets/ImageNewsCard.png"
import blackHeartIcon from "../../../assets/blankHeart.png"
import blackShareIcon from "../../../assets/blankShare.png"
import ImageCard1 from "../../../assets/newsPostImage1.png"
import ImageCard2 from "../../../assets/newsPostImage2.png"
import ImageCard3 from "../../../assets/newsPostImage3.png"
import logo from "../../../assets/Logo.png"
import button from "../../../assets/Button.png"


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


export default function NewsPage() {
    return (
        <section className="bg-[#141414] border-b border-[#262626]">
            <div className="max-w-[1440px] mx-auto px-10 lg:px-20 py-16 lg:py-24">
                {/* Heading Top Row */}
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                    Today's Headlines: Stay
                </h1>

                {/* Second Row: Heading Part 2 + Description */}
                <div className="flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-16">
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white flex-shrink-0">
                        Informed
                    </h1>
                    {/* making the text vertically center */}
                    <p className="text-[#666666] text-sm md:text-base leading-relaxed max-w-2xl">
                        Explore the latest news from around the world. We bring you up-to-the-minute updates on the most significant events, trends, and stories. Discover the world through our news coverage.
                    </p>
                </div>
            </div>

            {/* News Main  Cards */}
            <div>
                <NewsCard 
                image={<Image src={ImageCard} alt="Article image" width={380} height={300} />}
                imageAlt="Article image"
                title="The Future of Artificial Intelligence"
                description="Artificial intelligence is rapidly transforming the world as we know it. From healthcare to finance, AI is revolutionizing industries and creating new possibilities. Learn more about the latest trends and innovations in AI."
                category="Technology"
                publicationDate="October 27, 2023"
                author="John Doe"
                likes={1200}
                comments={150}
                likeIcon={<Image src={blackHeartIcon} alt="Heart icon" width={20} height={20} />}
                commentIcon={<Image src={blackShareIcon} alt="Share icon" width={20} height={20} />}
                onReadMore={() => console.log("Read More")}
                buttonLabel="Read More"
                />
            </div>

            {/* Subs Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mx-10 lg:mx-20 my-10">
                
                    <Card
                        image={<Image src={ImageCard1} alt="Article image" width={380} height={300} />}
                        imageAlt={"Article image"}
                        title={"The Future of Artificial Intelligence"}
                        category={"Technology"}
                        likes={1200}
                        comments={150}
                        likeIcon={<Image src={blackHeartIcon} alt="Heart icon" width={20} height={20} />}
                        commentIcon={<Image src={blackShareIcon} alt="Share icon" width={20} height={20} />}
                        onReadMore={() => console.log("Read More")}
                        buttonLabel="Read More"
                    />
                    <Card
                        image={<Image src={ImageCard2} alt="Article image" width={380} height={300} />}
                        imageAlt={"Article image"}
                        title={"The Future of Artificial Intelligence"}
                        category={"Technology"}
                        likes={1200}
                        comments={150}
                        likeIcon={<Image src={blackHeartIcon} alt="Heart icon" width={20} height={20} />}
                        commentIcon={<Image src={blackShareIcon} alt="Share icon" width={20} height={20} />}
                        onReadMore={() => console.log("Read More")}
                        buttonLabel="Read More"
                    />
                    <Card
                        image={<Image src={ImageCard3} alt="Article image" width={380} height={300} />}
                        imageAlt={"Article image"}
                        title={"The Future of Artificial Intelligence"}
                        category={"Technology"}
                        likes={1200}
                        comments={150}
                        likeIcon={<Image src={blackHeartIcon} alt="Heart icon" width={20} height={20} />}
                        commentIcon={<Image src={blackShareIcon} alt="Share icon" width={20} height={20} />}
                        onReadMore={() => console.log("Read More")}
                        buttonLabel="Read More"
                    />
            </div>

            
            <div className="flex justify-between items-center bg-[#191919] mt-10">
                <div className="ml-20 py-10">
                    <h3 className="text-white text-lg font-sm bg-[#333333] w-[45%] text-center rounded-lg"> Welcome to Our News Hub</h3>
                    <h1 className="text-white text-4xl font-medium pt-4">Discover the World of Headlines </h1>
                </div>
                <div className="mr-20">
                    <Button
                        className="px-4 py-2 border border-[#262626] rounded-md"
                    >
                        View All News  <span className="text-[#ffd119] text-xl pl-2">↗</span>
                    </Button>
                </div>
            </div>

            {/* Tabbed post feed */}
            <TabbedPostFeed
              tabs={POST_TABS}
              posts={posts}
              postsPerPage={4}
              className="border-t-0"
            />

            <div className="flex justify-between items-center bg-[#191919] mt-10">
                <div className="ml-20 py-10">
                    <h3 className="text-white text-lg font-sm bg-[#333333] w-[45%] text-center rounded-lg">Featured Videos</h3>
                    <h1 className="text-white text-4xl font-medium pt-4">Visual Insights for the Modern Viewer</h1>
                </div>
                <div className="mr-20">
                    <Button
                        className="px-4 py-2 border border-[#262626] rounded-md"
                    >
                        View  <span className="text-[#ffd119] text-xl pl-2">↗</span>
                    </Button>
                </div>
            </div>

            {/* JOIN CTA SECTION */}
            <div className=" py-5">          
                <CtaSection
                  logo={logo}
                  logoAlt="FutureTech logo"
                  badge="Learn, Connect, and Innovate"
                  heading="Be Part of the Future Tech Revolution"
                  description="Immerse yourself in the world of future technology. Explore our comprehensive resources, connect with fellow tech enthusiasts, and drive innovation in the industry. Join a dynamic community of forward-thinkers."
                  cards={CTA_CARDS}
                  arrowIcon={button}
                  className="my-10 bg-[#191919]"
                />
            </div>
        </section>
    );
}