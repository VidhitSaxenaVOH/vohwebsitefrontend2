// "use client";
// import React from "react";
// import { motion, AnimatePresence } from "framer-motion";

// const Button = ({
//   text = "Click Me",
//   onClick = () => {},
//   className = "",
// }) => {
//   return (
//     <motion.button
//       onClick={onClick}
//       initial="rest"
//       whileHover="hover"
//       whileTap="tap"
//       animate="rest"
//       className={`relative overflow-hidden px-8 py-3 rounded-full text-white font-semibold bg-[#2F2F2F] cursor-pointer ${className}`}
//       style={{ zIndex: 1 }}
//     >
//       {/* LEFT CIRCLE */}
//       <motion.span
//         variants={{
//           rest: { x: "-150%", scale: 0 },
//           hover: { x: "0%", scale: 3, transition: { duration: 0.6, ease: "easeOut" } },
//         }}
//         className="absolute left-0 top-1/2 w-8 h-8 rounded-full bg-[#2FA2D1] -translate-y-1/2"
//         style={{ zIndex: -1 }}
//       />

//       {/* RIGHT CIRCLE */}
//       <motion.span
//         variants={{
//           rest: { x: "150%", scale: 0 },
//           hover: { x: "0%", scale: 3, transition: { duration: 0.6, ease: "easeOut" } },
//         }}
//         className="absolute right-0 top-1/2 w-8 h-8 rounded-full bg-[#2FA2D1] -translate-y-1/2"
//         style={{ zIndex: -1 }}
//       />

//       {/* BUTTON TEXT */}
//       <motion.span
//         variants={{
//           rest: { color: "#FFFFFF" },
//           hover: { color: "#FFFFFF", transition: { duration: 0.2 } },
//         }}
//         className="relative z-10"
//       >
//         {text}
//       </motion.span>
//     </motion.button>
//   );
// };

// export default Button;



import React from "react";
import { motion } from "framer-motion";

const Button = ({
  text = "Click Me",
  onClick = () => {},
  className = "",
}) => {
  return (
    <motion.button
      onClick={onClick}
      initial="rest"
      whileHover="hover"
      animate="rest"
      className={`relative overflow-hidden px-8 py-3 rounded-full text-white font-semibold bg-[#2F2F2F] cursor-pointer ${className}`}
    >
      {/* LEFT ELLIPSE */}
      <motion.span
        variants={{
          rest: { 
            x: "-100%",
            scaleX: 0.5,
            scaleY: 1,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
          },
          hover: { 
            x: "50%",
            scaleX: 3,
            scaleY: 5,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } 
          },
        }}
        className="absolute left-0 top-1/2 w-12 h-12 rounded-full bg-[#2FA2D1] -translate-y-1/2 pointer-events-none"
        style={{ zIndex: 0, transformOrigin: "center" }}
      />

      {/* RIGHT ELLIPSE */}
      <motion.span
        variants={{
          rest: { 
            x: "100%",
            scaleX: 0.5,
            scaleY: 1,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] }
          },
          hover: { 
            x: "-50%",
            scaleX: 3,
            scaleY: 5,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } 
          },
        }}
        className="absolute right-0 top-1/2 w-12 h-12 rounded-full bg-[#2FA2D1] -translate-y-1/2 pointer-events-none"
        style={{ zIndex: 0, transformOrigin: "center" }}
      />

      {/* BUTTON TEXT */}
      <motion.span
        variants={{
          rest: { 
            color: "#FFFFFF",
            transition: { duration: 0.3 }
          },
          hover: { 
            color: "#FFFFFF", 
            transition: { duration: 0.3, delay: 0.2 } 
          },
        }}
        className="relative z-10"
      >
        {text}
      </motion.span>
    </motion.button>
  );
};

export default Button;