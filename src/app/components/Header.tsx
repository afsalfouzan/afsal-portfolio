"use client"

import { useState } from "react";
import Link from "next/link";
import { Twirl as Hamburger } from "hamburger-react";
import { motion, AnimatePresence } from "framer-motion";

function Header() {

  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <section className='bg-background md:flex items-center justify-end relative'>
      <div className='py-2 md:py-10'>
        <nav className="hidden md:flex space-x-6 items-center gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-white font-bold text-[17px]"
            >
              {link.label}
            </a>
          ))}
          <button className='text-black font-bold text-[15px] bg-white rounded-full py-5 px-8 leading-0'>Contact</button>
        </nav>

        <div className="md:hidden flex justify-end">
          <Hamburger toggled={isOpen} toggle={setIsOpen} size={24} color="currentColor" />
        </div>
        <div className="relative">
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="md:hidden bg-background overflow-hidden"
              >
                <nav className="flex flex-col items-end space-y-4 py-6 absolute inset-0 right-5 z-50">
                  {navLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      className="text-lg text-foreground hover:text-blue-500 transition-colors text-start"
                      onClick={() => setIsOpen(false)}
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

export default Header