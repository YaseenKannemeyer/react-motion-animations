import { motion } from "motion/react";

function DraggableCard() {
  return (
    <div className="flex justify-center mt-10">
      <motion.div
        className="w-30 p-5 rounded-xl bg-white shadow-[0_8px_20px_rgba(0,0,0,0.1)] text-lg font-semibold text-center cursor-grab text-black select-none active:cursor-grabbing"
        drag
        dragConstraints={{ left: -130, right: 130, top: -40, bottom: 40 }}
        dragElastic={0.2}
      >
        Drag me!
      </motion.div>
    </div>
  );
}

export default DraggableCard;
