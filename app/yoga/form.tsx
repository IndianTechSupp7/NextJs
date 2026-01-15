"use client";
import Entry from "@/components/Entry";
import { Variants } from "motion";
import { motion, AnimatePresence } from "motion/react";
import React, { forwardRef, useRef, useState } from "react";

interface EntryProps {
  value: string | number;
  setValue: React.Dispatch<React.SetStateAction<string>>;
  placeholder?: string;
  onFinish?: () => void;
  title?: string;
}

const EntryItemVariants: Variants = {
  initial: {
    y: 20,
    opacity: 0,
  },
  animate: {
    y: 0,
    opacity: 1,
  },
};

function ContactForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordRepeat, setPasswordRepeat] = useState("");
  const [passwordRepeats, setPasswordRepeats] = useState("");

  const [popIndex, setPopIndex] = useState(0);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const incermentIndex = (item: EntryProps, index: number) => {
    if (item.value != "" && index == popIndex) {
      const nextIndex = Math.min(popIndex + 1, components.length);
      setPopIndex(nextIndex);

      setTimeout(() => {
        if (inputRefs.current[nextIndex]) {
          inputRefs.current[nextIndex]?.focus();
        }
      }, 50);
    }
  };

  const components = [
    {
      title: "Enter your email address.",
      value: email, // This will now always use the freshest 'email' value
      setValue: setEmail,
      placeholder: "example@email.com",
    },
    {
      title: "Enter your password.",
      value: password, // This will now always use the freshest 'email' value
      setValue: setPassword,
      placeholder: "Enter your password.",
    },
    {
      title: "Repeat your password.",
      value: passwordRepeat, // This will now always use the freshest 'email' value
      setValue: setPasswordRepeat,
      placeholder: "Repeat your password.",
    },

    // Add more objects here if you want more inputs
  ];

  return (
    <motion.div layout="position" className="flex flex-col gap-10">
      {components.map((item: EntryProps, index) => {
        return (
          popIndex >= index && (
            <AnimatedFormItem
              key={index}
              variants={EntryItemVariants}
              animate="animate"
              initial="initial"
              incermentIndex={() => incermentIndex(item, index)}
              item={item}
              index={index}
              inputRef={(el: HTMLInputElement) =>
                (inputRefs.current[index] = el)
              }
            />
          )
        );
      })}
    </motion.div>
  );
}
interface FormItemProps {
  item: EntryProps;
  incermentIndex: () => void;
  index: number;
  inputRef: (el: HTMLInputElement) => void;
}
const FormItem = forwardRef(
  (
    { item, incermentIndex, index, inputRef }: FormItemProps,
    ref: React.Ref<HTMLDivElement>
  ) => {
    const [active, setActive] = useState(false);
    return (
      <motion.div
        ref={ref}
        layout="position"
        className="flex flex-col relative mx-30"
      >
        <AnimatePresence mode="popLayout">
          {active && (
            <motion.p
              key={index} // Always use keys inside AnimatePresence
              animate={{
                y: -24,
                transition: {
                  duration: 0.3,
                  ease: "easeOut",
                },
              }}
              initial={{
                y: 0,
              }}
              exit={{
                y: 0,
              }}
              className="text-md -z-10 absolute left-10 right-0 p-0 text-slate-300"
            >
              {item.title}
            </motion.p>
          )}
        </AnimatePresence>
        <Entry
          ref={inputRef}
          value={item.value}
          setValue={item.setValue}
          placeholder={item.placeholder}
          onFocus={() => setActive(true)}
          onFinish={() => {
            incermentIndex();
            setActive(false);
          }}
          className="p-0"
        />
      </motion.div>
    );
  }
);
FormItem.displayName = "FormItem";
const AnimatedFormItem = motion.create(FormItem);

export default ContactForm;
