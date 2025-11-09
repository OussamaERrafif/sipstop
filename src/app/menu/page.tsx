import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a2d8f] via-[#2a3d9f] to-[#3a4daf] relative overflow-hidden">
      {/* Decorative Stars */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-10 text-white text-2xl animate-pulse">✦</div>
        <div className="absolute top-20 right-20 text-white text-xl animate-pulse delay-75">✧</div>
        <div className="absolute top-40 left-1/4 text-white text-lg animate-pulse delay-150">✦</div>
        <div className="absolute top-60 right-1/3 text-white text-xl animate-pulse">✧</div>
        <div className="absolute bottom-40 left-1/3 text-white text-2xl animate-pulse delay-100">✦</div>
        <div className="absolute bottom-20 right-1/4 text-white text-lg animate-pulse delay-200">✧</div>
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Menu Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 md:pt-32 pb-12">

        {/* Main Menu Grid - 3 Columns Layout */}
        <div className="grid lg:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            
            {/* Hot Drink Section */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-white/50 relative">
              <div className="absolute -top-3 -right-3 text-yellow-400 text-4xl animate-spin-slow">✦</div>
              <div className="text-center mb-4">
                <div className="inline-block">
                  <div className="text-4xl mb-2">☕</div>
                  <h2 className="text-2xl font-bold text-[#1a2d8f] font-poppins">Hot Drink</h2>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { name: "ESPRESSO", price: "18DH" },
                  { name: "AMERICANO", price: "18DH" },
                  { name: "CORTADO", price: "22DH" },
                  { name: "LATTE", price: "20DH" },
                  { name: "CAPPUCCINO", price: "20DH" },
                  { name: "FLAT WHITE", price: "26DH" },
                  { name: "CARAMEL LATTE", price: "28DH" },
                  { name: "VANILLA LATTE", price: "28DH" },
                  { name: "HAZELNUT LATTE", price: "28DH" },
                  { name: "MOCHA", price: "30DH" },
                  { name: "HOT CHOCOLATE", price: "24DH" },
                  { name: "HOT CHOCOLATE FONDUE", price: "35DH" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-center py-1 border-b border-blue-100">
                    <span className="font-semibold text-[#1a2d8f]">{item.name}</span>
                    <span className="font-bold text-[#1a2d8f]">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Waffle Wonders */}
            <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-3xl p-6 shadow-2xl border-4 border-white/50 relative">
              <div className="absolute -top-3 -left-3 text-yellow-400 text-4xl">✦</div>
              <div className="text-center mb-4">
                <h2 className="text-2xl font-bold text-[#1a2d8f] font-poppins mb-1">WaffleWonders</h2>
              </div>
              <div className="space-y-3">
                <div className="bg-white rounded-xl p-4 text-center">
                  <div className="text-3xl mb-1">🧇</div>
                  <p className="text-xs font-semibold text-gray-600 mb-1">Original Waffle</p>
                  <p className="text-xs text-gray-500 mb-2">Includes one syrup</p>
                  <p className="text-lg font-bold text-[#1a2d8f]">16DH</p>
                </div>
                <div className="bg-white rounded-xl p-4 text-center">
                  <div className="text-3xl mb-1">🍫</div>
                  <p className="text-xs font-semibold text-gray-600 mb-1">Chocolate Waffle</p>
                  <p className="text-xs text-gray-500 mb-2">Includes one syrup</p>
                  <p className="text-lg font-bold text-[#1a2d8f]">18DH</p>
                </div>
                <div className="bg-white rounded-xl p-4 text-center">
                  <div className="text-3xl mb-1">🍨</div>
                  <p className="text-xs font-semibold text-gray-600 mb-1">Ice Cream Waffle</p>
                  <p className="text-xs text-gray-500 mb-2">Includes one syrup</p>
                  <p className="text-lg font-bold text-[#1a2d8f]">22DH</p>
                </div>
                <div className="bg-white rounded-xl p-3">
                  <p className="text-xs font-bold text-center text-[#1a2d8f] mb-2">TOPPING</p>
                  <div className="grid grid-cols-2 gap-2 text-center text-xs">
                    {[
                      { name: "Nutty", emoji: "🥜" },
                      { name: "Chocolate Chips", emoji: "🍫" },
                      { name: "Crispy Oreo", emoji: "🍪" },
                      { name: "Lotus", emoji: "🍪" },
                    ].map((item) => (
                      <div key={item.name} className="flex flex-col items-center">
                        <div className="text-xl mb-1">{item.emoji}</div>
                        <p className="font-semibold text-[10px]">{item.name}</p>
                      </div>
                    ))}
                  </div>
                  <p className="text-[10px] text-center mt-2 font-semibold text-gray-600">
                    ADD AN EXTRA TOPPING FOR +20DH
                  </p>
                </div>
              </div>
            </div>

            {/* Freshly Pressed Juice */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-white/50">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">🍹</div>
                <h2 className="text-2xl font-bold text-[#1a2d8f] font-poppins">Freshly Pressed Juice</h2>
              </div>
              <div className="border-t-2 border-blue-200 pt-2 mb-2"></div>
              <div className="space-y-2 text-sm">
                {[
                  { name: "THE GREEN ONE", small: "18DH", medium: "25DH", large: "35DH" },
                  { name: "SUNRISE", small: "18DH", medium: "25DH", large: "35DH" },
                  { name: "THE YELLOW ONE", small: "18DH", medium: "25DH", large: "35DH" },
                  { name: "BERRY PERFECT", small: "18DH", medium: "25DH", large: "35DH" },
                  { name: "PURELY ORANGE", small: "18DH", medium: "25DH", large: "35DH" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-center py-1 border-b border-blue-100">
                    <span className="font-semibold text-[#1a2d8f] text-xs">{item.name}</span>
                    <div className="flex gap-1 text-[10px] font-bold text-[#1a2d8f]">
                      <span>{item.small}</span>
                      <span>{item.medium}</span>
                      <span>{item.large}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Smoothies */}
            <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-6 shadow-2xl border-4 border-white/50">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">🥤</div>
                <h2 className="text-2xl font-bold text-[#1a2d8f] font-poppins">Smoothies</h2>
              </div>
              <div className="border-t-2 border-purple-200 pt-2 mb-2"></div>
              <div className="space-y-2 text-sm">
                {[
                  { name: "TROPICAL PARADISE", small: "30DH", large: "43DH" },
                  { name: "BERRY BLAST", small: "30DH", large: "47DH" },
                  { name: "PINK PANTHER", small: "33DH", large: "46DH" },
                  { name: "CHOCO FRESH", small: "30DH", large: "42DH" },
                ].map((item) => (
                  <div key={item.name} className="py-1 border-b border-purple-200">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-[#1a2d8f] text-xs">{item.name}</span>
                      <div className="flex gap-2 text-xs font-bold text-[#1a2d8f]">
                        <span>{item.small}</span>
                        <span>{item.large}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-white rounded-xl p-3">
                <p className="text-xs font-bold text-[#1a2d8f] mb-2">Superfood Smoothies</p>
                <div className="border-t border-purple-200 pt-2"></div>
                <div className="space-y-2 text-[10px] mt-2">
                  {[
                    { name: "TROPICAL BERRY", small: "30DH", large: "47DH" },
                    { name: "CHOCOLATE BANANA", small: "30DH", large: "42DH" },
                    { name: "PINK PUNCH", small: "38DH", large: "49DH" },
                  ].map((item) => (
                    <div key={item.name} className="flex justify-between">
                      <span className="font-semibold text-gray-700">{item.name}</span>
                      <div className="flex gap-1 font-bold text-[#1a2d8f]">
                        <span>{item.small}</span>
                        <span>{item.large}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* MIDDLE COLUMN */}
          <div className="space-y-6">
            
            {/* Cold Section */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-white/50 relative">
              <div className="absolute -top-3 -right-3 text-blue-400 text-4xl animate-pulse">✧</div>
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">🧊</div>
                <h2 className="text-2xl font-bold text-[#1a2d8f] font-poppins">Cold</h2>
              </div>
              <div className="border-t-2 border-blue-200 pt-2 mb-2"></div>
              <div className="space-y-2 text-sm">
                {[
                  { name: "ICED AMERICANO", small: "18DH", large: "24DH" },
                  { name: "ICED LATTE", small: "26DH", large: "30DH" },
                  { name: "ICED CHOCOLATE", small: "28DH", large: "32DH" },
                  { name: "ICED VANILLA LATTE", small: "30DH", large: "34DH" },
                  { name: "ICED CARAMEL LATTE", small: "30DH", large: "34DH" },
                  { name: "ICED HAZELNUT LATTE", small: "30DH", large: "34DH" },
                  { name: "ICED MOCHA", small: "32DH", large: "36DH" },
                  { name: "SPANISH LATTE", small: "32DH", large: "36DH" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-center py-1 border-b border-blue-100">
                    <span className="font-semibold text-[#1a2d8f] text-xs">{item.name}</span>
                    <div className="flex gap-2 text-xs">
                      <span className="font-bold text-[#1a2d8f]">{item.small}</span>
                      <span className="font-bold text-[#1a2d8f]">{item.large}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Frappé Cupid Cream */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-6 shadow-2xl border-4 border-white/50">
              <div className="text-center mb-4">
                <h2 className="text-xl font-bold text-[#1a2d8f] font-poppins">Frappé Cupid Cream</h2>
              </div>
              <div className="border-t-2 border-purple-200 pt-2 mb-2"></div>
              <div className="space-y-2 text-sm">
                {[
                  { name: "SALTED CARAMEL", small: "30DH", large: "42DH" },
                  { name: "LOTUS BISCOFF", small: "30DH", large: "42DH" },
                  { name: "CHOCO SIP", small: "30DH", large: "42DH" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-center py-1 border-b border-blue-100">
                    <span className="font-semibold text-[#1a2d8f] text-xs">{item.name}</span>
                    <div className="flex gap-2 text-xs">
                      <span className="font-bold text-[#1a2d8f]">{item.small}</span>
                      <span className="font-bold text-[#1a2d8f]">{item.large}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sip Stop Signature */}
            <div className="bg-gradient-to-br from-[#1a2d8f] to-[#3a4daf] rounded-3xl p-6 shadow-2xl border-4 border-white/50 text-white relative">
              <div className="absolute -top-3 -left-3 text-yellow-400 text-4xl rotate-12">✦</div>
              <div className="absolute -bottom-3 -right-3 text-yellow-400 text-3xl">✧</div>
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">⭐</div>
                <h2 className="text-xl font-bold font-poppins">Sip Stop Signature</h2>
              </div>
              <div className="bg-white rounded-xl p-4 text-center mb-3">
                <p className="text-xs font-bold text-[#1a2d8f] mb-2">ROSE PISTACHIO</p>
                <p className="text-[10px] font-semibold text-gray-600">30DH  48DH</p>
              </div>
              <div className="text-center text-xs">
                <p className="font-semibold mb-2">ADD</p>
                <p className="text-[10px]">MILK OF CHOICE</p>
                <p className="text-[10px] italic">Almond Milk, Oat or Soy</p>
              </div>
            </div>

            {/* Savory Slices */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-white/50">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">🥪</div>
                <h2 className="text-2xl font-bold text-[#1a2d8f] font-poppins">Savory Slices</h2>
              </div>
              <div className="space-y-3">
                {[
                  { name: "GREEN DUO", price: "20DH", badge: "NEW", desc: "Avocado crackers topped with cream cheese - one with cucumber slices, the other with avocado & chili flakes - light, crispy & crunchy." },
                  { name: "TUNA TOASTIE BLISS", price: "25DH", badge: "NEW", desc: "Tuna with mayo, mustard, pickles, and parsley, served on soft, toasted bread for the ultimate comfort sandwich." },
                  { name: "CLUB SANDWICH", price: "30DH", badge: "NEW", desc: "A delicious stack of smoked turkey, avocado, cheese, tomato, and lettuce, all stacked together with our signature Sip Stop sauce on soft, toasted bread." },
                ].map((item) => (
                  <div key={item.name} className="bg-orange-50 rounded-xl p-3">
                    <div className="flex justify-between items-start mb-1">
                      <div className="flex-1">
                        <span className="inline-block bg-orange-500 text-white text-[8px] px-2 py-0.5 rounded-full font-bold mb-1">
                          {item.badge}
                        </span>
                        <h3 className="text-xs font-bold text-[#1a2d8f]">{item.name}</h3>
                      </div>
                      <span className="text-sm font-bold text-orange-600">{item.price}</span>
                    </div>
                    <p className="text-[9px] text-gray-600 leading-tight">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Sweet & Smooth Parfaits */}
            <div className="bg-gradient-to-br from-pink-100 to-yellow-100 rounded-3xl p-6 shadow-2xl border-4 border-white/50">
              <div className="text-center mb-4">
                <h2 className="text-xl font-bold text-[#1a2d8f] font-poppins">Sweet & Smooth Parfaits</h2>
              </div>
              <div className="space-y-3">
                {[
                  { name: "MANGO YOGURT PARFAIT", price: "28DH", badge: "NEW", emoji: "🥭" },
                  { name: "BERRY YOGURT PARFAIT", price: "28DH", badge: "NEW", emoji: "🫐" },
                ].map((item) => (
                  <div key={item.name} className="bg-white rounded-xl p-3 text-center">
                    <span className="inline-block bg-pink-500 text-white text-[8px] px-2 py-0.5 rounded-full font-bold mb-1">
                      {item.badge}
                    </span>
                    <div className="text-2xl mb-1">{item.emoji}</div>
                    <h3 className="text-xs font-bold text-[#1a2d8f] mb-1">{item.name}</h3>
                    <p className="text-sm font-bold text-pink-600">{item.price}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-6">
            
            {/* Milkshakes */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-white/50 relative">
              <div className="absolute -top-3 -left-3 text-pink-400 text-4xl">✦</div>
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">🥤</div>
                <h2 className="text-2xl font-bold text-[#1a2d8f] font-poppins">Milkshakes</h2>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { name: "VANILLA", price: "28DH" },
                  { name: "CHOCOLATE", price: "28DH" },
                  { name: "STRAWBERRY", price: "28DH" },
                  { name: "OREO", price: "30DH" },
                  { name: "LOTUS", price: "32DH" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-center py-1 border-b border-blue-100">
                    <span className="font-semibold text-[#1a2d8f]">{item.name}</span>
                    <span className="font-bold text-[#1a2d8f]">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Signature Blends */}
            <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-3xl p-6 shadow-2xl border-4 border-white/50">
              <div className="text-center mb-4">
                <h2 className="text-xl font-bold text-[#1a2d8f] font-poppins">Signature Blends</h2>
              </div>
              <div className="border-t-2 border-purple-300 pt-2 mb-2"></div>
              <div className="space-y-2">
                {[
                  { name: "CRÈME DE FRAISE", small: "32DH", large: "40DH" },
                  { name: "CHOCO BLUE DREAM", small: "36DH", large: "48DH" },
                  { name: "COTTON CLOUD", small: "35DH", large: "45DH" },
                  { name: "BUBBLEGUM", small: "35DH", large: "46DH" },
                ].map((item) => (
                  <div key={item.name} className="bg-white rounded-xl p-3">
                    <div className="flex justify-between items-center">
                      <h3 className="text-xs font-bold text-[#1a2d8f]">{item.name}</h3>
                      <div className="flex gap-2 text-xs font-semibold text-gray-600">
                        <span>{item.small}</span>
                        <span>{item.large}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Matcha Series */}
            <div className="bg-gradient-to-br from-green-100 to-green-200 rounded-3xl p-6 shadow-2xl border-4 border-white/50">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">🍵</div>
                <h2 className="text-2xl font-bold text-green-800 font-poppins">Matcha Series</h2>
              </div>
              <div className="space-y-2 text-sm">
                {[
                  { name: "ICED MATCHA LATTE", price: "32DH" },
                  { name: "ICED VANILLA MATCHA LATTE", price: "42DH" },
                  { name: "ICED STRAWBERRY MATCHA LATTE", price: "48DH" },
                  { name: "HOT MACHA", price: "32DH" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-center py-1 border-b border-green-300">
                    <span className="font-semibold text-green-800 text-xs">{item.name}</span>
                    <span className="font-bold text-green-800 text-xs">{item.price}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-white rounded-xl p-3 text-[10px]">
                <p className="font-bold text-green-800 mb-1">ADD-ONS</p>
                <p className="text-gray-600">Almond Milk / Oat / Soy <span className="font-bold">+8dh +10dh</span></p>
                <p className="text-gray-600">Extra Syrup <span className="font-bold">+4dh</span></p>
                <p className="text-gray-600">Whipped Cream <span className="font-bold">+5dh</span></p>
              </div>
            </div>

            {/* Refreshers */}
            <div className="bg-white rounded-3xl p-6 shadow-2xl border-4 border-white/50">
              <div className="text-center mb-4">
                <div className="text-3xl mb-2">🍹</div>
                <h2 className="text-2xl font-bold text-[#1a2d8f] font-poppins">Refreshers</h2>
              </div>
              <div className="border-t-2 border-blue-200 pt-2 mb-2"></div>
              <div className="space-y-2 text-sm">
                {[
                  { name: "LAGOON", small: "18DH", medium: "25DH", large: "33DH" },
                  { name: "BERRY MANGO FUSION", small: "25DH", large: "33DH" },
                  { name: "PARADISE PUNCH", small: "25DH", large: "33DH" },
                  { name: "HIBISCUS BERRY BLISS", small: "25DH", large: "33DH" },
                  { name: "TROPICAL TWIST", small: "25DH", large: "33DH" },
                ].map((item) => (
                  <div key={item.name} className="flex justify-between items-center py-1 border-b border-blue-100">
                    <span className="font-semibold text-[#1a2d8f] text-xs">{item.name}</span>
                    <div className="flex gap-1 text-[10px] font-bold text-[#1a2d8f]">
                      {item.medium ? (
                        <>
                          <span>{item.small}</span>
                          <span>{item.medium}</span>
                          <span>{item.large}</span>
                        </>
                      ) : (
                        <>
                          <span>{item.small}</span>
                          <span>{item.large}</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 bg-gradient-to-br from-[#1a2d8f] to-[#3a4daf] rounded-xl p-4 text-white text-center">
                <p className="text-xs font-bold mb-2">Sip Stop Signature</p>
                <div className="border-t border-white/30 pt-2 mb-2"></div>
                <div className="space-y-2 text-[10px]">
                  <div className="bg-white/20 rounded-lg p-2">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-bold">FIRE & FRUIT</p>
                      <div className="flex gap-1 font-bold">
                        <span>30DH</span>
                        <span>42DH</span>
                      </div>
                    </div>
                    <p className="text-[9px]">*Topped with vanilla ice cream</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-2">
                    <div className="flex justify-between items-center mb-1">
                      <p className="font-bold">MELON MINT CREAM FIZZ</p>
                      <div className="flex gap-1 font-bold">
                        <span>35DH</span>
                        <span>48DH</span>
                      </div>
                    </div>
                    <p className="text-[9px]">*Topped with vanilla ice cream</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ADD MILK OF CHOICE Banner */}
            <div className="bg-gradient-to-br from-yellow-200 to-yellow-300 rounded-3xl p-6 shadow-2xl border-4 border-white/50 text-center relative">
              <div className="absolute -top-2 -right-2 text-[#1a2d8f] text-5xl rotate-12">✦</div>
              <div className="absolute -bottom-2 -left-2 text-[#1a2d8f] text-4xl -rotate-12">✧</div>
              <div className="text-4xl mb-2">✨</div>
              <h3 className="text-xl font-bold text-[#1a2d8f] font-poppins mb-2">ADD<br/>MILK OF CHOICE</h3>
              <p className="text-sm text-gray-700 italic">
                "Choose your base: Almond milk, oat or soy<br/>- your smoothie, your rules!"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 bg-[#0a1a7f] text-white py-12 px-4 sm:px-6 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center mb-4">
                <Image
                  src="/logo.png"
                  alt="Sip Stop Logo"
                  width={40}
                  height={40}
                  className="w-10 h-10 brightness-0 invert"
                />
                <span className="ml-2 text-xl font-bold font-poppins">Sip Stop</span>
              </div>
              <p className="text-blue-100">
                Your signature coffee experience
              </p>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Quick Links</h4>
              <ul className="space-y-2 text-blue-100">
                <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
                <li><Link href="/menu" className="hover:text-white transition-colors">Menu</Link></li>
                <li><Link href="/#about" className="hover:text-white transition-colors">About</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Menu</h4>
              <ul className="space-y-2 text-blue-100">
                <li><Link href="/menu#hot-drinks" className="hover:text-white transition-colors">Hot Drinks</Link></li>
                <li><Link href="/menu#cold-drinks" className="hover:text-white transition-colors">Cold Drinks</Link></li>
                <li><Link href="/menu#smoothies" className="hover:text-white transition-colors">Smoothies</Link></li>
                <li><Link href="/menu#waffles" className="hover:text-white transition-colors">Waffles</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold text-lg mb-4">Contact</h4>
              <p className="text-blue-100">
                Visit us today and discover your new favorite drink!
              </p>
            </div>
          </div>
          
          <div className="border-t border-blue-400 pt-8 text-center text-blue-100">
            <p>&copy; 2025 Sip Stop. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
