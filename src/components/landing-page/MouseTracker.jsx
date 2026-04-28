import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { useEffect, useState } from "react";
import { useSiteColors } from "@/hooks/useSiteColors";

const MouseTracker = () => {
  const [isVisible, setIsVisible] = useState(false);
  const colors = useSiteColors();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth movement for the outer ring
  const cursorX = useSpring(mouseX, { damping: 20, stiffness: 250 });
  const cursorY = useSpring(mouseY, { damping: 20, stiffness: 250 });

  // Faster movement for the inner dot
  const dotX = useSpring(mouseX, { damping: 15, stiffness: 400 });
  const dotY = useSpring(mouseY, { damping: 15, stiffness: 400 });

  useEffect(() => {
    const moveCursor = (e) => {
      if (!isVisible) setIsVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
    };
  }, [isVisible, mouseX, mouseY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 pointer-events-none z-999999 hidden md:block">
          {/* Outer Ring */}
          <motion.div
            className="fixed top-0 left-0 w-10 h-10 border rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
            style={{
              x: cursorX,
              y: cursorY,
              borderColor: `${colors.primary}4D`,
            }}
          />

          {/* Inner Dot */}
          <motion.div
            className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2"
            style={{
              x: dotX,
              y: dotY,
              backgroundColor: colors.primary,
            }}
          />

          {/* Global Spotlight Effect */}
          <motion.div
            className="fixed top-0 left-0 w-[800px] h-[800px] rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 blur-[120px]"
            style={{
              x: mouseX,
              y: mouseY,
              backgroundColor: `${colors.primary}0D`,
            }}
          />
        </div>
      )}
    </AnimatePresence>
  );
};

export default MouseTracker;
