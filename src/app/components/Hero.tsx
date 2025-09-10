"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="space-y-6"
      >
        <Image
          src="/me.jpg" // 👈 replace with your photo
          alt="Afsal Fouzan"
          width={120}
          height={120}
          className="rounded-full border border-gray-300 dark:border-gray-700"
        />
        <h1 className="text-4xl font-bold text-foreground">
          Hi, I’m Afsal Fouzan
        </h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Software Development Engineer | Full-Stack Web Developer | React.js, Next.js, Node.js | Building High-Performance & Scalable Web Apps
        </p>
        <div className="flex gap-4 justify-center">
          <a
            href="#projects"
            className="px-6 py-2 rounded-md bg-foreground text-background hover:opacity-80 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-2 rounded-md border border-foreground hover:bg-foreground hover:text-background transition"
          >
            Hire Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}
