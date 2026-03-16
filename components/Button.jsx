"use client";

import { motion } from "motion/react";

function Button() {
  return (
    <div className="flex justify-center mt-10">
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.9, y: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 15 }}
        className="border border-gray-300 px-4 py-2 rounded-md"
      >
        Get started
      </motion.button>
    </div>
  );
}

export default Button;
