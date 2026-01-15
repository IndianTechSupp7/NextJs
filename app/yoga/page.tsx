import React from "react";
import ContactForm from "./form";
import AppeareText from "@/components/AppeareText";
import * as motion from "motion/react-client";
import { delay } from "motion";

const containerVariants = {
  initial: {
    height: "75vh",
  },
  animate: {
    height: "100vh",
    transition: {
      delay: 0.5,
      staggerChildren: 0.1, // Now the parent knows how to space out children
    },
  },
  exit: {
    height: "75vh",
    transition: {
      delay: 0.5,
    },
  },
};

const titleVariants = {
  initial: {
    x: 200,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
  },
};
const focusVariants = {
  initial: {
    y: 30,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.5,
      duration: 0.3,
    },
  },
};

function Yoga() {
  return (
    <div className="w-full h-screen flex">
      <motion.div
        layout="position"
        className="flex-1 flex flex-col justify-center"
      >
        <ContactForm />
      </motion.div>
      <motion.div
        variants={containerVariants}
        initial="initial"
        animate="animate"
        className="relative flex-1 pt-[25vh] flex flex-col text-end items-center title bg-secondary"
      >
        <motion.div
          layoutId="shared-rect"
          className="w-full h-[75vh] bg-secondary absolute -z-10 top-0"
        />
        <AppeareText variants={titleVariants}>{"Let's Get"}</AppeareText>
        <AppeareText variants={titleVariants}>Started</AppeareText>
        <AppeareText variants={titleVariants}>Together</AppeareText>
        <AppeareText
          variants={titleVariants}
          className="text-lg w-2/5 text left-0 pt-10 text-tt font-medium font-ubuntu"
        >
          Register to one of our yoga courses, choose a personal tariner and
          start to make a{" "}
          <AppeareText
            variants={focusVariants}
            className="text-black font-bold font-inria"
          >
            better future
          </AppeareText>{" "}
          with us.
        </AppeareText>
      </motion.div>
    </div>
  );
}

export default Yoga;
