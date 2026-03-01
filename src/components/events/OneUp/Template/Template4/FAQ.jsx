import { useEffect, useRef } from "react";


const FAQ = ({ faq, colors }) => {
    const faqData = faq.data;

    const headingRefs = useRef([]);
    // const descriptionRefs = useRef([]);

    useEffect(() => {
        const updateRefsHeight = (refs) => {
            if (refs.current.length > 0) {
                const maxHeight = Math.max(...refs.current.map((ref) => ref.clientHeight));
                refs.current.forEach((ref) => {
                    if (ref) ref.style.height = `${maxHeight}px`;
                });
            }
        };

        updateRefsHeight(headingRefs);
        // updateRefsHeight(descriptionRefs);

        // const checkDescriptionLength = () => {
        //     const readMoreState = data.map((item, index) => {
        //         const descriptionElement = descriptionRefs.current[index];
        //         return descriptionElement && descriptionElement.scrollHeight > descriptionElement.clientHeight; // Check if the content is overflowing
        //     });
        //     setShowReadMore(readMoreState);
        // };

        // checkDescriptionLength();
    }, []);
    return (
        <div className="flex flex-col justify-center items-center p-4 sm:p-6">
            <h2 className="mb-4 sm:mb-8 text-center" dangerouslySetInnerHTML={{ __html: `${faq.groupHeading}` }} />
            <div className="w-[70%] self-stretch flex flex-row items-center justify-center box-border max-w-full m-auto px-2">
                <p
                    dangerouslySetInnerHTML={{
                        __html: `${faq.description}`,
                    }}
                />
            </div>
            <div className={`w-full sm:w-[90%] p-2 sm:p-4`}>
                {faqData.map((discussionItem, index) => (
                    <div key={index} className={`hover:scale-110 transgestion duration-300 ease-in-out rounded-2xl shadow-lg p-4 sm:p-6 m-2 sm:m-4 w-full sm:w-[100%] md:w-[80%] lg:w-[70%] xl:w-[50%] ${index % 2 === 0 ? 'mr-auto md:mr-auto' : 'ml-auto md:ml-auto'}`} style={{
                        background: index % 2 !== 0 ? `linear-gradient(90deg, ${colors.fourthColor}, ${colors.sixthColor})` : `linear-gradient(90deg, ${colors.sixthColor}, ${colors.fourthColor})`,
                    }}
                    >
                        <p className="flex items-center justify-cente"
                            ref={(el) => (headingRefs.current[index] = el)}
                            dangerouslySetInnerHTML={{ __html: discussionItem.answer }} />
                    </div>
                ))}
            </div>
        </div>);
};

export default FAQ;
