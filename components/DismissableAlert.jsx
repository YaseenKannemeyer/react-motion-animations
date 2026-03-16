import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function DismissableAlert() {
  const [open, setOpen] = useState(false);
  return (
    <div className="">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-fit mx-auto mt-10 flex flex-col items-center justify-center border border-gray-300 px-4 py-2 rounded-md cursor-pointer"
      >
        Toggle alert
      </button>
      <AnimatePresence mode="sync">
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4 w-fit mx-auto flex items-center justify-between gap-4 bg-red-50 border border-red-200 text-red-800 rounded-lg px-4 py-3 shadow-sm "
          >
            This is an animated alert.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default DismissableAlert;
