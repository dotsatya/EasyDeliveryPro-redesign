"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ChevronDown, List, User } from "pulsoicon-react";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/button";
import { BLOG_POSTS, type BlogPost, type TextSegment } from "@/data/blogs";

function renderSegments(segments: TextSegment[]) {
  return segments.map((seg, idx) => {
    if (typeof seg === "string") {
      return <span key={idx}>{seg}</span>;
    }
    return (
      <a
        key={idx}
        href={seg.href}
        target="_blank"
        rel="noreferrer"
        className="font-medium text-emerald-700 underline underline-offset-4 transition-colors hover:text-emerald-900"
      >
        {seg.label}
      </a>
    );
  });
}

function TableOfContentsCard({
  toc,
}: {
  toc: NonNullable<BlogPost["toc"]>;
}) {
  const [open, setOpen] = useState(true);

  return (
    <div className="rounded-xl border border-border bg-card p-3.5 shadow-xs sm:rounded-2xl sm:p-5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
      >
        <span className="inline-flex items-center gap-2 text-sm font-bold text-foreground sm:text-base">
          <List className="size-4 text-emerald-700" />
          <span>Table of Contents</span>
        </span>
        <ChevronDown
          className={`size-4 text-muted-foreground transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <nav aria-label="Table of Contents" className="mt-3 border-t border-border pt-3">
          <ul className="space-y-1.5 text-xs sm:text-sm">
            {toc.map((item) => (
              <li
                key={item.id}
                className={item.level === 3 ? "pl-4" : ""}
              >
                <a
                  href={`#${item.id}`}
                  className="inline-flex items-baseline gap-1.5 text-muted-foreground transition-colors hover:text-emerald-800"
                >
                  <span className="font-mono text-[11px] font-semibold text-emerald-700">
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}

export function BlogDetailContent({ post }: { post: BlogPost }) {
  const recentPosts = BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3);
  const hasFullContent = Boolean(post.blocks && post.blocks.length > 0);

  return (
    <>
      <PageHero
        breadcrumbLabel="Blog"
        title={post.title}
        subtitle={`Posted on ${post.date} • By ${post.author}`}
      >
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-emerald-800 transition-colors hover:text-emerald-950"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to all blog posts</span>
        </Link>
      </PageHero>

      <section className="border-b border-border/70 bg-secondary/35 py-8 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-10">
            {/* Main Article Column */}
            <article className="rounded-xl border border-border bg-card p-4 shadow-xs sm:rounded-2xl sm:p-8 lg:col-span-8">
              {post.toc && post.toc.length > 0 && (
                <div className="mb-5 lg:hidden">
                  <TableOfContentsCard toc={post.toc} />
                </div>
              )}

              {hasFullContent ? (
                <div className="space-y-4 sm:space-y-5">
                  {post.blocks!.map((block, index) => {
                    if (block.type === "p") {
                      return (
                        <p
                          key={index}
                          className="text-xs leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed"
                        >
                          {renderSegments(block.segments)}
                        </p>
                      );
                    }

                    if (block.type === "h2") {
                      return (
                        <h2
                          key={block.id}
                          id={block.id}
                          className="scroll-mt-24 pt-3 text-lg font-extrabold tracking-tight text-foreground sm:pt-4 sm:text-2xl"
                        >
                          {block.text}
                        </h2>
                      );
                    }

                    if (block.type === "h3") {
                      return (
                        <h3
                          key={block.id}
                          id={block.id}
                          className="scroll-mt-24 pt-2 text-base font-bold tracking-tight text-foreground sm:text-xl"
                        >
                          {block.text}
                        </h3>
                      );
                    }

                    if (block.type === "image") {
                      return (
                        <div
                          key={index}
                          className="relative my-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-secondary sm:my-6"
                        >
                          <Image
                            src={block.src}
                            alt={block.alt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 65vw"
                            className="object-cover"
                          />
                        </div>
                      );
                    }

                    return (
                      <ul
                        key={index}
                        className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed"
                      >
                        {block.items.map((itemSegments, itemIdx) => (
                          <li key={itemIdx}>{renderSegments(itemSegments)}</li>
                        ))}
                      </ul>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-5">
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-border bg-secondary">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 65vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-xs leading-relaxed text-muted-foreground sm:text-base sm:leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Button
                    render={<a href={post.href} target="_blank" rel="noreferrer" />}
                    className="rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90"
                  >
                    <span>Read Full Article on EasyDeliveryPro</span>
                    <ArrowRight className="size-4" />
                  </Button>
                </div>
              )}

              {/* Author & Date Footer */}
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-4 sm:mt-8 sm:pt-5">
                <div className="flex size-9 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                  <User className="size-4" />
                </div>
                <div className="text-xs text-muted-foreground sm:text-sm">
                  <span className="font-semibold text-foreground">{post.author}</span>
                  <span className="mx-2">|</span>
                  <span>{post.date}</span>
                </div>
              </div>
            </article>

            {/* Right Sticky Sidebar: Table of Contents + Recent Posts */}
            <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-4 lg:space-y-6">
              {post.toc && post.toc.length > 0 && (
                <div className="hidden lg:block">
                  <TableOfContentsCard toc={post.toc} />
                </div>
              )}

              <div className="rounded-xl border border-border bg-card p-3.5 shadow-xs sm:rounded-2xl sm:p-5">
                <h3 className="text-sm font-bold text-foreground sm:text-base">
                  Recent Posts
                </h3>
                <div className="mt-3 divide-y divide-border">
                  {recentPosts.map((recent) => (
                    <div key={recent.id} className="py-3 first:pt-1 last:pb-0">
                      <Link
                        href={`/blog/${recent.id}`}
                        className="block text-xs font-bold leading-snug text-foreground transition-colors hover:text-emerald-800 sm:text-sm"
                      >
                        {recent.title}
                      </Link>
                      <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                        {recent.date}
                      </p>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-snug text-muted-foreground">
                        {recent.excerpt}
                      </p>
                      <Link
                        href={`/blog/${recent.id}`}
                        className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 hover:text-emerald-900"
                      >
                        <span>Read More</span>
                        <ArrowRight className="size-3" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
