import Image from "next/image";
import twittericon from "../../../assets/twitter.png";
import linkedInIcon from "../../../assets/linkedIn.png";
import redit from "../../../assets/redit.png";

export default function ContactInfoBar() {
  return (
    <div className="bg-[#141414] flex flex-col lg:flex-row items-stretch border-y border-[#262626] w-full">  
      <div className="flex-1 flex flex-col gap-2 py-10 px-10 border-b lg:border-b-0 lg:border-r border-[#262626]">
        <h1 className="text-xl font-semibold mb-5 text-white">General Insights</h1>
        <p className="bg-[#191919] border border-[#262626] rounded-md px-4 py-2 w-fit text-sm text-[#9ca3af] hover:text-white transition-colors cursor-pointer">murtaza.zaman11@gmail.com</p>
        <p className="bg-[#191919] border border-[#262626] rounded-md px-4 py-2 w-fit text-sm text-[#9ca3af] hover:text-white transition-colors cursor-pointer">+92336-9406373</p>
      </div>
      <div className="flex-1 flex flex-col gap-2 py-10 px-10 border-b lg:border-b-0 lg:border-r border-[#262626]">
        <h1 className="text-xl font-semibold mb-5 text-white">Technical Support</h1>
        <p className="bg-[#191919] border border-[#262626] rounded-md px-4 py-2 w-fit text-sm text-[#9ca3af] hover:text-white transition-colors cursor-pointer">murtaza.zaman11@gmail.com</p>
        <p className="bg-[#191919] border border-[#262626] rounded-md px-4 py-2 w-fit text-sm text-[#9ca3af] hover:text-white transition-colors cursor-pointer">+92336-9406373</p>
      </div>
      <div className="flex-1 flex flex-col gap-2 py-10 px-10 border-b lg:border-b-0 lg:border-r border-[#262626]">
        <h1 className="text-xl font-semibold mb-5 text-white">Our Office</h1>
        <p className="bg-[#191919] border border-[#262626] rounded-md px-4 py-2 w-fit text-sm text-[#9ca3af] hover:text-white transition-colors cursor-pointer">murtaza.zaman11@gmail.com</p>
        <p className="bg-[#191919] border border-[#262626] rounded-md px-4 py-2 w-fit text-sm text-[#9ca3af] hover:text-white transition-colors cursor-pointer">+92336-9406373</p>
      </div>
     <div className="flex-1 flex flex-col gap-2 py-10 px-10">
        <h1 className="text-xl font-semibold mb-5 text-white">Contact with Us</h1>
        <div className="flex items-center gap-3">
          <Image src={twittericon} alt="Twitter" width={50} height={50} className="bg-[#191919] border border-[#262626] rounded-md  p-4 text-white" />
          <Image src={redit} alt="Redit" width={50} height={50} className="bg-[#191919] border border-[#262626] rounded-md p-4 " />
          <Image src={linkedInIcon} alt="LinkedIn" width={50} height={50} className="bg-[#191919] border border-[#262626] rounded-md p-4 " />
        </div>
      </div>
    </div>
  );
};
