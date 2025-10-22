import React, { useState, useEffect } from 'react';
import { UtensilsCrossed, Clock, MapPin, Star, Award, ChefHat, Menu, X, Phone, Mail, MessageCircle, Instagram, Facebook, Twitter, Heart, TrendingUp } from 'lucide-react';

export default function Restaurant() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState({});
  const [activeCategory, setActiveCategory] = useState('popular');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('[id^="section-"]').forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const whatsappNumber = "1234567890";
  const whatsappMessage = "Hi! I'd like to make a reservation.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  const menuItems = {
    popular: [
      { name: "Truffle Mushroom Risotto", price: "$28", image: "https://images.unsplash.com/photo-1476124369491-a37806adb071?w=400&h=300&fit=crop", description: "Creamy Arborio rice with wild mushrooms" },
      { name: "Grilled Salmon", price: "$32", image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop", description: "Fresh Atlantic salmon with lemon butter" },
      { name: "Wagyu Beef Steak", price: "$55", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop", description: "Premium Japanese beef, perfectly aged" }
    ],
    appetizers: [
      { name: "Bruschetta Trio", price: "$14", image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&h=300&fit=crop", description: "Three variations on toasted ciabatta" },
      { name: "Calamari Fritti", price: "$16", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop", description: "Crispy squid with aioli sauce" }
    ],
    desserts: [
      { name: "Tiramisu", price: "$12", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&h=300&fit=crop", description: "Classic Italian coffee-flavored dessert" },
      { name: "Chocolate Lava Cake", price: "$14", image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&h=300&fit=crop", description: "Warm molten chocolate center" }
    ]
  };

  const features = [
    {
      icon: <ChefHat className="w-10 h-10" />,
      title: "Master Chefs",
      description: "Award-winning culinary team with 50+ years combined experience"
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Fresh Ingredients",
      description: "Locally sourced, organic ingredients delivered daily"
    },
    {
      icon: <UtensilsCrossed className="w-10 h-10" />,
      title: "Fine Dining",
      description: "Elegant atmosphere perfect for any special occasion"
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Award Winning",
      description: "Michelin recommended restaurant 3 years running"
    }
  ];

  const testimonials = [
    {
      name: "Alexandra Stone",
      text: "Absolutely phenomenal! The best dining experience I've had in years. Every dish was a masterpiece.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop"
    },
    {
      name: "Marcus Johnson",
      text: "Perfect for our anniversary! The ambiance, service, and food were all exceptional. Highly recommend!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop"
    },
    {
      name: "Sofia Rodriguez",
      text: "The truffle risotto is to die for! Amazing flavors and presentation. Will definitely be back!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop"
    }
  ];

  const stats = [
    { number: "15+", label: "Years Serving", icon: <Award className="w-6 h-6" /> },
    { number: "50K+", label: "Happy Diners", icon: <Heart className="w-6 h-6" /> },
    { number: "4.9★", label: "Average Rating", icon: <Star className="w-6 h-6" /> },
    { number: "100+", label: "Menu Items", icon: <UtensilsCrossed className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <nav className="bg-white/95 backdrop-blur-md fixed w-full z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-3">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-red-600 rounded-full flex items-center justify-center">
                <UtensilsCrossed className="w-8 h-8 text-white" />
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">La Bella Cucina</div>
                <div className="text-xs text-amber-600">Authentic Italian Dining</div>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-700 hover:text-amber-600 transition font-medium">Home</a>
              <a href="#menu" className="text-gray-700 hover:text-amber-600 transition font-medium">Menu</a>
              <a href="#about" className="text-gray-700 hover:text-amber-600 transition font-medium">About</a>
              <a href="#testimonials" className="text-gray-700 hover:text-amber-600 transition font-medium">Reviews</a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-amber-600 to-red-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transition flex items-center space-x-2">
                <MessageCircle className="w-5 h-5" />
                <span>Reserve Table</span>
              </a>
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-4 py-4 space-y-4">
              <a href="#home" className="block text-gray-700">Home</a>
              <a href="#menu" className="block text-gray-700">Menu</a>
              <a href="#about" className="block text-gray-700">About</a>
              <a href="#testimonials" className="block text-gray-700">Reviews</a>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="block bg-gradient-to-r from-amber-600 to-red-600 text-white text-center px-6 py-3 rounded-full font-semibold">
                Reserve Table
              </a>
            </div>
          </div>
        )}
      </nav>

      <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center bg-amber-100 text-amber-800 px-5 py-2 rounded-full text-sm font-bold">
                <Award className="w-4 h-4 mr-2" />
                Michelin Recommended 2025
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Experience{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-red-600">
                  Authentic Italian
                </span>{' '}
                Cuisine
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Indulge in exquisite flavors crafted by our award-winning chefs using the finest ingredients. A dining experience you'll never forget.
              </p>
              <div className="flex items-center space-x-6 text-gray-700">
                <div className="flex items-center space-x-2">
                  <Clock className="w-5 h-5 text-amber-600" />
                  <span className="font-medium">11 AM - 11 PM</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin className="w-5 h-5 text-amber-600" />
                  <span className="font-medium">Downtown</span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="bg-gradient-to-r from-amber-600 to-red-600 text-white px-8 py-4 rounded-full font-bold hover:shadow-xl transition transform hover:scale-105 text-center">
                  Book a Table Now
                </a>
                <button className="border-2 border-amber-600 text-amber-600 px-8 py-4 rounded-full font-bold hover:bg-amber-50 transition">
                  View Menu
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 to-red-400 rounded-3xl opacity-20 blur-2xl"></div>
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&h=800&fit=crop"
                alt="Fine Dining"
                className="relative rounded-3xl shadow-2xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6">
                <div className="flex justify-center mb-3 text-amber-600">
                  {stat.icon}
                </div>
                <div className="text-4xl font-black text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="section-menu" className={`py-20 px-4 sm:px-6 lg:px-8 transition-all duration-1000 ${isVisible['section-menu'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our Signature Menu
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Handcrafted dishes that celebrate Italian culinary tradition
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {['popular', 'appetizers', 'desserts'].map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-8 py-3 rounded-full font-bold transition ${
                    activeCategory === category
                      ? 'bg-gradient-to-r from-amber-600 to-red-600 text-white shadow-lg'
                      : 'bg-white text-gray-700 border-2 border-gray-300 hover:border-amber-600'
                  }`}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {menuItems[activeCategory].map((item, idx) => (
              <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transform hover:scale-110 transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-full font-bold">
                    {item.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.name}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="section-about" className={`py-20 px-4 sm:px-6 lg:px-8 bg-white transition-all duration-1000 ${isVisible['section-about'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why Choose Us
            </h2>
            <p className="text-xl text-gray-600">
              What makes us the premier dining destination
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {features.map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-red-600 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="section-testimonials" className={`py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 to-orange-50 transition-all duration-1000 ${isVisible['section-testimonials'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Guest Reviews
            </h2>
            <p className="text-xl text-gray-600">
              Hear from our delighted diners
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-xl">
                <div className="flex mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 text-amber-500 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 text-lg leading-relaxed italic">"{testimonial.text}"</p>
                <div className="flex items-center space-x-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-14 h-14 rounded-full object-cover" />
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">Verified Diner</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-amber-600 to-red-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Reserve Your Table Today
          </h2>
          <p className="text-xl mb-10 opacity-95">
            Experience unforgettable dining. Book your reservation now for an evening of exquisite flavors.
          </p>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-white text-amber-600 px-12 py-5 rounded-full font-bold text-xl hover:shadow-2xl transform hover:scale-105 transition">
            <MessageCircle className="w-6 h-6 mr-3" />
            Book on WhatsApp
          </a>
          <p className="mt-8 text-sm opacity-80">
            Instant confirmation • Private dining available • Special occasions welcome
          </p>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-red-600 rounded-full flex items-center justify-center">
                  <UtensilsCrossed className="w-8 h-8" />
                </div>
                <span className="text-2xl font-bold">La Bella Cucina</span>
              </div>
              <p className="text-gray-400 mb-6 text-lg">
                Bringing authentic Italian flavors to your table since 2010.
              </p>
              <div className="flex space-x-4">
                {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                  <a key={idx} href="#" className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center hover:bg-amber-600 transition">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Hours</h3>
              <ul className="space-y-2 text-gray-400">
                <li>Mon-Thu: 11 AM - 10 PM</li>
                <li>Fri-Sat: 11 AM - 11 PM</li>
                <li>Sunday: 12 PM - 9 PM</li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <ul className="space-y-3 text-gray-400">
                <li className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-amber-500" />
                  <span>info@labellacucina.com</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-amber-500" />
                  <span>+1 (555) 333-4444</span>
                </li>
                <li className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-amber-500" />
                  <span>456 Culinary Ave</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 La Bella Cucina. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}