"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Fuel,
  Gauge,
  Search,
  Settings2,
  UserCircle,
  Users,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";

// Extended Car Data
const carsData = [
  {
    id: 1,
    name: "Toyota Corolla 2022",
    brand: "Toyota",
    transmission: "Automatic",
    mileage: "15k km",
    fuel: "Petrol",
    type: "Sedan",
    age: "1 yr",
    capacity: "5 seats",
    price: 50,
    image:
      "https://images.unsplash.com/photo-1626072557464-90403d7885a9?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 2,
    name: "Honda Civic 2021",
    brand: "Honda",
    transmission: "Manual",
    mileage: "20k km",
    fuel: "Diesel",
    type: "Sedan",
    age: "2 yr",
    capacity: "5 seats",
    price: 45,
    image:
      "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 3,
    name: "BMW X5 2023",
    brand: "BMW",
    transmission: "Automatic",
    mileage: "10k km",
    fuel: "Petrol",
    type: "SUV",
    age: "1 yr",
    capacity: "5 seats",
    price: 120,
    image:
      "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 4,
    name: "Mercedes GLC 2022",
    brand: "Mercedes",
    transmission: "Automatic",
    mileage: "8k km",
    fuel: "Diesel",
    type: "SUV",
    age: "1 yr",
    capacity: "5 seats",
    price: 150,
    image:
      "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 5,
    name: "Audi A4 2021",
    brand: "Audi",
    transmission: "Automatic",
    mileage: "18k km",
    fuel: "Petrol",
    type: "Sedan",
    age: "2 yr",
    capacity: "5 seats",
    price: 70,
    image:
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 6,
    name: "Tesla Model S 2023",
    brand: "Tesla",
    transmission: "Automatic",
    mileage: "5k km",
    fuel: "Electric",
    type: "Sedan",
    age: "1 yr",
    capacity: "5 seats",
    price: 180,
    image:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 7,
    name: "Ford Mustang 2022",
    brand: "Ford",
    transmission: "Manual",
    mileage: "12k km",
    fuel: "Petrol",
    type: "Sports",
    age: "1 yr",
    capacity: "4 seats",
    price: 140,
    image:
      "https://images.unsplash.com/photo-1549927681-0b673b8243ab?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 8,
    name: "Mazda CX-5 2023",
    brand: "Mazda",
    transmission: "Automatic",
    mileage: "7k km",
    fuel: "Diesel",
    type: "SUV",
    age: "1 yr",
    capacity: "7 seats",
    price: 85,
    image:
      "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 9,
    name: "Porsche 911 2023",
    brand: "Porsche",
    transmission: "Automatic",
    mileage: "3k km",
    fuel: "Petrol",
    type: "Sports",
    age: "1 yr",
    capacity: "4 seats",
    price: 250,
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 10,
    name: "Range Rover 2023",
    brand: "Land Rover",
    transmission: "Automatic",
    mileage: "9k km",
    fuel: "Diesel",
    type: "SUV",
    age: "1 yr",
    capacity: "7 seats",
    price: 200,
    image:
      "https://images.unsplash.com/photo-1563720223484-21c6c2d3c487?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 11,
    name: "Hyundai Tucson 2022",
    brand: "Hyundai",
    transmission: "Automatic",
    mileage: "16k km",
    fuel: "Petrol",
    type: "SUV",
    age: "1 yr",
    capacity: "5 seats",
    price: 65,
    image:
      "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 12,
    name: "Volkswagen Golf 2021",
    brand: "Volkswagen",
    transmission: "Manual",
    mileage: "22k km",
    fuel: "Diesel",
    type: "Hatchback",
    age: "2 yr",
    capacity: "5 seats",
    price: 55,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 13,
    name: "Nissan Leaf 2023",
    brand: "Nissan",
    transmission: "Automatic",
    mileage: "4k km",
    fuel: "Electric",
    type: "Hatchback",
    age: "1 yr",
    capacity: "5 seats",
    price: 75,
    image:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 14,
    name: "Kia Sportage 2022",
    brand: "Kia",
    transmission: "Automatic",
    mileage: "14k km",
    fuel: "Hybrid",
    type: "SUV",
    age: "1 yr",
    capacity: "5 seats",
    price: 80,
    image:
      "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: 15,
    name: "Subaru Outback 2022",
    brand: "Subaru",
    transmission: "Automatic",
    mileage: "11k km",
    fuel: "Petrol",
    type: "SUV",
    age: "1 yr",
    capacity: "5 seats",
    price: 95,
    image:
      "https://images.unsplash.com/photo-1510797215324-95aa89f43c33?auto=format&fit=crop&w=800&q=80",
  },
];

// Spec Component
const Spec = ({ icon: Icon, text }) => (
  <div className="flex items-center gap-1">
    <Icon className="w-3 h-3 text-cyan-400" />
    <span className="truncate text-xs">{text}</span>
  </div>
);

export default function CarPageSection() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Filter cars by search
  const filteredCars = carsData.filter((car) =>
    car.name.toLowerCase().includes(search.toLowerCase())
  );

  // Pagination
  const totalPages = Math.ceil(filteredCars.length / itemsPerPage);
  const paginatedCars = filteredCars.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePrevious = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* Enhanced Search Bar */}
        <div className="mb-16">
          <div className="max-w-2xl mx-auto relative">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-cyan-400 w-5 h-5" />
              <Input
                placeholder="Search by car name, brand, type or fuel..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-12 pr-28 py-6 bg-slate-800/80 border-slate-700 text-white rounded-2xl focus:border-cyan-500 focus:ring-cyan-500/20 text-lg"
              />
              <Button
                onClick={() => setCurrentPage(1)}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-slate-900 font-bold px-6 py-5 rounded-xl"
              >
                Search
              </Button>
            </div>
            <div className="mt-4 text-center text-slate-400 text-sm">
              Showing {filteredCars.length} cars available for rent
            </div>
          </div>
        </div>

        {/* Cars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {paginatedCars.map((car) => (
            <motion.div
              key={car.id}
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
                    whileHover={{ scale: 1.05 }}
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
                      className="absolute inset-0 bg-gradient-to-t from-cyan-900/30 to-transparent"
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
                      <Spec icon={Settings2} text={car.transmission} />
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
                        backgroundColor: "rgba(15,23,42,0.8)",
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
                            textShadow: "0 0 8px rgba(6, 182, 212, 0.5)",
                          }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          ${car.price}/
                        </motion.span>{" "}
                        Day
                      </p>
                    </motion.div>

                    {/* BUTTON */}
                    <motion.button
                      className="w-full bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700 text-slate-900 font-bold py-3 rounded-2xl transition-all relative overflow-hidden group/btn"
                      whileHover={{
                        scale: 1.05,
                        boxShadow:
                          "0 10px 25px rgba(6, 182, 212, 0.4), 0 0 15px rgba(6, 182, 212, 0.3)",
                      }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <motion.span
                        className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"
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
          ))}
        </div>

        {/* Enhanced Pagination */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-12 pt-8 border-t border-slate-800">
          {/* Results Count */}
          <div className="text-slate-400 text-sm">
            Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
            {Math.min(currentPage * itemsPerPage, filteredCars.length)} of{" "}
            {filteredCars.length} results
          </div>

          {/* Pagination Controls */}
          <div className="flex items-center gap-4">
            {/* Previous Button */}
            <motion.button
              onClick={handlePrevious}
              disabled={currentPage === 1}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
                currentPage === 1
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                  : "bg-slate-800 text-cyan-400 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-cyan-600 hover:text-slate-900"
              }`}
              whileHover={currentPage !== 1 ? { scale: 1.05 } : {}}
              whileTap={currentPage !== 1 ? { scale: 0.95 } : {}}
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
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                if (pageNum < 1 || pageNum > totalPages) return null;

                return (
                  <motion.button
                    key={pageNum}
                    onClick={() => setCurrentPage(pageNum)}
                    className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold transition-all ${
                      currentPage === pageNum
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

              {totalPages > 5 && currentPage < totalPages - 2 && (
                <>
                  <span className="text-slate-500">...</span>
                  <button
                    onClick={() => setCurrentPage(totalPages)}
                    className={`w-10 h-10 flex items-center justify-center rounded-xl font-bold transition-all ${
                      currentPage === totalPages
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
              disabled={currentPage === totalPages}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all ${
                currentPage === totalPages
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed"
                  : "bg-slate-800 text-cyan-400 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-cyan-600 hover:text-slate-900"
              }`}
              whileHover={currentPage !== totalPages ? { scale: 1.05 } : {}}
              whileTap={currentPage !== totalPages ? { scale: 0.95 } : {}}
            >
              Next
              <ChevronRight size={18} />
            </motion.button>
          </div>

          {/* Page Info */}
          <div className="text-slate-400 text-sm">
            Page <span className="text-cyan-400 font-bold">{currentPage}</span>{" "}
            of <span className="font-bold">{totalPages}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
