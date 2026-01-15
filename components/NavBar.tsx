"use client";
import { useEffect, useState } from "react";
import * as motion from "motion/react-client";
import Btn from "./Btn";
import { usePathname, useRouter } from "next/navigation";

function NavBar() {
  const router = useRouter();
  const pathname = usePathname();

  const goTo = (path: string) => {
    router.push(path);
  };
  const verifyPath = (path: string) => {
    if (path === pathname) return true;
    return false;
  };
  return (
    <div className="fixed w-full h-10 z-50 flex flex-row justify-between items-center my-7 px-20 select-none">
      <div className="text-3xl text-primary font-sono font-bold">YOOGA</div>
      <motion.div layout className="flex flex-row gap-20">
        <NavLink
          content="Home"
          selected={verifyPath("/")}
          onClick={() => goTo("/")}
        />
        <NavLink
          content="Fitness"
          selected={verifyPath("/fitness")}
          onClick={() => goTo("/fitness")}
        />
        <NavLink
          content="Yoga"
          selected={verifyPath("/yoga")}
          onClick={() => goTo("/yoga")}
        />
        <NavLink
          content="Tutorial"
          selected={verifyPath("/tutorial")}
          onClick={() => goTo("/tutorial")}
        />
        <NavLink
          content="Blog"
          selected={verifyPath("/blog")}
          onClick={() => goTo("/blog")}
        />
      </motion.div>
      <Btn text="Contact" reversed={1} className="py-2 px-8"></Btn>
      {/* <div className="py-2 px-8 border-primary border-2 rounded-full text-primary text-xl font-medium">
        Contact
      </div> */}
    </div>
  );
}

const NavLink = ({
  content,
  selected = false,
  onClick,
}: {
  content: string;
  selected?: boolean;
  onClick?: () => void;
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ letterSpacing: "2px" }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className={
        "relative flex text-center flex-col " +
        (selected ? "text-primary" : "text-fg")
      }
    >
      {content}

      {selected && (
        <motion.span
          layoutId="underline"
          id="underline"
          className="absolute self-center top-4/3 bg-primary rounded-full aspect-square w-1.5"
        />
      )}
    </motion.div>
  );
};

export default NavBar;
