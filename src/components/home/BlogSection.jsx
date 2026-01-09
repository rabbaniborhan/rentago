"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const blogs = [
  {
    id: 1,
    title: "How AI is Changing Car Rentals",
    description:
      "Discover how artificial intelligence is transforming booking systems and customer experience in modern car rental platforms.",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
    badge: "AI",
    date: "Dec 15, 2023",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Why UX Matters in Booking Apps",
    description:
      "A smooth booking experience can increase conversions by 3x. Learn key UX patterns used by top rental apps.",
    image:
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80",
    badge: "UX",
    date: "Dec 10, 2023",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Future of Online Rentals",
    description:
      "From automation to personalization, explore the future trends shaping the online rental industry.",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
    badge: "Trends",
    date: "Dec 5, 2023",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "Sustainable Mobility Solutions",
    description:
      "How electric vehicles and shared mobility are revolutionizing the car rental industry.",
    image:
      "https://images.unsplash.com/photo-1593941707882-a5bba5339fda?auto=format&fit=crop&w=1200&q=80",
    badge: "Eco",
    date: "Nov 28, 2023",
    readTime: "7 min read",
  },
  {
    id: 5,
    title: "Mobile App vs Website",
    description:
      "Comparing user engagement and conversion rates between mobile apps and responsive websites for rentals.",
    image:
      "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=80",
    badge: "Tech",
    date: "Nov 20, 2023",
    readTime: "5 min read",
  },
  {
    id: 6,
    title: "Customer Retention Strategies",
    description:
      "Effective loyalty programs and retention techniques for car rental businesses in competitive markets.",
    image:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
    badge: "Business",
    date: "Nov 15, 2023",
    readTime: "8 min read",
  },
];

const BlogCarousel = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(3);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      slidesToScroll: 1,
      align: "start",
      skipSnaps: false,
    },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth >= 1024) {
        setSlidesToShow(3);
      } else if (window.innerWidth >= 768) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(1);
      }
    };

    updateSlidesToShow();
    window.addEventListener("resize", updateSlidesToShow);
    return () => window.removeEventListener("resize", updateSlidesToShow);
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());

    emblaApi.on("select", onSelect);
    onSelect();

    return () => emblaApi.off("select", onSelect);
  }, [emblaApi]);

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <section className="py-20 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-12 h-0.5 bg-cyan-500"></div>
            <p className="text-cyan-400 font-bold text-xs tracking-widest uppercase">
              Latest Insights
            </p>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-white uppercase mb-4">
            Industry Blogs & Updates
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            Stay updated with the latest trends, technologies, and insights in
            the car rental industry.
          </p>
        </div>

        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {blogs.map((post) => (
                <div
                  key={post.id}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-4 pb-6"
                >
                  <motion.div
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
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 25,
                      }}
                    >
                      {/* Fixed Height Container */}
                      <div className="flex flex-col h-130">
                        {/* Image Section - Fixed Height */}
                        <div className="relative h-52 w-full overflow-hidden shrink-0">
                          <Image
                            src={post.image}
                            alt={post.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />

                          {/* Gradient Overlay */}
                          <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent" />

                          {/* Badge */}
                          <motion.div
                            className="absolute top-4 right-4 bg-linear-to-r from-cyan-500 to-cyan-600 text-slate-900 px-4 py-2 rounded-full text-xs font-bold shadow-lg"
                            initial={{ scale: 0.9, opacity: 0.8 }}
                            whileHover={{
                              scale: 1.1,
                              boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)",
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            {post.badge}
                          </motion.div>

                          {/* Date */}
                          <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full">
                            {post.date}
                          </div>
                        </div>

                        {/* Content Section - Fixed Height with Scrollable Description */}
                        <div className="p-6 flex flex-col grow min-h-0">
                          {/* Meta Info */}
                          <div className="mb-3 flex items-center gap-3 text-slate-400 text-sm">
                            <span className="flex items-center gap-1">
                              <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                              {post.readTime}
                            </span>
                          </div>

                          {/* Title - Fixed Height */}
                          <h3 className="text-xl font-bold text-white mb-4 line-clamp-2 group-hover:text-cyan-300 transition-colors duration-300 min-h-14">
                            {post.title}
                          </h3>

                          {/* Description - Scrollable if needed */}
                          <div className="grow min-h-0 overflow-hidden">
                            <p className="text-slate-400 text-sm leading-relaxed h-full overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-cyan-500/30 scrollbar-track-slate-800">
                              {post.description}
                            </p>
                          </div>

                          {/* Button - Fixed at Bottom */}
                          <motion.button
                            className="flex items-center text-cyan-400 font-semibold hover:text-cyan-300 transition-colors duration-300 group/btn mt-6 pt-6 border-t border-slate-800"
                            whileHover={{ x: 5 }}
                          >
                            Read More
                            <motion.span
                              className="ml-2"
                              animate={{ x: 0 }}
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
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center mt-12 gap-3">
          {Array.from({
            length: Math.ceil(blogs.length / slidesToShow),
          }).map((_, index) => (
            <motion.span
              key={index}
              onClick={() => emblaApi?.scrollTo(index * slidesToShow)}
              className={`transition-all rounded-full cursor-pointer ${
                Math.floor(selectedIndex / slidesToShow) === index
                  ? "bg-linear-to-r from-cyan-500 to-cyan-600 w-8 h-2"
                  : "bg-slate-700 w-2 h-2 opacity-50"
              }`}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.8 }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogCarousel;
