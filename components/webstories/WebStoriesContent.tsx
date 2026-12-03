"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowRight } from "pulsoicon-react";
import { PageHero } from "@/components/layout/PageHero";

const WEB_STORIES = [
  {
    title: "What Are The Environmental Benefits Of Organic Agriculture?",
    href: "https://easydeliverypro.com/web-stories/environmental-benefits-of-organic-agriculture/",
    image: "/images/web-stories/story-1.jpg",
  },
  {
    title: "4 Strategies For Growing Your Farm Online",
    href: "https://easydeliverypro.com/web-stories/4-strategies-for-growing-your-farm-online/",
    image: "/images/web-stories/story-2.jpg",
  },
  {
    title: "How Farmer Can Grow Its Average Order Size",
    href: "https://easydeliverypro.com/web-stories/how-a-farm-can-grow-its-average-order-size/",
    image: "/images/web-stories/story-3.jpg",
  },
  {
    title: "Social Media For Farms: 3 Fantastic Benefits",
    href: "https://easydeliverypro.com/web-stories/social-media-for-farms-3-fantastic-benefits/",
    image: "/images/web-stories/story-4.png",
  },
  {
    title: "5 Common Farm Website Mistakes & How To Avoid Them",
    href: "https://easydeliverypro.com/web-stories/4-common-farm-website-mistakes-how-to-avoid-them/",
    image: "/images/web-stories/story-5.jpg",
  },
  {
    title: "Interesting Facts About Farming In America",
    href: "https://easydeliverypro.com/web-stories/interesting-facts-about-farming-in-america/",
    image: "/images/web-stories/story-6.png",
  },
  {
    title: "Interesting Facts About America's Soybeans",
    href: "https://easydeliverypro.com/web-stories/interesting-facts-about-americas-soybeans/",
    image: "/images/web-stories/story-7.jpg",
  },
  {
    title: "Proven Health Benefits Of Pumpkins",
    href: "https://easydeliverypro.com/web-stories/proven-health-benefits-of-pumpkins/",
    image: "/images/web-stories/story-8.jpg",
  },
];

export function WebStoriesContent() {
  return (
    <>
      <PageHero
        breadcrumbLabel="Web Stories"
        title="Latest Web Stories"
        subtitle="Stay updated with us about the latest farm news"
      />

      <section className="border-b border-border/70 bg-secondary/40 py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {WEB_STORIES.map((story, idx) => (
              <motion.a
                key={story.href}
                href={story.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="group block focus:outline-none"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-border bg-secondary shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3 rounded-[6px] border border-white/40"
                  />

                  <div className="absolute inset-x-3 bottom-3 flex flex-col gap-1.5 sm:inset-x-5 sm:bottom-5 sm:gap-2.5">
                    <h2 className="line-clamp-3 text-xs font-bold leading-snug text-white sm:text-lg">
                      {story.title}
                    </h2>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-emerald-300 transition-transform group-hover:translate-x-0.5 sm:gap-1.5 sm:text-xs">
                      <span>Read Story</span>
                      <ArrowRight className="size-3.5" />
                    </span>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
