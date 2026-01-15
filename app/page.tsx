import Animation from "@/components/Animation";
import AppeareText from "@/components/AppeareText";
import Btn from "@/components/Btn";
import { animate, delay, Variants } from "motion";
import { AnimatePresence } from "motion/react";
import * as motion from "motion/react-client";
import React from "react";

export default function Home() {
  return (
    <div className="text-2xl text-center bg-bg">
      <div className="w-full">
        <Hero />
        <Contetnt />
      </div>
    </div>
  );
}

const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.1, // Now the parent knows how to space out children
    },
  },
};

const descriptionVariants = {
  initial: {
    y: -30,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      delay: 0.5,
    },
  },
};

const lottieVariants = {
  initial: {
    y: 30,
    opacity: 0,
  },
  exit: {
    y: -30,
  },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.4,
      delay: 0.2,
    },
  },
};

const rightSideLabelVariants = {
  initial: {
    x: 50,
    opacity: 0,
  },
  animate: {
    x: 0,
    opacity: 1,
  },
};

const rightContainerVariants: Variants = {
  animate: {
    transition: {
      staggerChildren: 0.2, // Now the parent knows how to space out children
      delayChildren: 0.3,
    },
  },
};

const Hero = () => {
  return (
    <motion.div
      layoutId="shared-rect"
      className="w-full h-[75vh] bg-secondary flex flex-row items-center justify-between px-20"
    >
      <div className="w-1/3 flex flex-col items-start gap-10 ">
        <motion.h1
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="text-7xl text-left w-8/10 leading-22 font-inria font-bold "
        >
          <AppeareText>Build Healthy</AppeareText>
          <AppeareText>Lifestyle</AppeareText>
          <AppeareText>With Us</AppeareText>
        </motion.h1>
        <motion.div
          animate="animate"
          initial="initial"
          className="text-left text-lg w-7/11 text-tt"
        >
          <AppeareText variants={descriptionVariants}>
            Mindfulness and virtual yoga practice with friends around the world
          </AppeareText>
        </motion.div>
        <Btn text="Get Started" />
      </div>
      <AnimatePresence>
        <AppeareText
          variants={lottieVariants}
          className="fixed left-1/2 top-20 -translate-x-1/2 w-1/3 aspect-square"
        >
          <Animation />
        </AppeareText>
      </AnimatePresence>
      <motion.div
        variants={rightContainerVariants}
        initial="initial"
        animate="animate"
        className="w-[30%] flex flex-col items-start gap-10 "
      >
        <AppeareText
          variants={rightSideLabelVariants}
          className="flex flex-col items-start gap-3 text-left"
        >
          <h2 className=" font-inria font-bold">Yoga & Meditation</h2>
          <p className="text-left text-lg w-7/11 text-tt">
            Mindfulness and virtual yoga practice with friends around the world.
          </p>
        </AppeareText>
        <AppeareText
          variants={rightSideLabelVariants}
          className="flex flex-col items-start gap-3 text-left"
        >
          <h2 className=" font-inria font-bold">Pro Instructor</h2>
          <p className="text-left text-lg w-7/11 text-tt">
            Mindfulness and virtual yoga practice with friends around the world.
          </p>
        </AppeareText>
        <AppeareText
          variants={rightSideLabelVariants}
          className="flex flex-col items-start gap-3 text-left"
        >
          <h2 className=" font-inria font-bold">Quality Contents</h2>
          <p className="text-left text-lg w-7/11 text-tt">
            Mindfulness and virtual yoga practice with friends around the world.
          </p>
        </AppeareText>
      </motion.div>
    </motion.div>
  );
};

const Contetnt = () => {
  return (
    <div className="w-full h-[25vh] flex ">
      <div className="flex-1 h-full flex justify-around items-center">
        <Card
          title="10+ Years"
          description="professional Experience"
          icon={<PalceholderIcon />}
        />
        <Card
          title="120 Trainers"
          description="professional Experience"
          icon={<PalceholderIcon />}
        />
        <Card
          title="365+ Classes"
          description="professional Experience"
          icon={<PalceholderIcon />}
        />
      </div>
      <div className="w-1/3 h-full bg-slate-950 flex flex-col justify-center items-center">
        <h3 className="font-inria text-5xl text-white p-3">122K+</h3>
        <p className="text-white text-sm">Members Worldwide</p>
      </div>
    </div>
  );
};

const Card = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon?: React.ReactNode;
}) => {
  return (
    <div className="flex flex-col items-start gap-4">
      {icon}
      <div className="flex flex-col gap-0 items-start">
        <h3 className="font-inria font-bold p-1">{title}</h3>
        <p className="text-lg text-tt">{description}</p>
      </div>
    </div>
  );
};

const PalceholderIcon = ({ className }: { className?: string }) => {
  return (
    <div
      className={"w-20 aspect-square rounded-full bg-secondary/30 " + className}
    ></div>
  );
};
