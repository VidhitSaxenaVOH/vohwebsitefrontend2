
// This error is not related to the code in this file, but to your project's configuration.
// To resolve this error, you need to update your project's configuration files.

// 1. Make sure you have the following dev dependencies in your package.json:
// "devDependencies": {
//   "@babel/core": "^7.x.x",
//   "@babel/preset-env": "^7.x.x",
//   "@babel/preset-react": "^7.x.x",
//   "eslint-config-next": "^13.x.x"
// }

// 2. Create or update your .babelrc file in the root of your project:
// {
//   "presets": ["next/babel"]
// }

// 3. Create or update your .eslintrc.json file in the root of your project:
// {
//   "extends": ["next/babel", "next/core-web-vitals"]
// }

// 4. Run npm install or yarn install to ensure all dependencies are properly installed.

// 5. If the error persists, try clearing your Node.js cache:
//    - Delete the .next folder in your project directory
//    - Delete the node_modules folder
//    - Run npm cache clean --force or yarn cache clean
//    - Run npm install or yarn install again

// After making these changes, the error should be resolved.

function Overview({ overViewData, colors, fontFamily }) {
    const handleScroll = (sectionId, offset) => {
        const section = document.getElementById(sectionId);
        const scrollPosition = section.offsetTop - offset; // Adjust the offset value

        window.scrollTo({
            top: scrollPosition,
            behavior: 'smooth',
        });
    };

    const registerHandleScroll = () => handleScroll('registration', 70);

    return (
        <>
            <div className="flex flex-col justify-center items-center">
                <div className="bg-gray-300">
                    <div className="w-[80%] mx-auto mt-12">
                        <h2 className="mb-4" dangerouslySetInnerHTML={{ __html: overViewData.groupHeading }} />
                        <p className="mb-6">
                            <span className="" dangerouslySetInnerHTML={{ __html: overViewData.subHeading }} />
                        </p>
                        <p className=" mb-6" dangerouslySetInnerHTML={{ __html: overViewData.description }} />

                        <div className="flex justify-center mt-12 mb-24">
                            <button onClick={registerHandleScroll} className=" text-white text-3xl font-bold py-2 px-4 rounded-full transition duration-300" style={{
                                background: `linear-gradient( ${colors.primaryColor}, ${colors.secondaryColor})`,
                                width: 'fit-content',
                                height: 'fit-content',
                                fontFamily: `${fontFamily.font}`
                            }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = `linear-gradient(${colors.primaryColor}, ${colors.fourthColor})`;
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = `linear-gradient(180deg,${colors.secondaryColor}, black)`;
                                }}>
                                NOMINATE NOW
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}
export default Overview;
