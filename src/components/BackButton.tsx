"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LucideIcon, Undo2 } from "lucide-react";
import { ButtonHTMLAttributes } from "react";
import { Button } from "./ui/button";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  title: string;
  className?: string;
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link"
    | null;
  icon?: LucideIcon;
}

export default function BackButton({ icon: Icon = Undo2, ...props }: Props) {
  const router = useRouter();

  return (
    <Button
      className="flex items-center gap-2 p-6 py-7 bg-primary text-primary-foreground
      font-semibold rounded-full hover:bg-primary/90 text-xl
      transition-all duration-300 hover:scale-105 active:scale-95"
      onClick={() => router.back()}
      {...props}
    >
      <Icon className="!size-6" />
      {props.title}
    </Button>
  );
}
