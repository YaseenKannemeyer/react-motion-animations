import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

function CollapsibleList() {
  const [expanded, setExpanded] = useState(null);
  const items = [1, 2, 3];

  return (
    <div className="mt-10 mb-10 flex flex-col items-center gap-4">
      {items.map((id) => (
        <motion.div
          key={id}
          layout
          onClick={() => setExpanded((prev) => (prev === id ? null : id))}
          className="w-fit bg-white border border-gray-200 rounded-xl shadow-sm px-5 py-4 cursor-pointer "
        >
          <h3 className="text-lg font-semibold text-black">Item {id}</h3>
          {expanded === id && (
            <motion.p layout className="mt-2 text-gray-600">
              This section expands when you click on the item. It will collapse
              if you click on it again or click on another item.
            </motion.p>
          )}
        </motion.div>
      ))}
    </div>
  );
}

export default CollapsibleList;
