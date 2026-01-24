"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
    return (
        <section
            id="about"
            className="py-20 px-4 bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white"
        >
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                {/* 🔵 Left Side – Image */}
                <motion.div
                    initial={{ x: -40, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >
                    <div className="w-72 h-72 relative rounded-lg overflow-hidden shadow-lg shadow-blue-500/20">
                        <Image
                            src="/ApplicationPhoto2.jpeg"
                            alt="Ramesh Nayak Rathlavath"
                            fill
                            className="object-cover"
                        />
                    </div>
                </motion.div>

                {/* 🟢 Right Side – Text */}
                <motion.div
                    initial={{ x: 40, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="space-y-5"
                >
                    <h2 className="text-3xl font-bold text-blue-600 dark:text-indigo-400">
                        About Me
                    </h2>

                    <p className="text-md leading-relaxed">
                        I’m <span className="font-semibold">Ramesh Nayak Rathlavath</span>, an Associate AI Engineer with a passion for building meaningful AI solutions that create real impact. I come from a strong Computer Science background from RGUKT Basar, where I mastered the fundamentals of programming, data structures, and algorithms.
                    </p>

                    <p className="text-md leading-relaxed">
                        My journey began with strong Computer Science fundamentals at RGUKT Basar, but my passion quickly converged on <strong>Artificial Intelligence</strong>. I moved beyond traditional development to specialize in **building Large Language Models from scratch**, designing scalable **RAG pipelines**, and optimizing AI inference.
                    </p>

                    <p className="text-md leading-relaxed">
                        I am currently deeply focused on **Generative AI Engineering**. My recent work involves training custom Transformers (like my **Ego-45M** model), fine-tuning open-source LLMs, and building agentic workflows using **LangChain** and **Vector Databases**.
                    </p>

                    <p className="text-md leading-relaxed">
                        Currently, I’m working at <span className="font-medium text-blue-500 dark:text-indigo-300">Centific</span> on high-impact AI workflows including document processing, vector DB integration, and backend pipelines — preparing myself for the next wave of AI innovation.
                    </p>

                    <p className="text-md leading-relaxed">
                        I’m an enthusiastic learner, passionate team player, and excited about pushing boundaries in the **Generative AI** and **Applied ML** space. Let’s innovate together!
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
