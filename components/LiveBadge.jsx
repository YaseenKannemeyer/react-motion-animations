import { motion } from "motion/react";

function LiveBadge() {
  return (
    <motion.div className=" flex justify-center mt-10 mb-10">
      <motion.span
        animate={{
          scale: [1, 1.15, 1],
          boxShadow: [
            "0 0 0px rgba(198, 28, 255, 0.4)",
            "0 0 8px rgba(200, 0, 255, 0.7)",
            "0 0 0px rgba(153, 0, 255, 0.4)",
          ],
        }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 3,
        }}
        className="bg-purple-500 text-white px-3 py-1 rounded-full font-bold text-xs "
      >
        LIVE
      </motion.span>
    </motion.div>
  );
}

export default LiveBadge;
