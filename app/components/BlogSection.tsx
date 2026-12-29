import Link from "next/link";
import Image from "next/image";
import { getBlogs } from "@/app/lib/storage";
import { buttonVariants } from "./ui/button";

export default async function BlogSection() {
  const articles = await getBlogs(3);

  return (
    <section
      id="wawasan"
      className="py-20 md:py-24 bg-[#f8fafc] border-b border-slate-200"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#c2410c]">
              Wawasan Bisnis
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0f172a] tracking-tight mt-2">
              Bacaan ringkas untuk pemilik usaha
            </h2>
            <p className="text-slate-600 text-base mt-2 max-w-xl">
              Tips praktis seputar Google Maps, website, dan promosi online.
            </p>
          </div>

          <Link
            href="/blog"
            className={buttonVariants({ variant: "outline", size: "sm" })}
          >
            Semua Artikel
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {articles.map((item) => {
            const thumbImg = item.thumb || item.thumb_full;
            return (
              <article
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200 flex flex-col justify-between overflow-hidden"
              >
                <div>
                  {thumbImg && (
                    <div className="relative aspect-[16/9] w-full bg-slate-100 border-b border-slate-200">
                      <Image
                        src={thumbImg}
                        alt={item.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        loading="lazy"
                        unoptimized={
                          thumbImg.startsWith("data:") ||
                          thumbImg.startsWith("http")
                        }
                      />
                    </div>
                  )}

                  <div className="p-6 space-y-2.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#c2410c] font-semibold uppercase tracking-wide">
                        {item.category}
                      </span>
                      <span className="text-slate-600">{item.date}</span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      <Link
                        href={`/blog/${item.slug}`}
                        className="hover:text-[#1853a7] transition-colors"
                      >
                        {item.title}
                      </Link>
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                      {item.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-slate-100">
                  <Link
                    href={`/blog/${item.slug}`}
                    className="text-xs font-semibold text-[#1853a7] hover:text-[#c2410c] transition-colors"
                  >
                    Baca artikel
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
