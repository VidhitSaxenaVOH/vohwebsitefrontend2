// components/OverlaySection.tsx

export default function OverlaySection() {
  return (
    <div className="w-full relative">

      {/* TOP BLUE SECTION */}
      <div className="bg-[#38AEC9] h-40 rounded-b-[60px]"></div>

      {/* OVERLAY CARD */}
      <div className="
        absolute left-1/2 -translate-x-1/2 top-20
        w-[90%] md:w-[70%] 
        bg-white 
        shadow-xl rounded-2xl p-6 md:p-10
      ">
        {/* Put your Newsletter component here */}
        <div className="text-center">
          <h2 className="text-xl font-bold mb-3">
            Join the community of 2M+ industry professionals
          </h2>

          <p className="text-lg font-semibold text-blue-600 mb-4">
            Subscribe to Our Newsletter
          </p>

          <div className="flex items-center gap-2 justify-center">
            <input
              type="email"
              placeholder="your@email.com"
              className="border border-gray-300 rounded-md px-3 py-2 w-full md:w-72"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-md">
              Subscribe
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-3">
            No spam, we promise.
          </p>
        </div>
      </div>

      {/* BOTTOM SECTION */}
      <div className="bg-gray-200 h-40 rounded-t-[60px] mt-20"></div>
    </div>
  );
}
