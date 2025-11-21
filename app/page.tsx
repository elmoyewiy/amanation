"use client";
import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  Home,
  Building2,
  MapPin,
  ArrowRight,
  TrendingUp,
  Users,
  Star,
  Mail,
  Phone,
  Play,
  ChevronRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const AmanationWebsite = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const properties = [
    {
      id: 1,
      title: "Futuristic Glass Villa",
      location: "Malibu, California",
      price: "$10.00M",
      image:
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
    {
      id: 2,
      title: "Modern Ocean Estate",
      location: "Miami Beach, Florida",
      price: "$15.50M",
      image:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80",
    },
    {
      id: 3,
      title: "Architectural Masterpiece",
      location: "Beverly Hills, CA",
      price: "$22.00M",
      image:
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      id: 4,
      title: "Cliffside Sanctuary",
      location: "Big Sur, California",
      price: "$18.75M",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    },
    {
      id: 5,
      title: "Desert Modern Villa",
      location: "Scottsdale, Arizona",
      price: "$12.30M",
      image:
        "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80",
    },
    {
      id: 6,
      title: "Waterfront Paradise",
      location: "Hamptons, New York",
      price: "$25.00M",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    },
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Hollywood Producer",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
      rating: 5,
      text: "Amanation delivered beyond my wildest dreams. The attention to detail and luxury is unmatched.",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Tech Entrepreneur",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
      rating: 5,
      text: "From concept to completion, the team was exceptional. My glass villa is a work of art.",
    },
    {
      id: 3,
      name: "Elena Rodriguez",
      role: "Fashion Designer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
      rating: 5,
      text: "The architectural vision and execution are simply stunning. Worth every penny.",
    },
  ];

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold tracking-wider">
              <span className={`${isScrolled ? "text-black" : "text-white"}`}>
                AMANATION
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#home"
                className={`hover:text-amber-500 transition-colors ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Home
              </a>
              <a
                href="#about"
                className={`hover:text-amber-500 transition-colors ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                About
              </a>
              <a
                href="#projects"
                className={`hover:text-amber-500 transition-colors ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Projects
              </a>
              <a
                href="#team"
                className={`hover:text-amber-500 transition-colors ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Our Team
              </a>
              <a
                href="#contact"
                className={`hover:text-amber-500 transition-colors ${
                  isScrolled ? "text-black" : "text-white"
                }`}
              >
                Contact
              </a>
              <Button className="bg-amber-500 hover:bg-amber-600 text-white">
                Find Your Dream House
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`md:hidden ${
                isScrolled ? "text-black" : "text-white"
              }`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a href="#home" className="block text-black hover:text-amber-500">
                Home
              </a>
              <a
                href="#about"
                className="block text-black hover:text-amber-500"
              >
                About
              </a>
              <a
                href="#projects"
                className="block text-black hover:text-amber-500"
              >
                Projects
              </a>
              <a href="#team" className="block text-black hover:text-amber-500">
                Our Team
              </a>
              <a
                href="#contact"
                className="block text-black hover:text-amber-500"
              >
                Contact
              </a>
              <Button className="w-full bg-amber-500 hover:bg-amber-600 text-white">
                Find Your Dream House
              </Button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1920&q=80)",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
        </div>

        <div className="relative z-10 container mx-auto px-6 text-white">
          <div className="max-w-3xl">
            <div className="text-amber-500 text-sm font-semibold tracking-widest mb-4">
              LUXURY LIVING
            </div>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              AMANATION
              <br />
              PROJECT 03
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 leading-relaxed">
              From grand architectural lines to opulent interiors bathed in
              natural light — this is more than a home.
            </p>
            <Button className="bg-amber-500 hover:bg-amber-600 text-white text-lg px-8 py-6 rounded-2xl group">
              Explore More
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-amber-500 text-sm font-semibold tracking-widest mb-4">
                ABOUT AMANATION
              </div>
              <h2 className="text-5xl font-bold mb-6 text-black">
                Where Dreams Meet Doorsteps
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Amanation redefines luxury living through visionary architecture
                and timeless design. We craft bespoke residences that seamlessly
                blend innovation with elegance, creating sanctuaries for the
                world&apos;s most discerning individuals.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-amber-500 p-3 rounded-xl">
                    <Home className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">
                      Architectural Excellence
                    </h3>
                    <p className="text-gray-600">
                      Award-winning designs that push boundaries
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-amber-500 p-3 rounded-xl">
                    <Building2 className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">
                      Premium Locations
                    </h3>
                    <p className="text-gray-600">
                      Exclusive properties in the world&apos;s finest
                      destinations
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-amber-500 p-3 rounded-xl">
                    <MapPin className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl mb-2">Global Presence</h3>
                    <p className="text-gray-600">
                      Serving elite clientele across continents
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80"
                alt="Luxury Interior"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="projects" className="py-24 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-amber-500 text-sm font-semibold tracking-widest mb-4">
              PORTFOLIO
            </div>
            <h2 className="text-5xl font-bold text-black mb-4">
              Check Out Our New Projects
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our latest collection of architectural masterpieces
              designed for the most refined tastes
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <Card
                key={property.id}
                className="group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 rounded-3xl"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold mb-2 text-black">
                    {property.title}
                  </h3>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin size={16} className="mr-2" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-amber-500">
                      {property.price}
                    </span>
                    <Button variant="outline" className="rounded-xl group/btn">
                      Explore
                      <ArrowRight
                        size={16}
                        className="ml-2 group-hover/btn:translate-x-1 transition-transform"
                      />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-72 h-72 bg-amber-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <div className="text-amber-500 text-sm font-semibold tracking-widest mb-4">
                OUR IMPACT
              </div>
              <h2 className="text-5xl font-bold mb-8">
                Building Legacy, One Property at a Time
              </h2>

              <div className="space-y-8">
                <div className="flex items-center space-x-6">
                  <div className="bg-amber-500 p-4 rounded-2xl">
                    <TrendingUp size={32} />
                  </div>
                  <div>
                    <div className="text-5xl font-bold mb-2">$1.3B+</div>
                    <div className="text-gray-400 text-lg">
                      Revenue Generated
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="bg-amber-500 p-4 rounded-2xl">
                    <Building2 size={32} />
                  </div>
                  <div>
                    <div className="text-5xl font-bold mb-2">65+</div>
                    <div className="text-gray-400 text-lg">
                      Running Projects
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="bg-amber-500 p-4 rounded-2xl">
                    <Users size={32} />
                  </div>
                  <div>
                    <div className="text-5xl font-bold mb-2">500+</div>
                    <div className="text-gray-400 text-lg">
                      Elite Clients Worldwide
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-96 rounded-3xl overflow-hidden group cursor-pointer">
              <img
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80"
                alt="Luxury Property"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/50 transition-colors">
                <div className="bg-white/20 backdrop-blur-sm p-6 rounded-full group-hover:scale-110 transition-transform">
                  <Play size={48} className="text-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="text-amber-500 text-sm font-semibold tracking-widest mb-4">
              TESTIMONIALS
            </div>
            <h2 className="text-5xl font-bold text-black mb-4">
              Trusted by Famous Celebrities
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Don&apos;t just take our word for it. Hear from our distinguished
              clientele
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <Card
                key={testimonial.id}
                className="border-0 shadow-lg hover:shadow-2xl transition-shadow duration-300 rounded-3xl p-8"
              >
                <CardContent className="p-0">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        size={20}
                        className="fill-amber-500 text-amber-500"
                      />
                    ))}
                  </div>
                  <p className="text-gray-700 text-lg mb-6 leading-relaxed italic">
                    &quot;{testimonial.text}&quot;
                  </p>
                  <div className="flex items-center space-x-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover ring-4 ring-amber-500/20"
                    />
                    <div>
                      <div className="font-bold text-lg text-black">
                        {testimonial.name}
                      </div>
                      <div className="text-gray-600">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <div className="text-3xl font-bold mb-4">AMANATION</div>
              <p className="text-gray-400 leading-relaxed">
                Crafting extraordinary living experiences for the world&apos;s
                elite since 2010.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#home"
                    className="text-gray-400 hover:text-amber-500 transition-colors"
                  >
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="text-gray-400 hover:text-amber-500 transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="text-gray-400 hover:text-amber-500 transition-colors"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#team"
                    className="text-gray-400 hover:text-amber-500 transition-colors"
                  >
                    Our Team
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Services</h3>
              <ul className="space-y-2">
                <li className="text-gray-400">Luxury Real Estate</li>
                <li className="text-gray-400">Architecture Design</li>
                <li className="text-gray-400">Interior Design</li>
                <li className="text-gray-400">Property Management</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4">Contact</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-3">
                  <Mail size={20} className="text-amber-500" />
                  <span className="text-gray-400">boyeadisa@gmail.com</span>
                </li>
                <li className="flex items-center space-x-3">
                  <Phone size={20} className="text-amber-500" />
                  <span className="text-gray-400">+234 (81) 39060492</span>
                </li>
                <li className="flex items-center space-x-3">
                  <MapPin size={20} className="text-amber-500" />
                  <span className="text-gray-400">Beverly Hills, CA</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>
              © 2025 Amanation. All rights reserved. Crafted with excellence.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AmanationWebsite;
