"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  CoffeeIcon, 
  IceCoffeeIcon, 
  SmoothieIcon, 
  WaffleIcon, 
  SparkleIcon,
  JuiceIcon,
  SandwichIcon,
  YogurtIcon,
  LeafIcon,
  StarIcon
} from "@/components/icons";
import Navbar from "@/components/Navbar";

const MenuSection = ({ 
  id, 
  title, 
  subtitle, 
  icon: Icon, 
  color = "from-[#0a1a7f] to-[#1a2a9f]",
  children 
}: { 
  id: string;
  title: string;
  subtitle?: string;
  icon: any;
  color?: string;
  children: React.ReactNode;
}) => (
  <motion.section
    id={id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="mb-20 scroll-mt-24"
  >
    <div className={`bg-gradient-to-r ${color} rounded-3xl p-8 mb-8 relative overflow-hidden shadow-xl`}>
      {/* Decorative Stars */}
      <div className="absolute top-4 right-8 text-white/30">
        <SparkleIcon className="w-8 h-8" />
      </div>
      <div className="absolute bottom-4 left-12 text-white/20">
        <SparkleIcon className="w-6 h-6" />
      </div>
      <div className="absolute top-1/2 right-1/4 text-white/20">
        <SparkleIcon className="w-5 h-5" />
      </div>
      
      <div className="relative z-10 flex items-center gap-4">
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
          <Icon className="w-10 h-10 text-white" />
        </div>
        <div>
          <h2 className="text-4xl md:text-5xl font-bold text-white font-poppins">{title}</h2>
          {subtitle && <p className="text-white/90 text-lg mt-1">{subtitle}</p>}
        </div>
      </div>
    </div>
    {children}
  </motion.section>
);

const MenuItem = ({ 
  name, 
  price, 
  sizes,
  description,
  badge,
  badgeColor = "bg-yellow-300"
}: { 
  name: string;
  price?: string;
  sizes?: string;
  description?: string;
  badge?: string;
  badgeColor?: string;
}) => (
  <motion.div
    whileHover={{ scale: 1.02, y: -4 }}
    className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all border-2 border-gray-100 hover:border-[#0a1a7f]/20 relative group"
  >
    {badge && (
      <div className={`absolute -top-3 -right-3 ${badgeColor} text-[#0a1a7f] px-4 py-1 rounded-full text-xs font-bold shadow-lg`}>
        {badge}
      </div>
    )}
    <div className="flex justify-between items-start">
      <div className="flex-1">
        <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-[#0a1a7f] transition-colors">
          {name}
        </h3>
        {description && (
          <p className="text-sm text-gray-600 mb-2 leading-relaxed">{description}</p>
        )}
        {sizes && (
          <p className="text-[#0a1a7f] font-semibold">{sizes}</p>
        )}
      </div>
      {price && (
        <div className="ml-4 text-right">
          <span className="text-2xl font-bold text-[#0a1a7f]">{price}</span>
        </div>
      )}
    </div>
  </motion.div>
);

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50/30 via-white to-blue-50/30 relative overflow-hidden">
      {/* Decorative Background Stars */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-[#0a1a7f]/5"
            style={{
              top: `${(i * 17) % 100}%`,
              left: `${(i * 23) % 100}%`,
            }}
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
              opacity: [0.05, 0.1, 0.05]
            }}
            transition={{
              duration: 8 + (i % 3),
              repeat: Infinity,
              delay: i * 0.3
            }}
          >
            <SparkleIcon className="w-8 h-8" />
          </motion.div>
        ))}
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Hero */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative pt-40 pb-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#0a1a7f] via-[#1528a5] to-[#2040cf] overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-[10%] w-96 h-96 bg-white/10 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-[10%] w-[500px] h-[500px] bg-yellow-300/20 rounded-full blur-3xl animate-float-delayed"></div>
        </div>

        {/* Decorative Stars */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/30"
            style={{
              top: `${(i * 13) % 90 + 5}%`,
              left: `${(i * 17) % 90 + 5}%`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.3, 0.6, 0.3],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 3 + (i % 3),
              repeat: Infinity,
              delay: i * 0.2
            }}
          >
            <SparkleIcon className="w-4 h-4" />
          </motion.div>
        ))}
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 px-5 py-2.5 rounded-full mb-8"
          >
            <StarIcon className="w-4 h-4 text-yellow-300" filled />
            <span className="font-medium text-white">Our Complete Menu</span>
          </motion.div>

          <motion.h1 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 font-poppins text-white leading-tight"
          >
            Explore Our Menu
          </motion.h1>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl text-blue-50/90 max-w-2xl mx-auto"
          >
            Handcrafted drinks, delicious treats, and everything in between
          </motion.p>
        </div>
      </motion.section>

      {/* Menu Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        
        {/* Hot Drinks */}
        <MenuSection id="hot-drinks" title="Hot Drink" icon={CoffeeIcon} color="from-orange-600 to-red-600">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <MenuItem name="ESPRESSO" price="18DH" />
            <MenuItem name="AMERICANO" price="18DH" />
            <MenuItem name="CORTADO" price="22DH" />
            <MenuItem name="LATTE" price="20DH" badge="Popular" />
            <MenuItem name="CAPPUCCINO" price="20DH" />
            <MenuItem name="FLAT WHITE" price="26DH" />
            <MenuItem name="CARAMEL LATTE" price="28DH" />
            <MenuItem name="VANILLA LATTE" price="28DH" />
            <MenuItem name="HAZELNUT LATTE" price="28DH" />
            <MenuItem name="MOCHA" price="30DH" />
            <MenuItem name="HOT CHOCOLATE" price="24DH" />
            <MenuItem name="HOT CHOCOLATE FONDUE" price="35DH" badge="Special" badgeColor="bg-pink-400" />
          </div>
        </MenuSection>

        {/* Cold Drinks */}
        <MenuSection id="cold-drinks" title="Cold" icon={IceCoffeeIcon} color="from-cyan-600 to-blue-600">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <MenuItem name="ICED AMERICANO" sizes="18DH / 24DH" />
            <MenuItem name="ICED LATTE" sizes="26DH / 30DH" />
            <MenuItem name="ICED CHOCOLATE" sizes="28DH / 32DH" />
            <MenuItem name="ICED VANILLA LATTE" sizes="30DH / 34DH" />
            <MenuItem name="ICED CARAMEL LATTE" sizes="30DH / 34DH" />
            <MenuItem name="ICED HAZELNUT LATTE" sizes="30DH / 34DH" />
            <MenuItem name="ICED MOCHA" sizes="32DH / 36DH" />
            <MenuItem name="SPANISH LATTE" sizes="32DH / 36DH" badge="Bestseller" />
          </div>
        </MenuSection>

        {/* Frappé Cupid Cream */}
        <MenuSection 
          id="frappe" 
          title="Frappé Cupid Cream" 
          icon={IceCoffeeIcon} 
          color="from-purple-600 to-pink-600"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <MenuItem name="SALTED CARAMEL" sizes="30DH / 42DH" />
            <MenuItem name="LOTUS BISCOFF" sizes="30DH / 42DH" badge="Fan Favorite" badgeColor="bg-amber-400" />
            <MenuItem name="CHOCO SIP" sizes="30DH / 42DH" />
          </div>
        </MenuSection>

        {/* Milkshakes */}
        <MenuSection 
          id="milkshakes" 
          title="Milkshakes" 
          subtitle="Almond Milk, Oat or Soy"
          icon={SmoothieIcon} 
          color="from-pink-600 to-rose-600"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <MenuItem name="VANILLA" price="28DH" />
            <MenuItem name="CHOCOLATE" price="28DH" />
            <MenuItem name="STRAWBERRY" price="28DH" />
            <MenuItem name="OREO" price="30DH" badge="Popular" />
            <MenuItem name="LOTUS" price="32DH" />
          </div>
        </MenuSection>

        {/* Signature Blends */}
        <MenuSection 
          id="signature" 
          title="Sip Stop Signature" 
          icon={StarIcon} 
          color="from-[#0a1a7f] to-[#2040cf]"
        >
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 mb-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "CRÈME DE FRAISE", sizes: "32DH / 40DH", color: "from-pink-100 to-red-50" },
                { name: "CHOCO BLUE DREAM", sizes: "36DH / 48DH", color: "from-blue-100 to-indigo-50" },
                { name: "COTTON CLOUD", sizes: "35DH / 45DH", color: "from-sky-100 to-blue-50" },
                { name: "BUBBLEGUM", sizes: "35DH / 46DH", color: "from-pink-100 to-purple-50" }
              ].map((item) => (
                <motion.div
                  key={item.name}
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  className={`bg-gradient-to-br ${item.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all text-center relative overflow-hidden`}
                >
                  <div className="absolute top-2 right-2 text-[#0a1a7f]/10">
                    <StarIcon className="w-12 h-12" filled />
                  </div>
                  <div className="relative z-10">
                    <div className="w-16 h-16 mx-auto mb-4 bg-white/50 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <SmoothieIcon className="w-8 h-8 text-[#0a1a7f]" />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900 mb-2">{item.name}</h3>
                    <p className="text-[#0a1a7f] font-semibold">{item.sizes}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-2xl p-6 text-center">
            <p className="text-gray-700 font-medium">
              <span className="font-bold text-[#0a1a7f]">ADD</span> ROSE PISTACHIO 
              <span className="ml-4 text-[#0a1a7f] font-bold">36DH / 40DH</span>
            </p>
          </div>
        </MenuSection>

        {/* Waffle Wonders */}
        <MenuSection 
          id="waffles" 
          title="Waffle Wonders" 
          icon={WaffleIcon} 
          color="from-amber-600 to-orange-600"
        >
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {[
              { name: "Original Waffle", price: "16DH", desc: "Includes one syrup", color: "from-yellow-50 to-orange-50" },
              { name: "Chocolate Waffle", price: "18DH", desc: "Includes one syrup", color: "from-amber-50 to-orange-50" },
              { name: "Ice Cream Waffle", price: "22DH", desc: "Includes one syrup", color: "from-orange-50 to-red-50" }
            ].map((waffle) => (
              <motion.div
                key={waffle.name}
                whileHover={{ y: -8 }}
                className={`bg-gradient-to-br ${waffle.color} rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all text-center`}
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-white/70 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <WaffleIcon className="w-10 h-10 text-amber-700" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2 font-poppins">{waffle.name}</h3>
                <p className="text-gray-600 mb-3">{waffle.desc}</p>
                <p className="text-3xl font-bold text-[#0a1a7f]">{waffle.price}</p>
              </motion.div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-3xl p-8 border-2 border-amber-200">
            <h4 className="text-2xl font-bold text-[#0a1a7f] mb-6 text-center font-poppins">TOPPING</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "Nutty", price: "+20DH" },
                { name: "Chocolate Chips", price: "+20DH" },
                { name: "Crispy Oreo", price: "+20DH" },
                { name: "Lotus", price: "+20DH" }
              ].map((topping) => (
                <div key={topping.name} className="bg-white rounded-2xl p-4 text-center shadow-md hover:shadow-lg transition-all">
                  <h5 className="font-bold text-gray-900 mb-1">{topping.name}</h5>
                  <p className="text-[#0a1a7f] font-semibold text-sm">{topping.price}</p>
                </div>
              ))}
            </div>
            <p className="text-center text-sm text-gray-600 mt-6 font-semibold">
              ADD AN EXTRA TOPPING FOR +20DH
            </p>
          </div>
        </MenuSection>

        {/* Savory Slices */}
        <MenuSection 
          id="savory" 
          title="Savory Slices" 
          icon={SandwichIcon} 
          color="from-green-600 to-teal-600"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <MenuItem 
              name="GREEN DUO" 
              price="20DH"
              description="Avocado crackers topped with cream cheese - one with cucumber slices, the other with avocado & chili flakes - light, crispy & crunchy."
              badge="NEW"
              badgeColor="bg-green-400"
            />
            <MenuItem 
              name="TUNA TOASTIE BLISS" 
              price="25DH"
              description="Tuna with mayo, mustard, pickles, and parsley, served on soft, toasted bread for the ultimate comfort sandwich."
              badge="NEW"
              badgeColor="bg-green-400"
            />
            <MenuItem 
              name="CLUB SANDWICH" 
              price="30DH"
              description="A delicious stack of smoked turkey, avocado, cheese, tomato, and lettuce, all stacked together with our signature Sip Stop sauce on soft, toasted bread."
              badge="NEW"
              badgeColor="bg-green-400"
            />
          </div>
        </MenuSection>

        {/* Sweet Parfaits */}
        <MenuSection 
          id="parfaits" 
          title="Sweet & Smooth Parfaits" 
          icon={YogurtIcon} 
          color="from-pink-600 to-fuchsia-600"
        >
          <div className="grid md:grid-cols-2 gap-6">
            <MenuItem 
              name="MANGO YOGURT PARFAIT" 
              price="28DH"
              description="A smooth blend of creamy yogurt, fresh mango purée, and crunchy granola - a tropical creamy treat with a perfect balance of flavors!"
              badge="NEW"
              badgeColor="bg-yellow-400"
            />
            <MenuItem 
              name="BERRY YOGURT PARFAIT" 
              price="28DH"
              description="A refreshing combination of creamy yogurt, tangy berry purée, and crunchy granola - a colorful indulgence!"
              badge="NEW"
              badgeColor="bg-yellow-400"
            />
          </div>
        </MenuSection>

        {/* Matcha Series */}
        <MenuSection 
          id="matcha" 
          title="Matcha Series" 
          icon={LeafIcon} 
          color="from-green-600 to-emerald-600"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <MenuItem name="ICED MATCHA LATTE" price="32DH" />
            <MenuItem name="ICED VANILLA MATCHA LATTE" price="42DH" />
            <MenuItem name="ICED STRAWBERRY MATCHA LATTE" price="48DH" badge="Special" badgeColor="bg-pink-400" />
            <MenuItem name="HOT MACHA" price="32DH" />
          </div>

          <div className="bg-green-50 border-2 border-green-200 rounded-2xl p-6">
            <h4 className="font-bold text-lg text-green-900 mb-3">ADD-ONS</h4>
            <div className="space-y-2 text-gray-700">
              <p>Almond Milk / Oat / Soy <span className="font-bold text-green-700 ml-2">+8DH / +10DH</span></p>
              <p>Extra Syrup <span className="font-bold text-green-700 ml-2">+4DH</span></p>
              <p>Whipped Cream <span className="font-bold text-green-700 ml-2">+5DH</span></p>
            </div>
          </div>
        </MenuSection>

        {/* Freshly Pressed Juice */}
        <MenuSection 
          id="juice" 
          title="Freshly Pressed Juice" 
          icon={JuiceIcon} 
          color="from-lime-600 to-green-600"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <MenuItem name="THE GREEN ONE" sizes="18DH / 25DH / 35DH" />
            <MenuItem name="SUNRISE" sizes="18DH / 25DH / 35DH" />
            <MenuItem name="THE YELLOW ONE" sizes="18DH / 25DH / 35DH" />
            <MenuItem name="BERRY PERFECT" sizes="18DH / 25DH / 35DH" />
            <MenuItem name="PURELY ORANGE" sizes="18DH / 25DH / 35DH" />
          </div>
        </MenuSection>

        {/* Smoothies & Superfood */}
        <MenuSection 
          id="smoothies" 
          title="Smoothies" 
          subtitle="Choose your base: Almond milk, oat or soy - your smoothie, your rules!"
          icon={SmoothieIcon} 
          color="from-purple-600 to-violet-600"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <MenuItem 
              name="TROPICAL PARADISE" 
              sizes="30DH / 43DH"
              description="Mango - Pineapple - Banana"
            />
            <MenuItem 
              name="BERRY BLAST" 
              sizes="30DH / 47DH"
              description="Strawberry - Banana - Blueberries"
            />
            <MenuItem 
              name="PINK PANTHER" 
              sizes="33DH / 46DH"
              description="Strawberry - Raspberry - Banana"
            />
            <MenuItem 
              name="CHOCO FRESH" 
              sizes="30DH / 42DH"
              description="Chocolate - Banana"
            />
          </div>

          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 border-2 border-purple-200">
            <h3 className="text-3xl font-bold text-purple-900 mb-6 text-center font-poppins">Superfood Smoothies</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <MenuItem 
                name="TROPICAL BERRY" 
                sizes="30DH / 47DH"
                description="Strawberry - Banana - Chia seeds - peanut butter - Greek yogurt"
              />
              <MenuItem 
                name="CHOCOLATE BANANA" 
                sizes="30DH / 42DH"
                description="Chocolate - Banana - walnuts - Greek Yogurt"
              />
              <MenuItem 
                name="PINK PUNCH" 
                sizes="38DH / 49DH"
                description="Pineapple - Mango - Berries - Banana - Greek Yogurt"
                badge="Premium"
                badgeColor="bg-pink-400"
              />
            </div>
          </div>
        </MenuSection>

        {/* Refreshers */}
        <MenuSection 
          id="refreshers" 
          title="Refreshers" 
          icon={JuiceIcon} 
          color="from-cyan-600 to-sky-600"
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <MenuItem name="LAGOON" sizes="18DH / 25DH / 33DH" />
            <MenuItem name="BERRY MANGO FUSION" sizes="25DH / 33DH" />
            <MenuItem name="PARADISE PUNCH" sizes="25DH / 33DH" />
            <MenuItem name="HIBISCUS BERRY BLISS" sizes="25DH / 33DH" badge="Popular" />
            <MenuItem name="TROPICAL TWIST" sizes="25DH / 33DH" />
          </div>

          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-3xl p-8 border-2 border-cyan-200">
            <h3 className="text-2xl font-bold text-cyan-900 mb-6 text-center font-poppins">Sip Stop Signature</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <MenuItem 
                name="FIRE & FRUIT" 
                sizes="30DH / 42DH"
                description="*Topped with vanilla ice cream"
                badge="Signature"
                badgeColor="bg-red-400"
              />
              <MenuItem 
                name="MELON MINT CREAM FIZZ" 
                sizes="35DH / 48DH"
                description="*Topped with vanilla ice cream"
                badge="Signature"
                badgeColor="bg-green-400"
              />
            </div>
          </div>
        </MenuSection>

        {/* Milk of Choice Notice */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-[#0a1a7f] to-[#2040cf] rounded-3xl p-12 text-white text-center relative overflow-hidden"
        >
          {/* Decorative Stars */}
          <div className="absolute top-4 left-8 text-white/20">
            <SparkleIcon className="w-12 h-12" />
          </div>
          <div className="absolute bottom-4 right-8 text-yellow-300/30">
            <SparkleIcon className="w-16 h-16" />
          </div>
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <StarIcon className="w-8 h-8 text-yellow-300" filled />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 font-poppins">ADD MILK OF CHOICE</h3>
            <p className="text-xl mb-3">Almond Milk, Oat or Soy</p>
            <p className="text-lg text-blue-100 italic">
              "Choose your base: Almond milk, oat or soy - your smoothie, your rules!"
            </p>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-[#0a1a7f] text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Decorative Stars */}
        <div className="absolute top-8 right-12 text-white/10">
          <SparkleIcon className="w-16 h-16" />
        </div>
        <div className="absolute bottom-12 left-16 text-yellow-300/10">
          <SparkleIcon className="w-12 h-12" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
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
                <li><Link href="/#about" className="hover:text-white transition-colors hover:translate-x-1 inline-block">About</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 font-poppins">Categories</h4>
              <ul className="space-y-3 text-blue-100">
                <li><Link href="/menu#hot-drinks" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Hot Drinks</Link></li>
                <li><Link href="/menu#cold-drinks" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Cold Drinks</Link></li>
                <li><Link href="/menu#smoothies" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Smoothies</Link></li>
                <li><Link href="/menu#waffles" className="hover:text-white transition-colors hover:translate-x-1 inline-block">Waffles</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4 font-poppins">Contact</h4>
              <p className="text-blue-100/80 leading-relaxed">
                Visit us today and discover your new favorite drink!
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
