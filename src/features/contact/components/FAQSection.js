import Image from "next/image";
import faqIcon from "@/assets/faqIcon.png";

const faqData = [
  {
    id: 1,
    question: "What is AI?",
    answer:
      "AI stands for Artificial Intelligence, which refers to the simulation of human intelligence in machines. It enables them to perform tasks like problem-solving, learning, and decision-making.",
  },
  {
    id: 2,
    question: "How can I listen to your podcasts?",
    answer:
      "You can listen to our podcasts directly on our website, or subscribe on popular platforms like Spotify, Apple Podcasts, and Google Podcasts. Simply search for 'AI Podcasts' on your preferred platform.",
  },
  {
    id: 3,
    question: "Are your podcasts free to listen to?",
    answer:
      "Yes, all of our podcast episodes are completely free to listen to. We believe in making AI knowledge accessible to everyone without any subscription fees.",
  },
  {
    id: 4,
    question: "Can I download episodes to listen offline?",
    answer:
      "Absolutely! You can download any episode directly from our website or through your podcast app of choice. Downloaded episodes can be enjoyed anytime, even without an internet connection.",
  },
  {
    id: 5,
    question: "How often do you release new episodes?",
    answer:
      "We release new episodes every week, typically on Tuesdays. Occasionally, we release bonus episodes or special series. Subscribe to our newsletter to stay updated on new releases.",
  },
];

export default function FAQSection() {
  return (
    <div className="px-6 md:px-12 lg:px-20 border-b border-[#262626] w-full py-10 bg-[#141414]">
      <div className="flex flex-col md:flex-row gap-10 w-full">
        {/* Left */}
        <div className="flex flex-col justify-center items-start gap-5 w-full md:w-[40%] md:flex-shrink-0  pr-0 md:pr-10 py-10">
          <Image src={faqIcon} alt="faqIcon" width={60} height={60}/>
          <h2 className="text-white text-2xl md:text-4xl font-bold leading-tight">
            Asked Questions
          </h2>
          <p className="text-white text-sm md:text-base leading-relaxed">
            If your question is not available in our FAQ section, feel free to contact us personally. We will be happy to resolve your doubts.
          </p>
        </div>

        {/* Right */}
        <div className="w-full md:w-[60%] md:flex-shrink-0 space-y-4 pb-10 ">
          {faqData.map((item) => (
            <details
              key={item.id}
              className=" group w-full bg-[#141414] border border-[#262626] rounded-lg  transition-all duration-300 mt-4"
            >
              <summary className="flex items-center justify-between p-5 cursor-pointer list-none text-white font-medium hover:bg-[#1a1a1a] transition-colors">
                <span className="flex-1">{item.question}</span>
                <span className="text-[#f5c518] transition-transform duration-300 group-open:rotate-180 text-xl ml-4 ">
                  ↓
                </span>
              </summary>
              <div className="p-5 pt-0 text-[#9ca3af] text-sm leading-relaxed">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}