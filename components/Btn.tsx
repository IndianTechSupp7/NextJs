"use client";
import { animate } from "motion";
import { circOut, useMotionValue, useSpring, useTransform } from "motion/react";
import * as motion from "motion/react-client";

function Btn({
  text = "Hello World",
  className = "",
  reversed = 0,
}: {
  text?: string;
  reversed?: number;
  className?: string;
}) {
  const opacity = useMotionValue(reversed);
  const backgroundColor = useTransform(
    opacity,
    [0, 1],
    ["#5b5e12", "rgb(0 0 0 / 0%)"]
  );
  const color = useTransform(opacity, [0, 1], ["#ffffff", "#5b5e12"]);

  return (
    <motion.div
      onMouseEnter={() =>
        animate(opacity, 1 - reversed, { duration: 0.1, ease: "easeOut" })
      }
      onMouseLeave={() =>
        animate(opacity, reversed, { duration: 0.1, ease: "easeOut" })
      }
      style={{
        backgroundColor,
        color,
      }}
      className={
        "p-4 px-12 rounded-full bg-primary text-lg border-2 border-primary select-none cursor-pointer " +
        className
      }
    >
      {text}
    </motion.div>
  );
}

export default Btn;
