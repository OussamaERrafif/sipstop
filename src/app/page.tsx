"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { 
  CoffeeIcon, 
  IceCoffeeIcon, 
  SmoothieIcon, 
  WaffleIcon, 
  SparkleIcon,
  HeartIcon,
  LeafIcon,
  ChefHatIcon,
  JuiceIcon,
  StarIcon
} from "@/components/icons";
import Navbar from "@/components/Navbar";

const AnimatedSection = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => {
  const ref = useRef(null);
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0, 100]);

  // Deterministic star positions to avoid hydration errors
  const starPositions = [
    { top: 10, left: 20, duration: 4, delay: 0 },
    { top: 25, left: 80, duration: 5, delay: 0.5 },
    { top: 40, left: 15, duration: 3.5, delay: 1 },
    { top: 55, left: 90, duration: 4.5, delay: 0.3 },
    { top: 70, left: 30, duration: 4, delay: 1.5 },
    { top: 15, left: 60, duration: 5, delay: 0.8 },
    { top: 85, left: 70, duration: 3.5, delay: 0.2 },
    { top: 30, left: 45, duration: 4.5, delay: 1.2 },
    { top: 60, left: 10, duration: 4, delay: 0.6 },
    { top: 20, left: 95, duration: 5, delay: 1.8 },
    { top: 75, left: 55, duration: 3.5, delay: 0.4 },
    { top: 45, left: 75, duration: 4.5, delay: 1 }
  ];

  const categories = [
    {
      icon: CoffeeIcon,
      title: "Hot Drinks",
      description: "Espresso, lattes, cappuccinos, and more warm delights",
      link: "/menu#hot-drinks",
      color: "from-orange-100 to-red-50"
    },
    {
      icon: IceCoffeeIcon,
      title: "Cold Drinks",
      description: "Iced coffee, frappes, and refreshing cold beverages",
      link: "/menu#cold-drinks",
      color: "from-blue-100 to-cyan-50"
    },
    {
      icon: SmoothieIcon,
      title: "Smoothies",
      description: "Superfood blends packed with nutrition and flavor",
      link: "/menu#smoothies",
      color: "from-purple-100 to-pink-50"
    },
    {
      icon: WaffleIcon,
      title: "Waffle Wonders",
      description: "Original, chocolate, and ice cream waffles with toppings",
      link: "/menu#waffles",
      color: "from-yellow-100 to-orange-50"
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <motion.section 
        ref={heroRef}
        style={{ opacity: heroOpacity }}
        className="relative pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1a7f] via-[#1528a5] to-[#2040cf]">
          <div className="absolute inset-0">
            <div className="absolute top-20 left-[5%] sm:left-[10%] w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 bg-white/10 rounded-full blur-3xl animate-float"></div>
            <div className="absolute bottom-20 right-[5%] w-64 h-64 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px] bg-yellow-300/20 rounded-full blur-3xl animate-float-delayed"></div>
            <div className="absolute top-1/3 right-1/4 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 bg-blue-300/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        {/* Floating Stars */}
        {starPositions.map((star, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${star.top}%`,
              left: `${star.left}%`,
            }}
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.2, 0.5, 0.2],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: star.duration,
              repeat: Infinity,
              delay: star.delay,
            }}
          >
            <SparkleIcon className="w-3 h-3 text-white/40" />
          </motion.div>
        ))}
        
        <div className="max-w-7xl mx-auto relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
            <motion.div
              style={{ y: heroY }}
              className="text-white space-y-6 md:space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-sm sm:text-base"
              >
                <SparkleIcon className="w-4 h-4 text-yellow-300" />
                <span className="font-medium">Welcome to Sip Stop</span>
              </motion.div>
              
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold font-poppins leading-[1.05] tracking-tight"
              >
                Your Signature
                <span className="block mt-2 sm:mt-3 bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-100 text-transparent bg-clip-text">
                  Coffee Experience
                </span>
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="text-base sm:text-lg md:text-xl lg:text-2xl text-blue-50/90 font-inter leading-relaxed max-w-2xl"
              >
                From perfectly crafted espresso to refreshing smoothies and delicious waffles - 
                every sip, every bite tells a story of passion and quality.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4 sm:gap-5 pt-2 sm:pt-4"
              >
                <Link
                  href="/menu"
                  className="group bg-white text-[#0a1a7f] px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-yellow-300 transition-all transform hover:scale-105 hover:shadow-2xl text-center inline-flex items-center justify-center gap-3"
                >
                  View Menu
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </Link>
                <a
                  href="#about"
                  className="border-2 border-white/50 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-white/10 hover:border-white backdrop-blur-sm transition-all text-center"
                >
                  Our Story
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 pt-6 sm:pt-8 border-t border-white/20"
              >
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold font-poppins">100+</div>
                  <div className="text-blue-200 text-xs sm:text-sm mt-1">Menu Items</div>
                </div>
                <div className="w-px h-10 sm:h-12 bg-white/30"></div>
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold font-poppins">Fresh</div>
                  <div className="text-blue-200 text-xs sm:text-sm mt-1">Daily</div>
                </div>
                <div className="w-px h-10 sm:h-12 bg-white/30"></div>
                <div>
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold font-poppins">Premium</div>
                  <div className="text-blue-200 text-xs sm:text-sm mt-1">Quality</div>
                </div>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="relative"
            >
              <div className="relative w-full aspect-square max-w-xl mx-auto lg:max-w-none">
                {/* Drink Images Showcase */}
                <div className="absolute inset-0 grid grid-cols-2 gap-3 sm:gap-4">
                  {/* Top Left - Coffee */}
                  <motion.div
                    animate={{ y: [-8, 8, -8], rotate: [-2, 2, -2] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-amber-500/10"></div>
                    <Image
                      src="/cupofcoffee.png"
                      alt="Cup of Coffee"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <p className="text-white font-bold text-sm">Hot Drinks</p>
                    </div>
                  </motion.div>

                  {/* Top Right - Matcha Strawberry */}
                  <motion.div
                    animate={{ y: [8, -8, 8], rotate: [2, -2, 2] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                    className="relative bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-green-500/20 to-pink-500/10"></div>
                    <Image
                      src="/matchatrawberrystyle.png"
                      alt="Matcha Strawberry"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                      <p className="text-white font-bold text-sm">Signature</p>
                    </div>
                  </motion.div>

                  {/* Bottom Spanning - Berry Hibiscus */}
                  <motion.div
                    animate={{ y: [-6, 6, -6] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="relative col-span-2 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 shadow-2xl overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/10"></div>
                    <Image
                      src="/BerryHibiscus.png"
                      alt="Berry Hibiscus"
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
                      <p className="text-white font-bold text-lg mb-1">Refreshing Smoothies</p>
                      <p className="text-white/80 text-sm">Handcrafted with Love</p>
                    </div>
                  </motion.div>
                </div>
                
                {/* Floating Badge 1 */}
                <motion.div
                  animate={{ y: [-12, 12, -12] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 bg-yellow-300 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl z-10"
                >
                  <SparkleIcon className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-[#0a1a7f]" />
                </motion.div>
                
                {/* Floating Badge 2 */}
                <motion.div
                  animate={{ y: [12, -12, 12] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl z-10"
                >
                  <div className="text-[#0a1a7f] font-bold text-sm sm:text-lg md:text-xl font-poppins whitespace-nowrap">Fresh Daily</div>
                </motion.div>

                {/* Feature Icons */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.8, duration: 0.5 }}
                    className="bg-white/95 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 shadow-2xl flex gap-2 sm:gap-3"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#0a1a7f] flex items-center justify-center">
                      <HeartIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-green-600 flex items-center justify-center">
                      <LeafIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                    </div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-yellow-400 flex items-center justify-center">
                      <ChefHatIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#0a1a7f]" />
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Categories Section */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white relative">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-12 sm:mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 bg-[#0a1a7f]/5 px-4 sm:px-5 py-2 rounded-full mb-4 sm:mb-6">
              <div className="w-2 h-2 rounded-full bg-[#0a1a7f]"></div>
              <span className="text-[#0a1a7f] font-semibold text-xs sm:text-sm uppercase tracking-wider">Our Menu</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 font-poppins px-4">
              Explore Our Selection
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 font-inter max-w-2xl mx-auto px-4">
              Discover handcrafted beverages and delicious treats made with passion
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {categories.map((category, index) => (
              <AnimatedSection key={category.title}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="group relative h-full"
                >
                  <Link href={category.link} className="block h-full">
                    <div className={`relative bg-gradient-to-br ${category.color} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent group-hover:border-[#0a1a7f]/20 overflow-hidden h-full flex flex-col`}>
                      {/* Background Pattern */}
                      <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                        <category.icon className="w-full h-full text-[#0a1a7f]" />
                      </div>
                      
                      <div className="relative flex flex-col flex-grow">
                        <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-6 w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                          <category.icon className="w-12 h-12 text-[#0a1a7f]" />
                        </div>
                        
                        <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins">
                          {category.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4 flex-grow">
                          {category.description}
                        </p>
                        
                        <div className="flex items-center gap-2 text-[#0a1a7f] font-semibold group-hover:gap-3 transition-all mt-auto">
                          <span>Explore</span>
                          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Drinks Showcase */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-[#0a1a7f]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-yellow-300/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <AnimatedSection className="text-center mb-12 sm:mb-16 md:mb-20">
            <div className="inline-flex items-center gap-2 bg-[#0a1a7f]/5 px-4 sm:px-5 py-2 rounded-full mb-4 sm:mb-6">
              <SparkleIcon className="w-4 h-4 text-[#0a1a7f]" />
              <span className="text-[#0a1a7f] font-semibold text-xs sm:text-sm uppercase tracking-wider">Featured Drinks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 font-poppins px-4">
              Customer Favorites
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 font-inter max-w-2xl mx-auto px-4">
              Experience our most loved creations, crafted to perfection
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Coffee Drink */}
            <AnimatedSection className="h-full">
              <motion.div
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-gradient-to-br from-orange-50 to-amber-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all h-full flex flex-col"
              >
                <div className="relative h-80 overflow-hidden flex-shrink-0">
                  <Image
                    src="/cupofcoffee.png"
                    alt="Premium Coffee"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                    <div className="flex items-center gap-2">
                      <StarIcon className="w-4 h-4 text-yellow-400" filled />
                      <span className="font-bold text-sm">Bestseller</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <CoffeeIcon className="w-6 h-6 text-[#0a1a7f]" />
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Hot Drinks</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins">
                    Premium Coffee
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    Rich, aromatic espresso crafted from premium beans. The perfect way to start your day.
                  </p>
                  <Link 
                    href="/menu#hot-drinks"
                    className="inline-flex items-center gap-2 text-[#0a1a7f] font-semibold group-hover:gap-3 transition-all mt-auto"
                  >
                    <span>Explore Hot Drinks</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* Matcha Strawberry */}
            <AnimatedSection className="h-full">
              <motion.div
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-gradient-to-br from-green-50 to-pink-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all h-full flex flex-col"
              >
                <div className="relative h-80 overflow-hidden flex-shrink-0">
                  <Image
                    src="/matchatrawberrystyle.png"
                    alt="Matcha Strawberry"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                    <div className="flex items-center gap-2">
                      <SparkleIcon className="w-4 h-4 text-pink-500" />
                      <span className="font-bold text-sm">Signature</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <SmoothieIcon className="w-6 h-6 text-green-600" />
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Signature Blend</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins">
                    Matcha Strawberry
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    A unique fusion of premium matcha and fresh strawberries. Our exclusive creation.
                  </p>
                  <Link 
                    href="/menu#signature"
                    className="inline-flex items-center gap-2 text-green-600 font-semibold group-hover:gap-3 transition-all mt-auto"
                  >
                    <span>View Signatures</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* Berry Hibiscus */}
            <AnimatedSection className="h-full">
              <motion.div
                whileHover={{ y: -12 }}
                transition={{ duration: 0.3 }}
                className="group relative bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all h-full flex flex-col"
              >
                <div className="relative h-80 overflow-hidden flex-shrink-0">
                  <Image
                    src="/BerryHibiscus.png"
                    alt="Berry Hibiscus Bliss"
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                  
                  {/* Floating Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                    <div className="flex items-center gap-2">
                      <HeartIcon className="w-4 h-4 text-pink-500" />
                      <span className="font-bold text-sm">Popular</span>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 mb-3">
                    <JuiceIcon className="w-6 h-6 text-pink-600" />
                    <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Refreshers</span>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3 font-poppins">
                    Berry Hibiscus Bliss
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                    Refreshing blend of berries and hibiscus. Light, fruity, and perfectly balanced.
                  </p>
                  <Link 
                    href="/menu#smoothies"
                    className="inline-flex items-center gap-2 text-pink-600 font-semibold group-hover:gap-3 transition-all mt-auto"
                  >
                    <span>Explore Refreshers</span>
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Signature Section */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-[#0a1a7f] text-white relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-64 h-64 sm:w-96 sm:h-96 md:w-[500px] md:h-[500px] bg-yellow-300/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 sm:w-[400px] sm:h-[400px] md:w-[600px] md:h-[600px] bg-blue-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
            <AnimatedSection>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 px-4 sm:px-5 py-2 rounded-full mb-6 sm:mb-8 text-sm sm:text-base">
                <StarIcon className="w-4 h-4 text-yellow-300" filled />
                <span className="font-medium text-xs sm:text-sm uppercase tracking-wider">Sip Stop Signature</span>
              </div>
              
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 sm:mb-8 font-poppins leading-tight">
                Signature Blends
              </h2>
              
              <p className="text-base sm:text-lg md:text-xl text-blue-50/90 mb-8 sm:mb-10 font-inter leading-relaxed">
                Our signature blends are crafted with passion and creativity. 
                From Crème de Fraise to Cotton Cloud and Choco Blue Dream - 
                each drink is a masterpiece designed to delight your senses.
              </p>
              
              <div className="space-y-4 sm:space-y-6 mb-8 sm:mb-10">
                {[
                  { icon: SparkleIcon, title: "Unique Flavors", desc: "Creative combinations you won't find anywhere else" },
                  { icon: HeartIcon, title: "Premium Ingredients", desc: "Only the finest quality in every cup" },
                  { icon: ChefHatIcon, title: "Made with Love", desc: "Every drink is handcrafted to perfection" }
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 mt-1">
                      <item.icon className="w-6 h-6 text-yellow-300" />
                    </div>
                    <div>
                      <h4 className="font-bold text-xl mb-1">{item.title}</h4>
                      <p className="text-blue-100/80">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <Link
                href="/menu#signature"
                className="inline-flex items-center gap-3 bg-yellow-300 text-[#0a1a7f] px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-yellow-400 transition-all transform hover:scale-105 hover:shadow-2xl"
              >
                Try Our Signatures
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </AnimatedSection>
            
            <AnimatedSection>
              <div className="grid grid-cols-2 gap-4 sm:gap-6">
                {[
                  { name: "Crème de Fraise", desc: "Strawberry Dreams", color: "from-pink-500/20 to-red-500/20" },
                  { name: "Cotton Cloud", desc: "Sweet & Fluffy", color: "from-blue-400/20 to-purple-400/20" },
                  { name: "Choco Blue Dream", desc: "Rich & Vibrant", color: "from-blue-600/20 to-indigo-600/20" },
                  { name: "Bubblegum", desc: "Fun & Nostalgic", color: "from-pink-400/20 to-purple-500/20" }
                ].map((item, index) => (
                  <motion.div
                    key={item.name}
                    whileHover={{ scale: 1.05, rotate: 2 }}
                    transition={{ duration: 0.3 }}
                    className={`bg-gradient-to-br ${item.color} backdrop-blur-xl rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all shadow-xl`}
                  >
                    <div className="text-center">
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-4">
                        <SmoothieIcon className="w-8 h-8 text-white" />
                      </div>
                      <h4 className="font-bold text-xl mb-2">{item.name}</h4>
                      <p className="text-sm text-blue-100">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <AnimatedSection className="text-center">
            <div className="inline-flex items-center gap-2 bg-[#0a1a7f]/5 px-4 sm:px-5 py-2 rounded-full mb-4 sm:mb-6">
              <HeartIcon className="w-4 h-4 text-[#0a1a7f]" />
              <span className="text-[#0a1a7f] font-semibold text-xs sm:text-sm uppercase tracking-wider">About Us</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 sm:mb-8 font-poppins px-4">
              Welcome to Sip Stop
            </h2>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-4 sm:mb-6 max-w-3xl mx-auto font-inter leading-relaxed px-4">
              At Sip Stop, we believe that every cup should be an experience. 
              We're more than just a coffee shop - we're a destination for those 
              who appreciate quality, creativity, and the perfect blend of flavors.
            </p>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-12 sm:mb-16 max-w-3xl mx-auto font-inter leading-relaxed px-4">
              From our signature coffee blends to our superfood smoothies, fresh juices, 
              and delightful waffles - we craft each item with passion and dedication.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 mt-12 sm:mt-20">
              {[
                { label: "Menu Items", value: "100+", icon: CoffeeIcon },
                { label: "Daily Ingredients", value: "Fresh", icon: LeafIcon },
                { label: "Quality Coffee", value: "Premium", icon: StarIcon }
              ].map((stat) => (
                <div key={stat.label} className="group">
                  <div className="bg-gradient-to-br from-[#0a1a7f]/5 to-blue-50 rounded-3xl p-8 hover:shadow-xl transition-all">
                    <div className="bg-[#0a1a7f] rounded-2xl w-16 h-16 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                      <stat.icon className="w-8 h-8 text-white" />
                    </div>
                    <div className="text-5xl font-bold text-[#0a1a7f] mb-3 font-poppins">{stat.value}</div>
                    <p className="text-gray-600 font-medium">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 bg-[#0a1a7f]/5 px-4 sm:px-5 py-2 rounded-full mb-4 sm:mb-6">
              <svg className="w-4 h-4 text-[#0a1a7f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="text-[#0a1a7f] font-semibold text-xs sm:text-sm uppercase tracking-wider">Visit Us</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 font-poppins px-4">
              Find Us Here
            </h2>
            
            <p className="text-base sm:text-lg md:text-xl text-gray-600 font-inter max-w-2xl mx-auto px-4">
              Come visit us and experience the perfect blend of quality and taste
            </p>
          </AnimatedSection>

          <AnimatedSection>
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border-2 sm:border-4 border-white">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212.5891746831589!2d-9.515639397945767!3d30.403732029854334!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xdb3c9004e919329%3A0x12912b8e074df9e0!2sSip%20Stop!5e0!3m2!1sen-US!2sus!4v1731177600000!5m2!1sen-US!2sus"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full sm:h-[500px]"
              ></iframe>
              
              {/* Overlay Info Card */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 md:right-auto md:max-w-md">
                <div className="bg-white/95 backdrop-blur-lg rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 shadow-2xl border border-gray-100">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="bg-[#0a1a7f] rounded-lg sm:rounded-xl p-2 sm:p-3 mt-1 flex-shrink-0">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-base sm:text-lg md:text-xl text-gray-900 mb-1 sm:mb-2 font-poppins">Sip Stop Location</h3>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base">Visit us for an unforgettable coffee experience</p>
                      <a
                        href="https://www.google.com/maps/place/Sip+Stop/@30.403732,-9.5156394,19.5z/data=!4m6!3m5!1s0xdb3c9004e919329:0x12912b8e074df9e0!8m2!3d30.4036931!4d-9.515796!16s%2Fg%2F11vy9z51ly?hl=en-US&entry=ttu&g_ep=EgoyMDI1MTEwNC4xIKXMDSoASAFQAw%3D%3D"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#0a1a7f] text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full text-sm sm:text-base font-semibold hover:bg-[#0d20a0] transition-all transform hover:scale-105"
                      >
                        <span>Get Directions</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-yellow-50 via-orange-50 to-blue-50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-[#0a1a7f]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 sm:w-96 sm:h-96 bg-yellow-300/20 rounded-full blur-3xl"></div>
        </div>
        
        <AnimatedSection className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/50 backdrop-blur-sm px-4 sm:px-5 py-2 rounded-full mb-6 sm:mb-8">
            <SparkleIcon className="w-4 h-4 text-[#0a1a7f]" />
            <span className="text-[#0a1a7f] font-semibold text-xs sm:text-sm uppercase tracking-wider">Get Started</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 font-poppins leading-tight px-4">
            Ready to Experience
            <span className="block text-[#0a1a7f]">Sip Stop?</span>
          </h2>
          
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-8 sm:mb-10 font-inter px-4">
            Visit us today and discover your new favorite drink!
          </p>
          
          <Link
            href="/menu"
            className="inline-flex items-center gap-3 bg-[#0a1a7f] text-white px-8 sm:px-10 md:px-12 py-4 sm:py-5 md:py-6 rounded-full font-bold text-base sm:text-lg md:text-xl hover:bg-[#0d20a0] transition-all transform hover:scale-105 shadow-2xl hover:shadow-3xl"
          >
            View Full Menu
            <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </AnimatedSection>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a1a7f] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="relative w-12 h-12">
                  <Image
                    src="/logo.png"
                    alt="Sip Stop Logo"
                    width={48}
                    height={48}
                    className="w-full h-full object-contain brightness-0 invert"
                  />
                </div>
                <span className="text-2xl font-bold font-poppins">Sip Stop</span>
              </div>
              <p className="text-blue-100/80">
                Your signature coffee experience
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 font-poppins">Quick Links</h4>
              <ul className="space-y-3 text-blue-100">
                <li><Link href="/" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Home</Link></li>
                <li><Link href="/menu" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Menu</Link></li>
                <li><Link href="#about" className="hover:text-white transition-colors hover:translate-x-1 inline-block">About</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 font-poppins">Menu</h4>
              <ul className="space-y-3 text-blue-100">
                <li><Link href="/menu#hot-drinks" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Hot Drinks</Link></li>
                <li><Link href="/menu#cold-drinks" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Cold Drinks</Link></li>
                <li><Link href="/menu#smoothies" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Smoothies</Link></li>
                <li><Link href="/menu#waffles" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Waffles</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 font-poppins">Add Milk of Choice</h4>
              <p className="text-blue-100 mb-3">Almond Milk, Oat or Soy</p>
              <p className="text-sm text-blue-200/80 italic leading-relaxed">
                "Choose your base: Almond milk, oat or soy - your smoothie, your rules!"
              </p>
            </div>
          </div>
          
          <div className="border-t border-blue-400/30 pt-8 text-center text-blue-100/60">
            <p>&copy; 2025 Sip Stop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
