import React, { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Search } from "lucide-react";
import { DOCUMENT_CATEGORIES, documents } from "../data/documents";
import { Link } from "../lib/router";

function CategoryPill({ category }) {
  return (
    <span className="font-mono text-[10.5px] px-2.5 py-0.5 rounded-full bg-[#F2F1EC] border border-[#E5E4DE] text-[#6E6D67] uppercase tracking-wide">
      {category}
    </span>
  );
}

function DocumentDetail({ slug }) {
  const index = documents.findIndex((d) => d.slug === slug);
  const doc = index >= 0 ? documents[index] : null;
  const prevDoc = index > 0 ? documents[index - 1] : null;
  const nextDoc = index >= 0 && index < documents.length - 1 ? documents[index + 1] : null;

  if (!doc) {
    return (
      <div className="space-y-6 animate-mint-fade-up">
        <div className="flex items-center gap-1.5 text-[12.5px] px-1">
          <Link to="/" className="text-[#6E6D67] hover:text-[#141413]">
            Mint
          </Link>
          <span className="text-[#C8C6BE]">/</span>
          <Link to="/docs" className="text-[#6E6D67] hover:text-[#141413]">
            Documents
          </Link>
          <span className="text-[#C8C6BE]">/</span>
          <span className="font-medium text-[#141413]">Not found</span>
        </div>

        <div className="mint-sheet p-8 sm:p-12 max-w-2xl mx-auto text-center space-y-4">
          <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-[#141413]">
            Document not found
          </h1>
          <p className="text-[13.5px] text-[#6E6D67]">
            The article you requested does not exist or may have moved.
          </p>
          <Link
            to="/docs"
            className="mint-press inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#141413] hover:bg-[#2A2A28] text-white text-[13px] font-medium"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Documents</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-mint-fade-up">
      <div className="flex flex-wrap items-center gap-1.5 text-[12.5px] px-1">
        <Link to="/" className="text-[#6E6D67] hover:text-[#141413]">
          Mint
        </Link>
        <span className="text-[#C8C6BE]">/</span>
        <Link to="/docs" className="text-[#6E6D67] hover:text-[#141413]">
          Documents
        </Link>
        <span className="text-[#C8C6BE]">/</span>
        <span className="font-medium text-[#141413] truncate max-w-[320px]">{doc.title}</span>
      </div>

      <article className="mint-sheet p-6 sm:p-12 max-w-3xl mx-auto space-y-8">
        <header className="pb-6 border-b border-[#E8E7E1] space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <CategoryPill category={doc.category} />
            <span className="font-mono text-[11.5px] text-[#8C8B85]">{doc.date}</span>
            <span className="text-[#C8C6BE]">·</span>
            <span className="font-mono text-[11.5px] text-[#8C8B85]">{doc.readTime}</span>
          </div>

          <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-[#141413] leading-[1.15]">
            {doc.title}
          </h1>

          <p className="text-[15px] leading-relaxed text-[#6E6D67]">{doc.summary}</p>

          {doc.tags?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              {doc.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10.5px] px-2 py-0.5 rounded bg-[#F4F3EF] text-[#6E6D67]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="space-y-7">
          {doc.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#141413]">
                {sec.heading}
              </h2>

              {sec.paragraphs?.map((p, idx) => (
                <p key={idx} className="text-[14.5px] leading-relaxed text-[#6E6D67]">
                  {p}
                </p>
              ))}

              {sec.bullets?.length > 0 && (
                <ul className="space-y-2 pl-4 list-disc text-[14px] leading-relaxed text-[#141413] marker:text-[#8C8B85]">
                  {sec.bullets.map((b, idx) => (
                    <li key={idx}>
                      <span className="text-[#6E6D67]">{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.code && (
                <pre className="rounded-xl border border-[#E5E4DE] bg-[#F4F3EF]/60 p-4 font-mono text-[12px] leading-relaxed text-[#141413] overflow-x-auto m-0">
                  {sec.code}
                </pre>
              )}
            </section>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="pt-6 border-t border-[#E8E7E1] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Link
            to="/docs"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#6E6D67] hover:text-[#141413] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Documents</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {prevDoc && (
              <Link
                to={`/docs/${prevDoc.slug}`}
                className="mint-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E5E4DE] bg-white hover:bg-[#F2F1EC] text-[12.5px] text-[#141413]"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#6E6D67]" />
                <span>Previous</span>
              </Link>
            )}
            {nextDoc && (
              <Link
                to={`/docs/${nextDoc.slug}`}
                className="mint-press inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E5E4DE] bg-white hover:bg-[#F2F1EC] text-[12.5px] text-[#141413]"
              >
                <span>Next article</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#6E6D67]" />
              </Link>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export default function DocumentsPage({ slug = null }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return documents.filter((doc) => {
      const catMatch = category === "All" || doc.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q) ||
        doc.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  if (slug) {
    return <DocumentDetail slug={slug} />;
  }

  return (
    <div className="space-y-6 animate-mint-fade-up">
      <div className="flex items-center gap-1.5 text-[12.5px] px-1">
        <Link to="/" className="text-[#6E6D67] hover:text-[#141413]">
          Mint
        </Link>
        <span className="text-[#C8C6BE]">/</span>
        <span className="font-medium text-[#141413]">Documents</span>
      </div>

      <section className="mint-sheet p-6 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E8E7E1]">
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8C8B85]">
              Documents · {documents.length} Articles
            </div>
            <h1 className="text-[28px] sm:text-[34px] font-semibold tracking-[-0.03em] text-[#141413] leading-tight">
              Documents
            </h1>
            <p className="text-[14px] text-[#6E6D67] max-w-2xl">
              Technical reports, VPU 2 architecture notes, and local training guides from Syclient.
            </p>
          </div>
        </div>

        {/* Search & Category Filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1 max-w-sm">
            <Search className="w-3.5 h-3.5 text-[#8C8B85] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles, reports, tags..."
              aria-label="Search documents"
              className="w-full rounded-full bg-[#F4F3EF] border border-[#E5E4DE] focus:border-[#141413] pl-9 pr-4 py-1.5 text-[13px] text-[#141413] placeholder:text-[#8C8B85] outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {DOCUMENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1 rounded-full text-[12px] transition-colors ${
                  category === cat
                    ? "bg-[#141413] text-white font-medium"
                    : "bg-[#F2F1EC] text-[#6E6D67] hover:text-[#141413] border border-[#E5E4DE]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Article Index Rows */}
        {filtered.length === 0 ? (
          <div className="py-12 text-center text-[13.5px] text-[#8C8B85]">
            No matching documents found.
          </div>
        ) : (
          <div className="divide-y divide-[#E8E7E1] border-t border-[#E8E7E1]">
            {filtered.map((doc) => (
              <Link
                key={doc.slug}
                to={`/docs/${doc.slug}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5 px-2 -mx-2 rounded-xl hover:bg-[#F4F3EF]/70 transition-colors group"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#F4F3EF] border border-[#E5E4DE] flex items-center justify-center text-[#6E6D67] group-hover:bg-[#141413] group-hover:text-white group-hover:border-[#141413] transition-colors shrink-0 mt-0.5">
                    <BookOpen className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[15px] font-semibold text-[#141413] leading-snug">
                        {doc.title}
                      </span>
                      <CategoryPill category={doc.category} />
                    </div>
                    <p className="text-[13px] text-[#6E6D67] leading-relaxed">{doc.summary}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 sm:pl-4 pl-12">
                  <span className="font-mono text-[11px] text-[#8C8B85] whitespace-nowrap">
                    {doc.date} · {doc.readTime}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#8C8B85] group-hover:text-[#141413] transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
