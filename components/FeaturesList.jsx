import { motion } from "motion/react";
import { del } from "motion/react-client";

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
  },
};

function FeaturesList() {
  const features = [
    "Fast",
    "Reliable",
    "Easy to use",
    "Customizable",
    "Secure",
  ];
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-center mt-10"
    >
      {features.map((feature) => (
        <motion.li key={feature} variants={item}>
          {feature}
        </motion.li>
      ))}
    </motion.ul>
  );
}

export default FeaturesList;
