import React, { forwardRef } from "react";
import * as motion from "motion/react-client";

interface EntryProps {
  value: string | number;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  placeholder?: string;
  onFinish?: () => void;
  onFocus?: () => void;
  className?: string;
}

const Entry = forwardRef<HTMLInputElement, EntryProps>((props, ref) => {
  const { value, setValue, placeholder, onFinish, onFocus, className } = props;
  return (
    <motion.input
      ref={ref}
      placeholder={placeholder}
      value={value}
      onFocus={onFocus}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
        setValue(e.target.value)
      }
      onBlur={onFinish}
      whileFocus={{
        borderRadius: "6px",
        backgroundColor: "var(--color-slate-100)",
        color: "#000000",
        scale: 1.02,
      }}
      initial={{
        borderRadius: "50px",
        color: "#90a1b9",
      }}
      className={"bg-slate-200 p-5 px-8 outline-0 " + className}
      type="text"
    ></motion.input>
  );
});
Entry.displayName = "Entry";
export default Entry;
