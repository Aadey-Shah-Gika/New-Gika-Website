"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedGradientTextProps {
    children: React.ReactNode;
    className?: string;
}

export function AnimatedGradientText({ children, className }: AnimatedGradientTextProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={cn("gradient-text", className)}
        >
            {children}
        </motion.div>
    );
}
