import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function StepSwitcher() {
  const [step, setStep] = useState(1);
  return (
    <div className="flex flex-col mt-10 items-center justify-center ">
      <button
        onClick={() => setStep((s) => (s === 1 ? 2 : 1))}
        className="border border-gray-300 px-5 py-2 rounded-md cursor-pointer"
      >
        Toggle Step
      </button>

      <div className="w-72 h-40 relative">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="absolute mt-5 inset-0 flex items-center justify-center  border border-gray-200 rounded-xl shadow-md text-lg font-semibold"
            >
              Step 1
            </motion.div>
          )}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="absolute mt-5 inset-0 flex items-center justify-center bg-white border border-gray-200 rounded-xl shadow-md text-lg font-semibold text-black"
            >
              Step 2
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default StepSwitcher;
