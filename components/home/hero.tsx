"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { socialLinks } from "@/data/social";
import { getIconComponent } from "@/lib/icons";

const displayedSkills = [
  "Software Engineer",
  "Full Stack Developer",
  "Systems Thinker",
];

export function Hero() {
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);

  // Parallax effect setup
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, 100]);
  const y2 = useTransform(scrollY, [0, 800], [0, -50]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSkillIndex((prevIndex) => (prevIndex + 1) % displayedSkills.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, x: 100, scale: 0.8 },
    visible: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } 
    },
  };

  return (
    <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden py-12">
      {/* Background Decorative Blob */}
      <div className="absolute top-1/4 -left-20 -z-10 h-72 w-72 rounded-full bg-primary/10 blur-[120px]" />
      
      <div className="container mx-auto px-4 md:px-6">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]"
        >
          {/* Content Side */}
          <motion.div className="flex flex-col justify-center space-y-6" style={{ y: y1 }}>
            <div className="space-y-4">
              <motion.div variants={itemVariants}>
                <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  Available for new opportunities
                </span>
                <h1 className="mt-4 text-4xl font-bold tracking-tighter sm:text-6xl xl:text-7xl/none">
                  Hi, I&apos;m <span className="text-primary">Wada Gift</span>
                </h1>
              </motion.div>

              <motion.div variants={itemVariants} className="h-12">
                <div className="relative flex h-full items-center overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.h2
                      key={displayedSkills[currentSkillIndex]}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -20, opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="text-2xl font-semibold text-muted-foreground sm:text-3xl"
                    >
                      {displayedSkills[currentSkillIndex]}
                    </motion.h2>
                  </AnimatePresence>
                </div>
              </motion.div>

              <motion.p
                variants={itemVariants}
                className="max-w-[600px] text-lg text-muted-foreground md:text-xl leading-relaxed"
              >
                Full-Stack Software Engineer specializing in the MERN stack with 5+ years experience, 
                building high-performance web applications with clean architecture and scalable systems.
              </motion.p>
            </div>

            {/* Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="h-12 px-8 text-md group">
                <Link href="/#projects">
                  View My Work
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="h-12 px-8 text-md" asChild>
                <a href="/resume.pdf" download="Wada_Gift_Resume.pdf" target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-4 w-4" />
                  Resume
                </a>
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants} className="flex gap-4 pt-4">
              {socialLinks.map((social) => (
                <motion.div
                  key={social.id}
                  whileHover={{ y: -5, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Button
                    variant="ghost"
                    size="icon"
                    asChild
                    className="h-11 w-11 rounded-full border border-border bg-background/50 backdrop-blur-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                      {getIconComponent(social.icon)}
                    </a>
                  </Button>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Image Side */}
          <motion.div
            variants={imageVariants}
            className="relative flex items-center justify-center"
            style={{ y: y2 }}
          >
            {/* Animated Ring behind the image */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -z-10 h-[110%] w-[110%] rounded-full border border-dashed border-primary/30"
            />
            
            <motion.div 
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative aspect-square w-full max-w-md overflow-hidden rounded-2xl "
            >
              <div className="absolute inset-0  rounded-full" />
              <Image
                src="/images/ogtech.png"
                alt="Wada Gift"
                fill
                className="object-cover transition-transform duration-500 hover:scale-100 rounded-full"
                priority
                sizes="(max-width: 768px) 100vw, 500px"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}