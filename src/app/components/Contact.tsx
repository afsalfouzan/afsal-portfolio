"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { motion } from "framer-motion";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";

type FormValues = {
    name: string;
    email: string;
    message: string;
};

export default function Contact() {
    const { executeRecaptcha } = useGoogleReCaptcha();
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<FormValues>();
    const [status, setStatus] = useState<
        "idle" | "sending" | "success" | "error"
    >("idle");

    async function onSubmit(data: FormValues) {
        if (!executeRecaptcha) {
            setStatus("error");
            return;
        }

        setStatus("sending");
        try {
            // ✅ Generate token from reCAPTCHA v3
            const token = await executeRecaptcha("contact_form");

            const res = await fetch("/api/sendEmail", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...data, token }),
            });

            if (res.ok) {
                setStatus("success");
                reset();
            } else {
                setStatus("error");
            }
        } catch (err) {
            setStatus("error");
        }
    }
    return (
        <motion.section
            id="contact"
            className="py-20 px-6 max-w-2xl mx-auto text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <motion.h2
                className="text-3xl font-bold mb-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.5 }}
            >
                Let’s Work Together
            </motion.h2>

            <motion.p
                className="text-muted-foreground mb-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
            >
                Have a project in mind? Drop me a message.
            </motion.p>

            <motion.form
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-4 text-left"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.5 }}
            >
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                >
                    <input
                        {...register("name", { required: "Name is required" })}
                        placeholder="Your name"
                        className="w-full px-4 py-3 rounded-md border border-gray-300 dark:border-gray-700 bg-background text-foreground focus:ring-2 focus:ring-foreground outline-none"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.name.message}
                        </p>
                    )}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                >
                    <input
                        {...register("email", {
                            required: "Email is required",
                            pattern: {
                                value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                                message: "Invalid email address",
                            },
                        })}
                        placeholder="Your email"
                        type="email"
                        className="w-full px-4 py-3 rounded-md border border-gray-300 dark:border-gray-700 bg-background text-foreground focus:ring-2 focus:ring-foreground outline-none"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email.message}
                        </p>
                    )}
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.9, duration: 0.5 }}
                >
                    <textarea
                        {...register("message", {
                            required: "Message is required",
                            minLength: {
                                value: 10,
                                message: "Message should be at least 10 characters",
                            },
                        })}
                        placeholder="Your message"
                        rows={5}
                        className="w-full px-4 py-3 rounded-md border border-gray-300 dark:border-gray-700 bg-background text-foreground focus:ring-2 focus:ring-foreground outline-none"
                    />
                    {errors.message && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.message.message}
                        </p>
                    )}
                </motion.div>

                <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    className="w-full px-6 py-3 rounded-md bg-foreground text-background font-medium hover:opacity-90 transition disabled:opacity-50"
                    whileTap={{ scale: 0.97 }}
                >
                    {status === "sending" ? "Sending..." : "Send Message"}
                </motion.button>

                {status === "success" && (
                    <motion.p
                        className="text-green-500 text-sm mt-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        ✅ Message sent — I’ll reply soon.
                    </motion.p>
                )}
                {status === "error" && (
                    <motion.p
                        className="text-red-500 text-sm mt-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        ❌ Failed to send. Try again later.
                    </motion.p>
                )}
            </motion.form>
        </motion.section>
    );
}
