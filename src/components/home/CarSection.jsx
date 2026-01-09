"use client";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Fuel,
  Gauge,
  Settings2,
  UserCircle,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function CarCarousel() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [slidesToShow, setSlidesToShow] = useState(4);

  const CAR_DATA = [
    {
      id: 1,
      name: "Tesla Model S",
      brand: "Tesla",
      image:
        "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Electric",
      capacity: "5 Seats",
      price: 120,
      mileage: "396 mi",
      type: "Sedan",
      age: "2023",
      category: "Electric",
    },
    {
      id: 2,
      name: "Audi A6",
      brand: "Audi",
      image:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Petrol",
      capacity: "5 Seats",
      price: 95,
      mileage: "32 mpg",
      type: "Sedan",
      age: "2022",
      category: "Luxury",
    },
    {
      id: 3,
      name: "BMW X5",
      brand: "BMW",
      image:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Diesel",
      capacity: "7 Seats",
      price: 110,
      mileage: "28 mpg",
      type: "SUV",
      age: "2023",
      category: "SUV",
    },
    {
      id: 4,
      name: "Toyota Corolla",
      brand: "Toyota",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
      transmission: "Manual",
      fuel: "Hybrid",
      capacity: "5 Seats",
      price: 70,
      mileage: "52 mpg",
      type: "Compact",
      age: "2021",
      category: "Economy",
    },
    {
      id: 5,
      name: "Mercedes C-Class",
      brand: "Mercedes",
      image:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Petrol",
      capacity: "5 Seats",
      price: 105,
      mileage: "30 mpg",
      type: "Luxury",
      age: "2023",
      category: "Luxury",
    },
    {
      id: 6,
      name: "Mazda CX-5",
      brand: "Mazda",
      image:
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Diesel",
      capacity: "7 Seats",
      price: 85,
      mileage: "31 mpg",
      type: "SUV",
      age: "2022",
      category: "SUV",
    },
    {
      id: 7,
      name: "Ford Mustang",
      brand: "Ford",
      image:
        "https://images.unsplash.com/photo-1549927681-0b673b8243ab?auto=format&fit=crop&w=1200&q=80",
      transmission: "Manual",
      fuel: "Petrol",
      capacity: "4 Seats",
      price: 130,
      mileage: "22 mpg",
      type: "Sports",
      age: "2023",
      category: "Sports",
    },
    {
      id: 8,
      name: "Lamborghini Huracán",
      brand: "Lamborghini",
      image:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Petrol",
      capacity: "2 Seats",
      price: 250,
      mileage: "15 mpg",
      type: "Supercar",
      age: "2023",
      category: "Sports",
    },
    {
      id: 9,
      name: "Porsche 911",
      brand: "Porsche",
      image:
        "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Petrol",
      capacity: "4 Seats",
      price: 200,
      mileage: "24 mpg",
      type: "Sports",
      age: "2023",
      category: "Sports",
    },
    {
      id: 10,
      name: "Range Rover",
      brand: "Land Rover",
      image:
        "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Diesel",
      capacity: "7 Seats",
      price: 150,
      mileage: "26 mpg",
      type: "SUV",
      age: "2023",
      category: "Luxury",
    },
    {
      id: 11,
      name: "Honda Civic",
      brand: "Honda",
      image:
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Petrol",
      capacity: "5 Seats",
      price: 65,
      mileage: "42 mpg",
      type: "Compact",
      age: "2022",
      category: "Economy",
    },
    {
      id: 12,
      name: "Nissan Leaf",
      brand: "Nissan",
      image:
        "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1200&q=80",
      transmission: "Auto",
      fuel: "Electric",
      capacity: "5 Seats",
      price: 75,
      mileage: "226 mi",
      type: "Hatchback",
      age: "2023",
      category: "Electric",
    },
  ];

  const categories = ["All", "Electric", "SUV", "Luxury", "Sports", "Economy"];

  const filteredCars =
    selectedCategory === "All"
      ? CAR_DATA
      : CAR_DATA.filter((car) => car.category === selectedCategory);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      slidesToScroll: 1,
      align: "start",
      skipSnaps: false,
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth >= 768) {
        setSlidesToShow(4);
      } else if (window.innerWidth >= 640) {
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

  useEffect(() => {
    if (emblaApi) {
      emblaApi.scrollTo(0);
      setSelectedIndex(0);
    }
  }, [selectedCategory, emblaApi]);

  return (
    <section className="bg-slate-900 py-24">
      <div className="max-w-7xl mx-auto px-5">
        {/* ===== SECTION HEADER ===== */}
        <div className="text-center mb-12 px-4">
          <div className="flex items-center justify-center gap-2 mb-2">
            <div className="w-12 h-0.5 bg-cyan-500"></div>
            <p className="text-cyan-400 font-bold text-xs tracking-widest uppercase">
              Checkout Our Cars
            </p>
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-white uppercase">
            Explore Popular Cars
          </h2>
        </div>

        {/* ===== CATEGORY BUTTONS ===== */}
        <div className="flex flex-wrap justify-center gap-3 mb-14 px-4">
          {categories.map((cat, index) => (
            <motion.button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-6 py-2 font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-cyan-500 text-slate-900 hover:bg-cyan-600"
                  : "bg-slate-800 text-white hover:bg-slate-700"
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* ===== CAROUSEL ===== */}
        {filteredCars.length > 0 ? (
          <>
            <div className="relative">
              <div ref={emblaRef} className="overflow-hidden">
                <div className="flex">
                  {filteredCars.map((car) => (
                    <div
                      key={car.id}
                      className="flex-[0_0_100%] min-w-0 sm:flex-[0_0_50%] md:flex-[0_0_25%] px-2"
                    >
                      <motion.div
                        className="h-full"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                      >
                        <motion.div
                          className="overflow-hidden p-0 rounded-3xl bg-slate-800 border border-slate-700 group transition h-full cursor-pointer"
                          whileHover={{
                            y: -10,
                            boxShadow:
                              "0 20px 40px rgba(6, 182, 212, 0.3), 0 0 20px rgba(6, 182, 212, 0.2)",
                            borderColor: "#06b6d4",
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 25,
                          }}
                        >
                          <div className="p-0">
                            {/* IMAGE */}
                            <motion.div
                              className="relative h-48 w-full overflow-hidden"
                              whileHover={{
                                scale: 1.05,
                              }}
                              transition={{ duration: 0.4 }}
                            >
                              <Image
                                src={car.image}
                                alt={car.name}
                                fill
                                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 25vw"
                                className="object-cover transition-transform duration-500"
                              />

                              {/* BRAND BADGE */}
                              <motion.div
                                className="absolute bottom-0 left-0 bg-cyan-500 text-slate-900 text-[10px] font-bold px-5 py-1.5 rounded-tr-xl"
                                whileHover={{
                                  backgroundColor: "#0e7490",
                                  scale: 1.05,
                                }}
                                transition={{ duration: 0.3 }}
                              >
                                {car.brand}
                              </motion.div>

                              {/* HOVER OVERLAY */}
                              <motion.div
                                className="absolute inset-0 bg-linear-to-t from-cyan-900/30 to-transparent"
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 0.3 }}
                                transition={{ duration: 0.3 }}
                              />
                            </motion.div>

                            {/* DETAILS */}
                            <div className="p-4">
                              <h3 className="font-bold text-lg text-white mb-4 line-clamp-1">
                                {car.name}
                              </h3>

                              {/* SPECS */}
                              <div className="grid grid-cols-3 gap-y-3 text-[11px] font-medium text-slate-400 mb-4 border-b border-slate-700 pb-4">
                                <Spec
                                  icon={Settings2}
                                  text={car.transmission}
                                />
                                <Spec icon={Gauge} text={car.mileage} />
                                <Spec icon={Fuel} text={car.fuel} />
                                <Spec icon={Settings2} text={car.type} />
                                <Spec icon={UserCircle} text={car.age} />
                                <Spec icon={Users} text={car.capacity} />
                              </div>

                              {/* PRICE */}
                              <motion.div
                                className="bg-slate-900 py-2 text-center rounded-xl mb-3"
                                whileHover={{
                                  backgroundColor: "rgba(15, 23, 42, 0.8)",
                                  scale: 1.02,
                                }}
                                transition={{ duration: 0.3 }}
                              >
                                <p className="text-sm font-medium text-slate-400">
                                  Starting From{" "}
                                  <motion.span
                                    className="text-cyan-500 font-bold text-base inline-block"
                                    whileHover={{
                                      scale: 1.1,
                                      textShadow:
                                        "0 0 8px rgba(6, 182, 212, 0.5)",
                                    }}
                                    transition={{
                                      type: "spring",
                                      stiffness: 300,
                                    }}
                                  >
                                    ${car.price}/
                                  </motion.span>{" "}
                                  Day
                                </p>
                              </motion.div>

                              {/* BUTTON */}
                              <motion.button
                                className="w-full bg-linear-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-slate-900 font-bold py-3 rounded-2xl transition-all relative overflow-hidden group/btn"
                                whileHover={{
                                  scale: 1.05,
                                  boxShadow:
                                    "0 10px 25px rgba(6, 182, 212, 0.4), 0 0 15px rgba(6, 182, 212, 0.3)",
                                }}
                                whileTap={{ scale: 0.95 }}
                              >
                                <motion.span
                                  className="absolute inset-0 bg-linear-to-r from-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"
                                  initial={false}
                                />
                                <span className="relative flex items-center justify-center">
                                  Details Now{" "}
                                  <motion.span
                                    whileHover={{ x: 5 }}
                                    transition={{ duration: 0.2 }}
                                  >
                                    <ArrowRight size={18} className="ml-2" />
                                  </motion.span>
                                </span>
                              </motion.button>
                            </div>
                          </div>
                        </motion.div>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CAROUSEL NAVIGATION BUTTONS */}
            </div>

            {/* ===== DOTS ===== */}
            {filteredCars.length > slidesToShow && (
              <div className="flex justify-center mt-10 gap-3">
                {Array.from({
                  length: Math.ceil(filteredCars.length / slidesToShow),
                }).map((_, index) => (
                  <motion.span
                    key={index}
                    onClick={() => emblaApi?.scrollTo(index * slidesToShow)}
                    className={`transition-all rounded-full bg-cyan-400 cursor-pointer ${
                      Math.floor(selectedIndex / slidesToShow) === index
                        ? "w-8 h-2"
                        : "w-2 h-2 opacity-50"
                    }`}
                    whileHover={{ scale: 1.3 }}
                    whileTap={{ scale: 0.8 }}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-400 text-lg">
              No cars found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

function Spec({ icon: Icon, text }) {
  return (
    <motion.div
      className="flex items-center gap-2"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <Icon size={16} className="text-cyan-500" />
      <span className="text-slate-400 text-[11px]">{text}</span>
    </motion.div>
  );
}
