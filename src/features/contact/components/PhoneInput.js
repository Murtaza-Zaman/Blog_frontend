export default function PhoneInput() {
  return (
    <div className="mt-4">
      <label className="text-white text-md font-medium block">
        Phone Number
      </label>

      <div className="flex items-center bg-[#141414] mt-4 border border-[#262626] rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-[#141414]">
        <select className=" text-white text-sm px-2 py-2.5 outline-none cursor-pointer border-r border-[#262626] appearance-none bg-[#141414]">
          <option value="PK" className="bg-[#141414]">PK</option>
          <option value="US" className="bg-[#141414]">US</option>
          <option value="GB" className="bg-[#141414]">GB</option>
          <option value="IN" className="bg-[#141414]">IN</option>
        </select>

        <input
          type="tel"
          placeholder="Enter Phone Number"
          className="bg-[#141414] text-white placeholder-gray-500 text-sm px-3 py-2.5 outline-none w-full border border-[#262626]  focus:border-[#262626]"
        />
      </div>
    </div>
  );
};