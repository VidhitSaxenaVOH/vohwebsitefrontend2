// import Heading from '@/app/components/heading'
// import React from 'react'

// const Vohtv = () => {
//   return (
//     <>
//             <Heading
//                 title="VOH TV"
//                 linkText="ALL CONTENT"
//                 linkHref="/vohtv"
//             />
//         </>
//   )
// }

// export default Vohtv


import Heading from '@/app/components/heading'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Vohtv = () => {
  // Sample video data - replace with your actual data
  const featuredVideo = {
    id: 1,
    thumbnail: '/vohtv-featured.jpg', // Replace with actual image path
    title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
    category: 'Expert Speaks',
    author: 'VOH Team',
    date: '06, Nov 2025'
  }

  const videoList = [
    {
      id: 2,
      thumbnail: '/vohtv-featured.jpg',
      title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
      category: 'Expert Speaks',
      date: '06, Nov 2025'
    },
    {
      id: 3,
      thumbnail: '/vohtv-featured.jpg',
      title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
      category: 'Expert Speaks',
      date: '06, Nov 2025'
    },
    {
      id: 4,
      thumbnail: '/vohtv-featured.jpg',
      title: 'Educating for Tomorrow: Building the Future Dental Workforce | Dr. Rekha Gupta | MAIDS',
      category: 'Expert Speaks',
      date: '06, Nov 2025'
    }
  ]

  return (
    <section className='bg-[#EBF2F3] '>
      <div className="py-0 pb-4 sm:pb-0 md:py-8 rounded-b-[20px] sm:rounded-b-[40px] bg-white">
        <div className="container mx-auto px-4">
          <Heading
            title="VOH TV"
            linkText="ALL CONTENT"
            linkHref="/vohtv"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-6 mt-8 max-w-6xl mx-auto" style={{ fontFamily: "var(--font-ibm)" }}>
            {/* Featured Video - Left Side */}
            <Link href={`/vohtv/${featuredVideo.id}`} className="group">
              <div className="relative aspect-video overflow-hidden mb-4">
                <Image
                  src={featuredVideo.thumbnail}
                  alt={featuredVideo.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center">
                    <svg className="w-8 h-8 text-[#00A7B5] ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <span className="inline-block px-3 py-1 bg-transparent border-2 border-[#00A7B5] text-[#00A7B5] text-xs font-medium rounded mb-3">
                  {featuredVideo.category}
                </span>
                <h3 className="text-lg md:text-xl font-bold text-gray-900 mb-2 group-hover:text-[#00A7B5] transition-colors">
                  {featuredVideo.title}
                </h3>
                <div className="flex items-center gap-4 text-sm text-gray-800">
                  <span>By {featuredVideo.author}</span>
                  <span className="flex items-center gap-1">
                    <span className="font-medium">Date:</span> {featuredVideo.date}
                  </span>
                </div>
              </div>
            </Link>

            {/* Video List - Right Side */}
            <div className="space-y-4">
              {videoList.map((video) => (
                <Link
                  key={video.id}
                  href={`/vohtv/${video.id}`}
                  className="group flex gap-2 py-3 sm:p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="relative w-40 md:w-48 aspect-video rounded-xs overflow-hidden hrink-0">
                    <Image
                      src={video.thumbnail}
                      alt={video.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {/* Small Play Button */}
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                        <svg className="w-5 h-5 text-[#00A7B5] ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="inline-block px-2 py-0.5 border-2 border-[#00A7B5] text-[#00A7B5] text-[10px] font-medium rounded mb-0">
                      {video.category}
                    </span>
                    <h4 className="text-xs md:text-base font-bold text-gray-900 mb-1 line-clamp-3 group-hover:text-[#00A7B5] transition-colors">
                      {video.title}
                    </h4>
                    <span className="text-xs text-gray-800">
                      <span className="font-medium">Date:</span> {video.date}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* View More Button */}
          <div className="flex justify-center mt-4">
            <Link
              href="/vohtv"
              className="px-5 py-1 sm:px-10 sm:py-2 bg-gray-800 text-white font-medium rounded-full hover:bg-gray-700 transition-colors"
            >
              View More
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Vohtv