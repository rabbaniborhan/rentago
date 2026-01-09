"use client";

import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Search } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

/* -------------------- BLOG DATA -------------------- */
const BLOGS = [
  {
    id: 1,
    title: "How AI Is Changing Web Development",
    description:
      "AI is transforming how developers write code, debug faster, and build smarter applications using automation and intelligent tooling.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
    badge: "AI",
    date: "Jan 5, 2026",
    readTime: "5 min read",
    category: "Technology",
  },
  {
    id: 2,
    title: "Next.js Performance Optimization Tips",
    description:
      "Learn advanced techniques to optimize Next.js apps using image optimization, caching, and server components.",
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
    badge: "Next.js",
    date: "Jan 3, 2026",
    readTime: "7 min read",
    category: "Web Development",
  },
  {
    id: 3,
    title: "Why Tailwind CSS Is Loved by Developers",
    description:
      "Tailwind CSS speeds up UI development and keeps designs consistent without writing custom CSS files.",
    image:
      "https://images.unsplash.com/photo-1542831371-d531d36971e6?auto=format&fit=crop&w=800&q=80",
    badge: "CSS",
    date: "Dec 29, 2025",
    readTime: "4 min read",
    category: "Frontend",
  },
  {
    id: 4,
    title: "Building SaaS Products as a Solo Founder",
    description:
      "A practical guide for solo founders to build scalable SaaS products with modern web stacks.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    badge: "Startup",
    date: "Dec 20, 2025",
    readTime: "6 min read",
    category: "Business",
  },
  {
    id: 5,
    title: "MERN Stack Project Structure Best Practices",
    description:
      "Organize your MERN stack projects for scalability, readability, and long-term maintenance.",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    badge: "MERN",
    date: "Dec 15, 2025",
    readTime: "8 min read",
    category: "Backend",
  },
  {
    id: 6,
    title: "The Future of React and Vue.js",
    description:
      "Comparing the latest features and future roadmap of React and Vue.js frameworks.",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=800&q=80",
    badge: "Frameworks",
    date: "Dec 10, 2025",
    readTime: "6 min read",
    category: "Frontend",
  },
  {
    id: 7,
    title: "TypeScript Best Practices for Large Projects",
    description:
      "Learn how to structure and maintain TypeScript codebases for enterprise applications.",
    image:
      "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&w=800&q=80",
    badge: "TypeScript",
    date: "Dec 5, 2025",
    readTime: "7 min read",
    category: "Development",
  },
  {
    id: 8,
    title: "GraphQL vs REST: When to Use Which",
    description:
      "A comprehensive comparison of GraphQL and REST APIs with real-world use cases.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    badge: "API",
    date: "Nov 28, 2025",
    readTime: "5 min read",
    category: "Backend",
  },
  {
    id: 9,
    title: "Mobile App Development Trends 2025",
    description:
      "Explore the latest trends in mobile app development including React Native and Flutter.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80",
    badge: "Mobile",
    date: "Nov 20, 2025",
    readTime: "6 min read",
    category: "Mobile",
  },
  {
    id: 10,
    title: "DevOps Best Practices for Web Applications",
    description:
      "Learn how to implement effective DevOps pipelines for continuous integration and deployment.",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80",
    badge: "DevOps",
    date: "Nov 15, 2025",
    readTime: "8 min read",
    category: "Infrastructure",
  },
  {
    id: 11,
    title: "UI/UX Design Principles for Developers",
    description:
      "Essential UI/UX principles every developer should know to build better user interfaces.",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=800&q=80",
    badge: "Design",
    date: "Nov 10, 2025",
    readTime: "5 min read",
    category: "Design",
  },
  {
    id: 12,
    title: "Web Security Best Practices in 2025",
    description:
      "Learn the latest web security practices to protect your applications from modern threats.",
    image:
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
    badge: "Security",
    date: "Nov 5, 2025",
    readTime: "7 min read",
    category: "Security",
  },
  {
    id: 13,
    title: "Database Optimization Techniques",
    description:
      "Advanced techniques for optimizing database performance and query execution.",
    image:
      "https://images.unsplash.com/photo-1542831371-29d9b5c56078?auto=format&fit=crop&w=800&q=80",
    badge: "Database",
    date: "Oct 30, 2025",
    readTime: "6 min read",
    category: "Database",
  },
  {
    id: 14,
    title: "Progressive Web Apps: The Future",
    description:
      "How PWAs are bridging the gap between web and mobile applications.",
    image:
      "https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?auto=format&fit=crop&w=800&q=80",
    badge: "PWA",
    date: "Oct 25, 2025",
    readTime: "4 min read",
    category: "Mobile",
  },
  {
    id: 15,
    title: "Microservices Architecture Patterns",
    description:
      "Understanding microservices patterns and when to use them in modern applications.",
    image:
      "https://images.unsplash.com/photo-1457305237443-44c3d5a30b89?auto=format&fit=crop&w=800&q=80",
    badge: "Architecture",
    date: "Oct 20, 2025",
    readTime: "9 min read",
    category: "Architecture",
  },
];

/* -------------------- COMPONENT -------------------- */
export default function BlogSectionPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const POSTS_PER_PAGE = 6;

  /* -------- FILTER BLOGS -------- */
  const filteredBlogs = useMemo(() => {
    return BLOGS.filter(
      (post) =>
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.description.toLowerCase().includes(search.toLowerCase()) ||
        post.category.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  /* -------- PAGINATION -------- */
  const totalPages = Math.ceil(filteredBlogs.length / POSTS_PER_PAGE);

  const paginatedBlogs = filteredBlogs.slice(
    (page - 1) * POSTS_PER_PAGE,
    page * POSTS_PER_PAGE
  );

  const handlePrevious = () => {
    if (page > 1) setPage(page - 1);
  };

  const handleNext = () => {
    if (page < totalPages) setPage(page + 1);
  };

  return (
    <section className="py-24 bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-12 h-0.5 bg-cyan-500"></div>
            <p className="text-cyan-400 font-bold text-xs tracking-widest uppercase">
              Latest Articles
            </p>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-white uppercase mb-4">
            Development Blog
          </h2>
        </div>

        {/* ---------------- ENHANCED SEARCH BAR ---------------- */}
        <div className="mb-16">
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by title, description, or category..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full pl-12 pr-28 py-4 bg-slate-900/80 border border-slate-700 text-white rounded-2xl focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 text-base"
              />
              <button
                onClick={() => setPage(1)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-slate-900 font-bold px-6 py-3 rounded-xl transition-all"
              >
                Search
              </button>
            </div>
            <div className="mt-3 text-center text-slate-400 text-sm">
              Showing {filteredBlogs.length} articles{" "}
              {search && "matching your search"}
            </div>
          </div>
        </div>

        {/* ---------------- BLOG GRID ---------------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {paginatedBlogs.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
            >
              <motion.div
                className="border border-slate-800 bg-slate-900 rounded-3xl overflow-hidden group shadow-2xl shadow-black/40 h-full flex flex-col"
                whileHover={{
                  y: -8,
                  boxShadow:
                    "0 25px 50px rgba(6, 182, 212, 0.15), 0 0 25px rgba(6, 182, 212, 0.1)",
                  borderColor: "#06b6d4",
                }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
              >
                <div className="flex flex-col h-full">
                  {/* Image */}
                  <div className="relative h-56 w-full overflow-hidden flex-shrink-0">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

                    <motion.div
                      className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-900 px-4 py-2 rounded-full text-xs font-bold shadow-lg"
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {post.badge}
                    </motion.div>

                    <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm text-xs text-white px-3 py-1.5 rounded-full">
                      {post.date}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-slate-400 text-sm flex items-center gap-1">
                        <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                        {post.readTime}
                      </span>
                      <span className="text-cyan-300 text-xs font-medium bg-slate-800 px-2 py-1 rounded">
                        {post.category}
                      </span>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-4 line-clamp-2 group-hover:text-cyan-300 transition-colors duration-300">
                      {post.title}
                    </h3>

                    <div className="flex-grow min-h-0 overflow-hidden mb-4">
                      <p className="text-slate-400 text-sm leading-relaxed h-full overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-cyan-500/30 scrollbar-track-slate-800">
                        {post.description}
                      </p>
                    </div>

                    <motion.button
                      className="flex items-center text-cyan-400 font-semibold hover:text-cyan-300 transition-colors duration-300 group/btn mt-4 pt-4 border-t border-slate-800"
                      whileHover={{ x: 5 }}
                    >
                      Read More
                      <motion.span
                        className="ml-2"
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ArrowRight size={18} />
                      </motion.span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* ---------------- ENHANCED PAGINATION ---------------- */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-12 pt-8 border-t border-slate-800">
            {/* Results Count */}
            <div className="text-slate-400 text-sm">
              Showing {(page - 1) * POSTS_PER_PAGE + 1} to{" "}
              {Math.min(page * POSTS_PER_PAGE, filteredBlogs.length)} of{" "}
              {filteredBlogs.length} articles
            </div>

            {/* Pagination Controls */}
            <div className="flex items-center gap-4">
              {/* Previous Button */}
              <motion.button
                onClick={handlePrevious}
                disabled={page === 1}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
                  page === 1
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-slate-800 text-cyan-400 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-cyan-600 hover:text-slate-900"
                }`}
                whileHover={page !== 1 ? { scale: 1.05 } : {}}
                whileTap={page !== 1 ? { scale: 0.95 } : {}}
              >
                <ChevronLeft size={18} />
                Previous
              </motion.button>

              {/* Page Numbers */}
              <div className="flex items-center gap-2">
                {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (page <= 3) {
                    pageNum = i + 1;
                  } else if (page >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = page - 2 + i;
                  }

                  if (pageNum < 1 || pageNum > totalPages) return null;

                  return (
                    <motion.button
                      key={pageNum}
                      onClick={() => setPage(pageNum)}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold transition-all ${
                        page === pageNum
                          ? "bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-900"
                          : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                      }`}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      {pageNum}
                    </motion.button>
                  );
                })}

                {totalPages > 5 && page < totalPages - 2 && (
                  <>
                    <span className="text-slate-500">...</span>
                    <button
                      onClick={() => setPage(totalPages)}
                      className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold transition-all ${
                        page === totalPages
                          ? "bg-gradient-to-r from-cyan-500 to-cyan-600 text-slate-900"
                          : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                      }`}
                    >
                      {totalPages}
                    </button>
                  </>
                )}
              </div>

              {/* Next Button */}
              <motion.button
                onClick={handleNext}
                disabled={page === totalPages}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
                  page === totalPages
                    ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                    : "bg-slate-800 text-cyan-400 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-cyan-600 hover:text-slate-900"
                }`}
                whileHover={page !== totalPages ? { scale: 1.05 } : {}}
                whileTap={page !== totalPages ? { scale: 0.95 } : {}}
              >
                Next
                <ChevronRight size={18} />
              </motion.button>
            </div>

            {/* Page Info */}
            <div className="text-slate-400 text-sm">
              Page <span className="text-cyan-400 font-bold">{page}</span> of{" "}
              <span className="font-bold">{totalPages}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
