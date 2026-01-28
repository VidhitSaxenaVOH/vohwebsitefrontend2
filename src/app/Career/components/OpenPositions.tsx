// 'use client'

// import React, { useState } from 'react'

// interface CategoryItem {
//     id: number
//     name: string
//     count?: number
//     slug: string
// }

// const categoriesData: CategoryItem[] = [
//     {
//         id: 1,
//         name: 'Design',
//         count: 2,
//         slug: 'design'
//     },
//     {
//         id: 2,
//         name: 'Operations & Growth',
//         slug: 'operations-growth'
//     },
//     {
//         id: 3,
//         name: 'Delegate Acquisition & Event Management',
//         count: 3,
//         slug: 'delegate-acquisition'
//     },
//     {
//         id: 4,
//         name: 'Financial Analyst',
//         count: 2,
//         slug: 'financial-analyst'
//     },
//     {
//         id: 5,
//         name: 'Healthcare Media Journalist',
//         slug: 'healthcare-media-journalist'
//     },
//     {
//         id: 6,
//         name: 'Internship',
//         slug: 'internship'
//     }
// ]

// interface OpenPositionsProps {
//     totalPositions?: number
// }

// const OpenPositions: React.FC<OpenPositionsProps> = ({ totalPositions = 17 }) => {
//     const [activeCategory, setActiveCategory] = useState<string>('financial-analyst')

//     const handleCategoryClick = (slug: string) => {
//         setActiveCategory(slug)
//     }

//     return (
//         <section className="py-4 md:py-6 px-4 md:px-8 lg:px-12">
//             <div className="max-w-5xl mx-auto">
//                 {/* Main Heading */}
//                 <h2
//                     className="text-center text-xl md:text-2xl lg:text-3xl font-bold text-[#363030]"
//                     style={{ fontFamily: "var(--font-ibm)" }}
//                 >
//                     We have {totalPositions} open positions now!
//                 </h2>

//                 {/* Categories Filter */}
//                 <div className="mt-6 md:mt-8">
//                     {/* Categories Grid */}
//                     <div className="flex flex-wrap justify-center gap-3 md:gap-4">
//                         {categoriesData.map((category) => {
//                             const isActive = activeCategory === category.slug
                            
//                             return (
//                                 <button
//                                     key={category.id}
//                                     onClick={() => handleCategoryClick(category.slug)}
//                                     className={`px-4 md:px-5 py-2 md:py-2.5 text-sm md:text-base font-semibold rounded-lg transition-all duration-200 ${
//                                         isActive
//                                             ? 'bg-[#03A8BF] text-white'
//                                             : 'bg-[#EAF2F3] text-[#363030]'
//                                     }`}
//                                     style={{ fontFamily: "var(--font-poppins)" }}
//                                 >
//                                     {category.name}
//                                     {category.count && `(${category.count})`}
//                                 </button>
//                             )
//                         })}
//                     </div>
//                 </div>

//                 {/* Bottom Divider */}
//                 <div className="mt-8 md:mt-12">
//                     <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-[#03A8BF] to-transparent"></div>
//                 </div>
//             </div>
//         </section>
//     )
// }

// export default OpenPositions


'use client'

import React, { useState } from 'react'

interface CategoryItem {
    id: number
    name: string
    count?: number
    slug: string
}

const categoriesData: CategoryItem[] = [
    {
        id: 1,
        name: 'Design',
        count: 2,
        slug: 'design'
    },
    {
        id: 2,
        name: 'Operations & Growth',
        slug: 'operations-growth'
    },
    {
        id: 3,
        name: 'Delegate Acquisition & Event Management',
        count: 3,
        slug: 'delegate-acquisition'
    },
    {
        id: 4,
        name: 'Financial Analyst',
        count: 2,
        slug: 'financial-analyst'
    },
    {
        id: 5,
        name: 'Healthcare Media Journalist',
        slug: 'healthcare-media-journalist'
    },
    {
        id: 6,
        name: 'Internship',
        slug: 'internship'
    }
]

interface OpenPositionsProps {
    totalPositions?: number
}

const OpenPositions: React.FC<OpenPositionsProps> = ({ totalPositions = 17 }) => {
    const [activeCategory, setActiveCategory] = useState<string>('financial-analyst')

    const handleCategoryClick = (slug: string) => {
        setActiveCategory(slug)
    }

    // Split categories into two rows
    const firstRowCategories = categoriesData.slice(0, 4)
    const secondRowCategories = categoriesData.slice(4)

    return (
        <section className="py-4 md:py-6 px-4 md:px-8 lg:px-12">
            <div className="max-w-5xl mx-auto">
                {/* Main Heading */}
                <h2
                    className="text-center text-xl md:text-2xl lg:text-3xl font-bold text-[#363030]"
                    style={{ fontFamily: "var(--font-ibm)" }}
                >
                    We have {totalPositions} open positions now!
                </h2>

                {/* Categories Filter */}
                <div className="mt-6 md:mt-8">
                    {/* First Row - 4 items */}
                    <div className="flex justify-center">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                            {firstRowCategories.map((category) => {
                                const isActive = activeCategory === category.slug

                                return (
                                    <button
                                        key={category.id}
                                        onClick={() => handleCategoryClick(category.slug)}
                                        className={`px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-semibold rounded-lg transition-all duration-200 text-center min-w-[140px] md:min-w-[180px] ${
                                            isActive
                                                ? 'bg-[#03A8BF] text-white'
                                                : 'bg-[#EAF2F3] text-[#363030] hover:bg-[#D8EAEC]'
                                        }`}
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {category.name}
                                        {category.count && ` (${category.count})`}
                                    </button>
                                )
                            })}
                        </div>
                    </div>

                    {/* Second Row - Remaining items centered */}
                    <div className="flex justify-center mt-3 md:mt-4">
                        <div className="grid grid-cols-2 gap-3 md:gap-4">
                            {secondRowCategories.map((category) => {
                                const isActive = activeCategory === category.slug

                                return (
                                    <button
                                        key={category.id}
                                        onClick={() => handleCategoryClick(category.slug)}
                                        className={`px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-semibold rounded-lg transition-all duration-200 text-center min-w-[140px] md:min-w-[180px] ${
                                            isActive
                                                ? 'bg-[#03A8BF] text-white'
                                                : 'bg-[#EAF2F3] text-[#363030] hover:bg-[#D8EAEC]'
                                        }`}
                                        style={{ fontFamily: "var(--font-poppins)" }}
                                    >
                                        {category.name}
                                        {category.count && ` (${category.count})`}
                                    </button>
                                )
                            })}
                        </div>
                    </div>
                </div>

                {/* Bottom Divider */}
                <div className="mt-8 md:mt-12">
                    <div className="w-full h-0.5 bg-linear-to-r from-transparent via-[#03A8BF] to-transparent"></div>
                </div>
            </div>
        </section>
    )
}

export default OpenPositions