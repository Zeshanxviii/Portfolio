"use client";

import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2
    }
  }
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-stone-100 dark:bg-zinc-900 flex justify-center p-8 font-[family-name:var(--font-poppins)]">
      <motion.div
        className="w-[210mm] min-h-[297mm] bg-white dark:bg-zinc-800 shadow-xl p-[20mm] flex flex-col gap-8 text-zinc-800 dark:text-zinc-100"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >

        {/* Header Section */}
        <motion.header
          className="border-b-2 border-zinc-200 dark:border-zinc-700 pb-6"
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <h1 className="text-5xl font-bold mb-2">My Portfolio</h1>
          <p className="text-xl italic text-zinc-600 dark:text-zinc-300">
            Showcasing Projects & Experience
          </p>
        </motion.header>

        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="flex flex-col gap-8">
          {/* Project Section */}
          <motion.section variants={itemVariants} className="flex flex-col gap-4">
            <h2 className="text-3xl font-semibold border-b border-zinc-100 dark:border-zinc-700 pb-2">
              My Project
            </h2>
            <div className="space-y-4 text-lg leading-relaxed">
              <h3 className="text-2xl font-medium">Project Title</h3>
              <p>
                This is where I will describe my project. It involves innovative solutions
                and creative thinking. I can elaborate on the technologies used, the
                challenges faced, and the outcomes achieved.
              </p>
              <p>
                [Add detailed project description here. Explain the architecture,
                key features, and specific contributions you made.]
              </p>
            </div>
          </motion.section>

          {/* Experience Section */}
          <motion.section variants={itemVariants} className="flex flex-col gap-4">
            <h2 className="text-3xl font-semibold border-b border-zinc-100 dark:border-zinc-700 pb-2">
              Experience
            </h2>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-2xl font-medium">Senior Developer Role</h3>
                  <span className="text-zinc-500 dark:text-zinc-400 italic">2023 - Present</span>
                </div>
                <p className="text-lg font-medium text-zinc-600 dark:text-zinc-300">Tech Company Inc.</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-lg pl-2 marker:text-zinc-400">
                  <li>Led a team of developers to build scalable web applications.</li>
                  <li>Implemented modern CI/CD pipelines improving deployment speed by 40%.</li>
                  <li>Architected key system components using Next.js and React.</li>
                </ul>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between items-baseline">
                  <h3 className="text-2xl font-medium">Software Engineer</h3>
                  <span className="text-zinc-500 dark:text-zinc-400 italic">2021 - 2023</span>
                </div>
                <p className="text-lg font-medium text-zinc-600 dark:text-zinc-300">StartUp Solutions</p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-lg pl-2 marker:text-zinc-400">
                  <li>Developed full-stack features for high-traffic e-commerce platform.</li>
                  <li>Optimized database queries reducing load times by 25%.</li>
                  <li>Collaborated with design team to implement pixel-perfect UIs.</li>
                </ul>
              </div>
            </div>
          </motion.section>

          {/* Footer / Contact */}
          <motion.footer variants={itemVariants} className="mt-auto pt-8 text-center text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-700">
            <p>contact@email.com • (555) 123-4567 • github.com/username</p>
          </motion.footer>
        </motion.div>

      </motion.div>
    </div>
  );
}
