"use client";

import { motion } from "framer-motion";

export default function Into() {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        <h1 className="text-4xl font-bold text-center mt-20">Hello, world!</h1>
      </motion.div>
    </>
  );
}
