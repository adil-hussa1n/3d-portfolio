"use client";
import React from "react";
import { motion } from "motion/react";
import Link from "next/link";
import styles from "./style.module.scss";
import { cn } from "@/lib/utils";
import FunnyThemeToggle from "../theme/funny-theme-toggle";
import MotionToggle from "../motion-toggle";
import { Button } from "../ui/button";
import { config } from "@/data/config";

interface HeaderProps {
  loader?: boolean;
}

const Header = ({ loader }: HeaderProps) => {
  return (
    <motion.header
      className={cn(
        styles.header,
        "transition-colors delay-100 duration-500 ease-in z-[1000] !bg-transparent"
      )}
      initial={{
        y: -80,
      }}
      animate={{
        y: 0,
      }}
      transition={{
        delay: loader ? 3.5 : 0,
        duration: 0.8,
      }}
    >
      <div className={cn(styles.bar, "flex items-center justify-between")}>
        <Link href="/" className="flex items-center justify-center">
          <Button variant={"link"} className="text-md font-semibold tracking-tight hover:no-underline">
            {config.author}
          </Button>
        </Link>

        <div className="flex items-center gap-2">
          <FunnyThemeToggle className="w-6 h-6 mr-2 flex" />
          <MotionToggle />
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
