import { animate, VariantLabels, Variants } from "motion";
import * as motion from "motion/react-client";
import React from "react";

function AppeareText({
  children,
  initial = "initial",
  animate = "animate",
  variants = {
    initial: { x: -200, opacity: 0 },
    animate: { x: 0, opacity: 1 },
  },
  className,
}: {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  animate?: VariantLabels;
  initial?: VariantLabels;
}) {
  return (
    <motion.span
      animate={animate}
      initial={initial}
      className={"inline-block " + className}
      variants={variants}
    >
      {children}
    </motion.span>
  );
}

export default AppeareText;
