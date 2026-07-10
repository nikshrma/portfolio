// PageLoader — elegant entrance animation on first load
// A thin progress line that sweeps across the top, then fades out.

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function PageLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ scaleX: 0, originX: 0 }}
          animate={{ scaleX: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
          className="fixed top-0 left-0 right-0 h-px z-[100] bg-primary"
          style={{ transformOrigin: "left center" }}
        />
      )}
    </AnimatePresence>
  );
}
