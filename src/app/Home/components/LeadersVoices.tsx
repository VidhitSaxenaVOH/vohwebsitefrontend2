'use client'

import React, { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { leaderApi, LeaderMember } from '@/services/api/leader.api'

interface Leader {
  id: number
  name: string
  title: string
  image: string
  videoUrl?: string
}

interface LeadersVoicesProps {
  title?: string
  subtitle?: string
  scrollSpeed?: number
}

const LeadersVoices: React.FC<LeadersVoicesProps> = ({
  title = "LEADER'S VOICES",
  subtitle = "Spotlighting Healthcare Visionaries featured across VOH Platforms.",
  scrollSpeed = 0.15
}) => {

  const [leadersData, setLeadersData] = useState<Leader[]>([])
  const [loading, setLoading] = useState(true)

  const scrollRef = useRef<HTMLDivElement>(null)
  const animationRef = useRef<number | null>(null)

  // ✅ Fetch leaders from API
  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const response = await leaderApi.getAllLeaderMembers(20)

        const mappedLeaders: Leader[] = response.leader_members.map(
          (leader: LeaderMember) => ({
            id: leader.id,
            name: leader.name,
            title: leader.designation,
            image: leader.image,
            videoUrl: leader.url || "#"
          })
        )

        setLeadersData(mappedLeaders)
      } catch (error) {
        console.error("Failed to fetch leaders:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaders()
  }, [])

  // Duplicate for seamless infinite scroll
  const duplicatedLeaders = [
    ...leadersData,
    ...leadersData,
    ...leadersData
  ]

  // Scroll Animation
  useEffect(() => {
    if (!leadersData.length) return

    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollPosition = 0

    const animate = () => {
      scrollPosition += scrollSpeed

      if (scrollPosition >= scrollContainer.scrollWidth / 3) {
        scrollPosition = 0
      }

      scrollContainer.scrollLeft = scrollPosition
      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [leadersData, scrollSpeed])

  if (loading) {
    return (
      <section className="py-10 text-center">
        <p className="text-gray-500">Loading leaders...</p>
      </section>
    )
  }

  if (!leadersData.length) return null

  return (
    <section className='container max-w-full bg-[#EBF2F3]'>
      <div className="py-6 md:pb-6 bg-gradient-to-b from-[#00A7B5] to-[#00BCC9] overflow-hidden rounded-[20px] sm:rounded-[40px]">
        <div className="container mx-auto">

          {/* Header */}
          <div className="text-center mb-6" style={{ fontFamily: "var(--font-poppins)" }}>
            <h2 className="text-white text-[36px] md:text-[48px] font-extrabold">
              {title}
            </h2>
            <p className="text-white/90 max-w-3xl mx-auto">
              {subtitle}
            </p>
          </div>

          {/* Carousel */}
          <div className="relative bg-white/20 rounded-3xl backdrop-blur-sm py-8 px-6 max-w-7xl mx-auto">

            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white/20 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white/20 to-transparent z-10 pointer-events-none" />

            <div
              ref={scrollRef}
              className="flex gap-6 overflow-x-hidden"
            >
              {duplicatedLeaders.map((leader, index) => (
                <div
                  key={`${leader.id}-${index}`}
                  className="shrink-0 w-[280px]"
                >
                  <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">

                    {/* Image */}
                    <div className="flex justify-center pt-6 pb-4">
                      <div className="relative w-32 h-32 rounded-full overflow-hidden ring-4 ring-white shadow-lg">
                        <Image
                          src={leader.image}
                          alt={leader.name}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>
                    </div>

                    {/* Info */}
                    <div className="px-4 pb-6 text-center">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">
                        {leader.name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-4 min-h-[40px]">
                        {leader.title}
                      </p>

                      {leader.videoUrl && (
                        <Link
                          href={leader.videoUrl}
                          target="_blank"
                          className="inline-block px-6 py-2 bg-[#00A7B5] hover:bg-[#008A96] text-white text-sm font-semibold rounded-full transition-all shadow-md hover:shadow-lg"
                        >
                          WATCH NOW
                        </Link>
                      )}
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default LeadersVoices
