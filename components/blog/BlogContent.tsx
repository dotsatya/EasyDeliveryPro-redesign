"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight, ChevronLeft, ChevronRight } from "pulsoicon-react";
import SpotlightCard from "@/components/SpotlightCard";
import { PageHero } from "@/components/layout/PageHero";
import { BLOG_POSTS } from "@/data/blogs";

const POSTS_PER_PAGE = 6;

export function BlogContent() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(BLOG_POSTS.length / POSTS_PER_PAGE);
  const startIndex = (page - 1) * POSTS_PER_PAGE;
  const currentPosts = BLOG_POSTS.slice(startIndex, startIndex + POSTS_PER_PAGE);

  function goToPage(nextPage: number) {
    setPage(nextPage);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <>
      <PageHero
        breadcrumbLabel="Blog"
        title="Blog"
        subtitle="Our latest blog posts"
      />

      <section className="border-b border-border/70 bg-secondary/40 py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {currentPosts.map((post, idx) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="h-full"
              >
                <Link
                  href={`/blog/${post.id}`}
                  className="group block h-full focus:outline-none"
                >
                  <SpotlightCard
                    theme="light"
                    spotlightColor="rgba(21, 128, 61, 0.14)"
                    className="flex h-full flex-col justify-between rounded-xl p-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 sm:rounded-2xl sm:p-5"
                  >
                    <div>
                      <div className="relative mb-3 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border bg-secondary sm:mb-4 sm:rounded-xl">
                        <Image
                          src={post.image}
                          alt={post.title}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2.5 rounded-[5px] border border-white/35"
                        />
                      </div>

                      <h2 className="line-clamp-2 text-sm font-bold leading-snug text-foreground transition-colors group-hover:text-emerald-800 sm:text-base">
                        {post.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-3 text-xs leading-snug text-muted-foreground sm:mt-2 sm:text-sm sm:leading-relaxed">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 border-t border-border/70 pt-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 sm:mt-4 sm:pt-3 sm:text-xs">
                      <span>Read More</span>
                      <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                    </div>
                  </SpotlightCard>
                </Link>
              </motion.div>
            ))}
          </div>

          {totalPages > 1 && (
            <nav
              aria-label="Blog pagination"
              className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:mt-12"
            >
              <button
                type="button"
                disabled={page === 1}
                onClick={() => goToPage(page - 1)}
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="size-3.5" />
                <span>Previous</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => {
                const active = pageNum === page;
                return (
                  <button
                    key={pageNum}
                    type="button"
                    onClick={() => goToPage(pageNum)}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex size-9 cursor-pointer items-center justify-center rounded-full font-mono text-xs font-bold transition-colors ${
                      active
                        ? "bg-primary text-primary-foreground shadow-xs"
                        : "border border-border bg-card text-foreground hover:bg-secondary"
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => goToPage(page + 1)}
                className="inline-flex h-9 cursor-pointer items-center gap-1 rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span>Next</span>
                <ChevronRight className="size-3.5" />
              </button>
            </nav>
          )}
        </div>
      </section>
    </>
  );
}
