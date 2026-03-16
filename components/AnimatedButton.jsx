"use client";

import { motion } from "motion/react";

function AnimatedButton({ children, stiffness = 300, damping = 15 }) {
  return (
    <div className="flex justify-center mt-10">
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.9, y: 1 }}
        transition={{ type: "spring", stiffness: stiffness, damping: damping }}
        className="border border-gray-300 px-4 py-2 rounded-md cursor-pointer"
      >
        {children}
      </motion.button>
    </div>
  );
}

export default AnimatedButton;
