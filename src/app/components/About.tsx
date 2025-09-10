"use client";
import { motion } from "framer-motion";

export default function About() {
    return (
        <section id="about" className="py-20 px-6 max-w-4xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
            >
                <h2 className="text-3xl font-bold mb-6">About Me</h2>
                <p className="text-muted-foreground leading-relaxed">
                    I’m a Frontend Developer with 3 years of experience specializing in
                    building high-performance, scalable, and modern web applications.
                    Skilled in React.js, Next.js, and Node.js, I create responsive,
                    user-friendly solutions for businesses worldwide.
                </p>
            </motion.div>
        </section>
    );
}
