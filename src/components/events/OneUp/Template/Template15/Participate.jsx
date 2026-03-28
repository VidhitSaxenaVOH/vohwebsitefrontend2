import React from "react";
import Image from "next/image";

const Participate = ({ participate, colors, fontFamily }) => {

    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset;

        window.scrollTo({
            top: scrollPosition,
            behavior: "smooth",
        });
    };

    const registerHandleScroll = () => handleScroll("registration", 70);
  return (
    <div style={{ backgroundColor: colors.sixthColor }}>
      <section className="w-full py-8 sm:py-10 lg:py-12">
        <div className="w-full max-w-7xl mx-auto px-4">

          {/* ===== Heading (UNCHANGED) ===== */}
          {participate.groupHeading && (
            <div className="text-center mb-6 lg:mb-8">
              <h2
                className="text-3xl sm:text-3xl md:text-4xl lg:text-[50px] font-bold mb-3"
                style={{
                  fontFamily: "Alumni Sans SC",
                  color: colors.primaryColor,
                }}
                dangerouslySetInnerHTML={{ __html: participate.groupHeading }}
              />
              <div className="flex justify-center">
                <Image
                  src="https://voh-buckets.s3.ap-south-1.amazonaws.com/stage/1770703752444%3A0.013417219728037999.png"
                  alt="Title Divider"
                  width={330}
                  height={12}
                  className="object-contain w-[200px] lg:w-[330px]"
                />
              </div>
            </div>
          )}

          {/* ===== Description ===== */}
          {participate.description && (
            <div className="max-w-3xl mx-auto mb-10">
              <p
                className="text-center text-sm sm:text-base md:text-lg font-semibold"
                style={{ color: colors.fifthColor }}
                dangerouslySetInnerHTML={{ __html: participate.description }}
              />
            </div>
          )}

          {/* ===== ICON + TEXT PILLS ===== */}
          <div className="flex flex-wrap justify-center gap-6 md:gap-4 md:gap-y-5 max-w-6xl mx-auto">
            {participate.data.map((item, index) => (
              <div
                key={item._id || index}
                className="flex flex-col md:flex-row items-center gap-2 md:gap-4 w-full sm:w-[48%] mx-2 sm:mx-0"
              >
                {/* Icon (Always outside pill) */}
                <Image
                  src={item.icon}
                  alt={`Icon ${index + 1}`}
                  width={40}
                  height={40}
                  className="mb-2 object-contain"
                />

                {/* Text Pill */}
                <div
                  className="px-3 py-2 md:px-6 md:py-4 rounded-full text-center md:text-left w-full text-sm sm:text-base font-semibold leading-snug"
                  style={{
                    backgroundColor: `${colors.secondaryColor}1A`, // 10% opacity
                    fontFamily: fontFamily.font,
                    color: colors.primaryColor,
                  }}
                  dangerouslySetInnerHTML={{
                    __html: item.points,
                  }}
                />
              </div>
            ))}
          </div>

          {/* ===== CTA ===== */}
          <div className="flex justify-center mt-12">
            <button
              className="px-10 py-3 rounded-full text-sm sm:text-base font-semibold tracking-wide transition-all hover:opacity-90 hover:scale-105"
              style={{
                backgroundColor: colors.tertiaryColor,
                // color: colors.primaryColor,
                color: 'white',
                fontFamily: fontFamily.font,
              }}
              onClick={registerHandleScroll}
            >
              NOMINATE NOW
            </button>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Participate;
