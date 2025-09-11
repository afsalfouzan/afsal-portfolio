"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  const navLinks = [
    { href: "#about", src: "/images/gmail.svg" },
    { href: "#skills", src: "/images/github.svg" },
    { href: "#projects", src: "/images/linkedin.svg" },
  ];

  // Variants for framer-motion
  const imageVariants = {
    hidden: { opacity: 0, x: 100 }, // start off-screen right
    visible: { opacity: 1, x: 0 },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 80 }, // start off-screen bottom
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="min-h-screen flex flex-col justify-end items-end text-center relative">
      {/* Portrait Image */}
      <motion.div
        variants={imageVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 1, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <Image
          src="/images/portrait.png"
          alt="Portrait"
          fill
          priority
          className="object-contain object-center"
        />
      </motion.div>

      {/* Overlay + Content */}
      <motion.div
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        className="pb-24 w-full px-10 relative z-10"
      >
        <div className="absolute right-0 left-0 bg-black w-full h-full opacity-50 -skew-y-12 backdrop-blur-md" />
        <div className="relative flex items-center justify-between w-full">
          {/* Text */}
          <div className="text-white pt-14 text-start">
            <p className="text-xl font-bold tracking-wider">Hi, I am</p>
            <h1 className="text-3xl font-bold tracking-wider">Afsal Fouzan</h1>
            <h2 className="text-xs font-extrabold mt-1 tracking-wider">
              Frontend Developer
            </h2>
          </div>

          {/* Social Icons */}
          <nav className="flex flex-col gap-7 items-center justify-center">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.2, duration: 0.5 }}
              >
                <Image
                  src={link.src}
                  alt={link.href}
                  width={24}
                  height={24}
                  className="hover:opacity-70 transition-opacity"
                />
              </motion.a>
            ))}
          </nav>
        </div>
      </motion.div>
    </section>
  );
}
