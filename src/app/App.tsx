import { useState, useEffect, useRef } from "react";
import {
  Coffee,
  Menu as MenuIcon,
  X,
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  Wifi,
  Zap,
  Award,
  ChevronDown,
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Users,
  CheckCircle,
} from "lucide-react";

// ─── TYPES ────────────────────────────────────────────────────────────────────

type Category = "Coffee" | "Non Coffee" | "Dessert" | "Snacks";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },  
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const MENU_ITEMS: {
  id: number;
  name: string;
  price: string;
  description: string;
  rating: number;
  category: Category;
  image: string;
}[] = [
  {
    id: 1,
    name: "Signature Espresso",
    price: "RP.20.000",
    description:
      "Rich, bold single-origin espresso with a velvety crema from our house blend.",
    rating: 5,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1670404161009-29548c027d06?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 2,
    name: "Cappuccino",
    price: "Rp.20.000",
    description:
      "Perfectly balanced espresso with steamed milk and a thick, velvety foam cap.",
    rating: 5,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1563311977-d285756282dc?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 3,
    name: "Caramel Latte",
    price: "Rp.23.000",
    description:
      "Smooth espresso layered with house caramel syrup and velvety steamed whole milk.",
    rating: 5,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1742549626436-bf3c11dab212?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 4,
    name: "Cold Brew",
    price: "Rp.24.000",
    description:
      "24-hour slow-steeped cold brew — ultra-smooth with a natural sweetness.",
    rating: 4,
    category: "Coffee",
    image:
      "https://images.unsplash.com/photo-1650097364104-eef0e54af0da?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 5,
    name: "Matcha Latte",
    price: "Rp.25.000",
    description:
      "Ceremonial-grade Japanese matcha whisked with oat milk and a touch of honey.",
    rating: 5,
    category: "Non Coffee",
    image:
      "https://www.finedininglovers.com/sites/default/files/styles/1_1_768x768/public/2026-02/matcha-latte.jpg.webp?h=4963bdfc&itok=PdfRJCgX",
  },
  {
    id: 6,
    name: "Hot Chocolate",
    price: "Rp.27.000",
    description:
      "Belgian dark chocolate melted into steamed whole milk with a hint of sea salt.",
    rating: 4,
    category: "Non Coffee",
    image:
      "https://images.unsplash.com/photo-1503240778100-fd245e17a273?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 7,
    name: "Sparkling Lemonade",
    price: "Rp.24.000",
    description:
      "Fresh-squeezed lemon with house-made lavender syrup and sparkling mineral water.",
    rating: 4,
    category: "Non Coffee",
    image:
      "https://images.unsplash.com/photo-1773064990672-dfbe02865943?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 8,
    name: "Tiramisu",
    price: "Rp.24.000",
    description:
      "Classic Italian tiramisu with mascarpone, espresso-soaked ladyfingers, and cocoa.",
    rating: 5,
    category: "Dessert",
    image:
      "https://images.unsplash.com/photo-1779761094878-19a5307d1ff0?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 9,
    name: "Butter Croissant",
    price: "Rp.20.000",
    description:
      "Flaky, golden French croissant baked fresh each morning with cultured butter.",
    rating: 5,
    category: "Dessert",
    image:
      "https://images.unsplash.com/photo-1769076207776-f785b60b9dd1?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 10,
    name: "Chocolate Tart",
    price: "Rp.20.000",
    description:
      "Silky dark ganache in a buttery shortcrust shell with a gold cocoa dusting.",
    rating: 5,
    category: "Dessert",
    image:
      "https://images.unsplash.com/photo-1578682965096-d619919e348b?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 11,
    name: "Avocado Toast",
    price: "Rp.20.000",
    description:
      "Sourdough with smashed avocado, poached egg, chilli flakes, and microgreens.",
    rating: 4,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1683771419613-0a608d8f5cf6?w=420&h=280&fit=crop&auto=format",
  },
  {
    id: 12,
    name: "Club Sandwich",
    price: "Rp.20.000",
    description:
      "Triple-decker with smoked turkey, crispy bacon, heirloom tomato, and aioli.",
    rating: 4,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1730871082582-49e083b500a1?w=420&h=280&fit=crop&auto=format",
  },
];

const CATEGORIES: ("All" | Category)[] = [
  "All",
  "Coffee",
  "Non Coffee",
  "Dessert",
  "Snacks",
];

const TESTIMONIALS = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "Food Blogger",
    text: "Cafe is hands-down the best specialty coffee in the city. The baristas genuinely care about every cup — the latte art alone is worth the visit.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
  },
  {
    id: 2,
    name: "James Okafor",
    role: "Architect",
    text: "I work remotely from Cafe at least twice a week. The Wi-Fi is fast, the atmosphere is calming, and the cold brew keeps me going. Absolutely love this place.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
  },
  {
    id: 3,
    name: "Priya Anand",
    role: "Graphic Designer",
    text: "Every detail here is thoughtful — from the warm lighting to the seasonal menu. The tiramisu pairs perfectly with their house espresso. A true gem.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&h=80&fit=crop&auto=format",
  },
  {
    id: 4,
    name: "Daniel Torres",
    role: "Writer",
    text: "I wrote half my novel here. The staff remember your name, the music is just right, and the Caramel Latte is the best I've ever had — no exaggeration.",
    rating: 5,
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format",
  },
];

const FAQ_ITEMS = [
  {
    q: "How far in advance do I need to make a reservation?",
    a: "We recommend booking at least 24 hours in advance, especially for weekend visits. Walk-ins are welcome based on availability — just ask the host at the front.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit and debit cards, mobile payments (Apple Pay, Google Pay), and cash. All prices include applicable taxes.",
  },
  {
    q: "What are your opening hours?",
    a: "Monday–Friday: 7:00 AM – 9:00 PM. Saturday–Sunday: 8:00 AM – 10:00 PM. We're open on most public holidays — check our Instagram for any schedule changes.",
  },
  {
    q: "Do you offer free Wi-Fi?",
    a: "Yes! High-speed Wi-Fi is complimentary for all guests. Ask any team member for the weekly password at the counter.",
  },
];

const GALLERY_IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop&auto=format",
    alt: "Coffee shop interior — warm afternoon light",
    span: "col-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1579265898841-79c7890d69cf?w=500&h=600&fit=crop&auto=format",
    alt: "Barista crafting espresso",
    span: "row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1742549626436-bf3c11dab212?w=500&h=350&fit=crop&auto=format",
    alt: "Latte art close-up",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1563311977-d285756282dc?w=500&h=350&fit=crop&auto=format",
    alt: "Cappuccino with perfect foam",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&h=400&fit=crop&auto=format",
    alt: "Guests enjoying their morning coffee",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1777305380856-f92fcfce7307?w=600&h=400&fit=crop&auto=format",
    alt: "Coffees and fresh pastries",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1745135802892-aa617b62c28f?w=600&h=400&fit=crop&auto=format",
    alt: "Coffee shop from above",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1553292218-4892c2e7e1ae?w=500&h=400&fit=crop&auto=format",
    alt: "Single-origin coffee beans",
    span: "",
  },
];

// ─── HOOKS ────────────────────────────────────────────────────────────────────

function useScrollReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────

function StarRating({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i <= rating
              ? "fill-[#C49A6C] text-[#C49A6C]"
              : "fill-[#E8DDD6] text-[#E8DDD6]"
          }
        />
      ))}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[#C49A6C] uppercase tracking-[0.25em] text-xs font-semibold mb-3">
      {children}
    </p>
  );
}

function SectionTitle({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <h2
      className={`text-4xl md:text-5xl font-bold leading-tight mb-4 ${light ? "text-white" : "text-[#4E342E]"}`}
      style={{ fontFamily: "'Playfair Display', serif" }}
    >
      {children}
    </h2>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 72);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-[#F8F3ED]/95 backdrop-blur-sm shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("#home")}
          className="flex items-center gap-2.5 group"
          aria-label="Cafe – go to top"
        >
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-300 ${
              scrolled ? "bg-[#4E342E]" : "bg-white/20"
            }`}
          >
            <Coffee
              className={`w-4 h-4 ${scrolled ? "text-[#C49A6C]" : "text-white"}`}
            />
          </div>
          <span
            className={`font-bold text-lg tracking-tight transition-colors duration-300 ${scrolled ? "text-[#4E342E]" : "text-white"}`}
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Cafe
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <button
                onClick={() => scrollTo(link.href)}
                className={`text-sm font-medium transition-colors duration-200 hover:text-[#C49A6C] ${
                  scrolled ? "text-[#2E2E2E]" : "text-white/90"
                }`}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <button
          onClick={() => scrollTo("#reservation")}
          className={`hidden md:inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 ${
            scrolled
              ? "bg-[#4E342E] text-white hover:bg-[#C49A6C]"
              : "bg-white/15 text-white border border-white/30 hover:bg-white hover:text-[#4E342E]"
          }`}
        >
          Reserve a Table
        </button>

        {/* Mobile toggle */}
        <button
          className={`md:hidden p-1.5 rounded-lg transition-colors ${scrolled ? "text-[#4E342E]" : "text-white"}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle mobile menu"
        >
          {mobileOpen ? <X size={22} /> : <MenuIcon size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-[#F8F3ED] border-t border-[#4E342E]/10 px-6 py-5 flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-left text-[#2E2E2E] font-medium py-2.5 text-sm hover:text-[#C49A6C] transition-colors border-b border-[#4E342E]/05 last:border-0"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#reservation")}
            className="mt-3 bg-[#4E342E] text-white font-semibold py-3 rounded-full hover:bg-[#C49A6C] transition-colors text-sm"
          >
            Reserve a Table
          </button>
        </div>
      </div>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-[#2E2E2E]"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1800&h=1000&fit=crop&auto=format')",
          backgroundSize: "cover",
          backgroundPosition: "center 30%",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/45 to-black/75" />

      <div className="relative z-10 text-center max-w-4xl mx-auto px-6 pt-20">
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-[#C49A6C] rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] mb-8 backdrop-blur-sm">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C49A6C] animate-pulse" />
          Specialty Cafe House
        </div>

        <h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-6"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Where Every Sip<br />
          <em className="not-italic text-[#C49A6C]">Tells a Story</em>
        </h1>

        <p className="text-white/75 text-base md:text-lg leading-relaxed mb-10 max-w-lg mx-auto">
          Handcrafted specialty coffee, seasonal menus, and a warm space designed
          for those who appreciate the art of slow living.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => scrollTo("#menu")}
            className="w-full sm:w-auto bg-[#C49A6C] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#a07d55] transition-colors duration-300 text-sm flex items-center justify-center gap-2"
          >
            View Our Menu <ArrowRight size={15} />
          </button>
          <button
            onClick={() => scrollTo("#reservation")}
            className="w-full sm:w-auto border-2 border-white/60 text-white font-semibold px-8 py-4 rounded-full hover:bg-white hover:text-[#4E342E] transition-all duration-300 text-sm"
          >
            Reserve a Table
          </button>
        </div>

      
      </div>

      <button
        onClick={() => scrollTo("#about")}
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown size={28} />
      </button>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function About() {
  const { ref, visible } = useScrollReveal();

  const stats = [
    { label: "Professional Baristas", value: "10+", Icon: Users },
    { label: "Coffee Menu Items", value: "25+", Icon: Coffee },
    { label: "Customer Rating", value: "4.9", Icon: Star },
    { label: "Happy Customers", value: "5K+", Icon: Heart },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-[#F8F3ED]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="grid lg:grid-cols-2 gap-16 xl:gap-24 items-center mb-20"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.7s ease, transform 0.7s ease",
          }}
        >
          {/* Image column */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden bg-[#4E342E]/10 aspect-[3/4] max-w-md mx-auto lg:mx-0">
              <img
                src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=700&h=933&fit=crop&auto=format"
                alt="Guests enjoying coffee at Cafe"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4E342E]/30 to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 lg:-right-8 bg-[#4E342E] text-white rounded-2xl px-6 py-5 shadow-2xl">
              <p
                className="text-3xl font-bold text-[#C49A6C]"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                12+
              </p>
              <p className="text-xs text-white/70 mt-0.5 font-medium">
                Years of Excellence
              </p>
            </div>
            {/* Decorative corner */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[#C49A6C]/30 rounded-2xl" />
          </div>

          {/* Text column */}
          <div className="order-1 lg:order-2">
            <SectionLabel>Our Story</SectionLabel>
            <SectionTitle>
              More Than<br />Just Coffee
            </SectionTitle>
            <p className="text-[#2E2E2E]/65 leading-relaxed mb-5">
              Cofe was born in 2012 from a simple belief: that coffee is
              a craft worth perfecting. Nestled in the heart of the city, our
              shop was founded by two former barista champions who traveled
              across Ethiopia, Colombia, and Japan in search of the world's
              finest single-origin beans.
            </p>
            <p className="text-[#2E2E2E]/65 leading-relaxed mb-8">
              Today we roast our own beans on-site, bake our pastries fresh
              every morning, and pour every cup with deliberate care. We believe
              the best coffee experience is unhurried — a moment to pause,
              taste, and connect.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              {[
                "Ethically sourced single-origin beans",
                "On-site roasting & fresh daily pastries",
                "Trained specialty baristas",
              ].map((item) => (
                <div key={item} className="flex items-start gap-2">
                  <CheckCircle
                    size={16}
                    className="text-[#C49A6C] mt-0.5 shrink-0"
                  />
                  <span className="text-[#2E2E2E]/70 text-sm">{item}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => {
                const el = document.querySelector("#menu");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              className="inline-flex items-center gap-2 bg-[#4E342E] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[#C49A6C] transition-colors duration-300 text-sm"
            >
              Explore Our Menu <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map(({ label, value, Icon }, i) => (
            <div
              key={label}
              className="bg-white rounded-2xl p-6 text-center shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(24px)",
                transition: `opacity 0.6s ease ${0.1 + i * 0.1}s, transform 0.6s ease ${0.1 + i * 0.1}s, box-shadow 0.3s ease, translate 0.3s ease`,
              }}
            >
              <div className="w-12 h-12 bg-[#F8F3ED] rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#C49A6C]/10 transition-colors">
                <Icon className="w-5 h-5 text-[#C49A6C]" />
              </div>
              <p
                className="text-3xl font-bold text-[#4E342E] mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {value}
              </p>
              <p className="text-xs text-[#2E2E2E]/55 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── MENU ─────────────────────────────────────────────────────────────────────

function MenuCard({
  item,
}: {
  item: (typeof MENU_ITEMS)[0];
}) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group">
      <div className="overflow-hidden aspect-[16/10] bg-[#EDE8E3]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-semibold text-[#2E2E2E] text-base leading-snug">
            {item.name}
          </h3>
          <span
            className="text-[#4E342E] font-bold text-base shrink-0"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {item.price}
          </span>
        </div>
        <StarRating rating={item.rating} />
        <p className="text-[#2E2E2E]/55 text-xs leading-relaxed mt-2.5">
          {item.description}
        </p>
        <button className="mt-4 w-full border border-[#4E342E]/20 text-[#4E342E] text-xs font-semibold py-2 rounded-xl hover:bg-[#4E342E] hover:text-white transition-colors duration-300">
          Add to Order
        </button>
      </div>
    </div>
  );
}

function FeaturedMenu() {
  const [activeCategory, setActiveCategory] = useState<"All" | Category>("All");
  const { ref, visible } = useScrollReveal();

  const filtered =
    activeCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel>Our Menu</SectionLabel>
          <SectionTitle>Crafted with Passion</SectionTitle>
          <p className="text-[#2E2E2E]/55 max-w-md mx-auto text-sm leading-relaxed">
            From single-origin espresso to seasonal desserts — every item is
            made in-house with premium, ethically sourced ingredients.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? "bg-[#4E342E] text-white shadow-md"
                  : "bg-[#F8F3ED] text-[#4E342E] hover:bg-[#EDE8E3]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROMOTIONS ───────────────────────────────────────────────────────────────

function Promotions() {
  const { ref, visible } = useScrollReveal();

  const promos = [
    {
      label: "Weekend Special",
      title: "20% Off Every Weekend",
      description:
        "Treat yourself every Saturday and Sunday — 20% off your entire order, no code needed.",
      badge: "SAT & SUN",
      bg: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?w=700&h=500&fit=crop&auto=format",
      cta: "Order Now",
    },
    {
      label: "New Arrival",
      title: "Summer Seasonal Menu",
      description:
        "Cool off with our limited-edition summer collection — passionfruit cold brew, yuzu tonic, and more.",
      badge: "LIMITED",
      bg: "https://images.unsplash.com/photo-1777000000010-c44d5c4caeb9?w=700&h=500&fit=crop&auto=format",
      cta: "Explore Menu",
    },
    {
      label: "Loyalty Program",
      title: "Earn Beans, Get Rewards",
      description:
        "Every cup earns you Brew Points. Redeem for free drinks, pastries, and exclusive merchandise.",
      badge: "FREE TO JOIN",
      bg: "https://images.unsplash.com/photo-1553292218-4892c2e7e1ae?w=700&h=500&fit=crop&auto=format",
      cta: "Join Now",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#F8F3ED]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="text-center mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel>Special Offers</SectionLabel>
          <SectionTitle>Promotions & Deals</SectionTitle>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {promos.map((promo, i) => (
            <div
              key={promo.title}
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.6s ease ${i * 0.12}s, transform 0.6s ease ${i * 0.12}s`,
              }}
            >
              <div className="aspect-[3/4]">
                <img
                  src={promo.bg}
                  alt={promo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a0e0b] via-black/30 to-transparent" />
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="inline-block bg-[#C49A6C] text-white text-[10px] font-bold uppercase tracking-[0.15em] px-3 py-1 rounded-full w-fit mb-3">
                  {promo.badge}
                </span>
                <p className="text-[#C49A6C] text-xs font-semibold uppercase tracking-widest mb-1">
                  {promo.label}
                </p>
                <h3
                  className="text-white text-xl font-bold mb-2 leading-snug"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {promo.title}
                </h3>
                <p className="text-white/65 text-xs leading-relaxed mb-4">
                  {promo.description}
                </p>
                <button className="inline-flex items-center gap-2 bg-white/15 border border-white/25 text-white text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-[#C49A6C] hover:border-[#C49A6C] transition-all duration-300 w-fit backdrop-blur-sm">
                  {promo.cta} <ArrowRight size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── WHY CHOOSE US ────────────────────────────────────────────────────────────

function WhyChooseUs() {
  const { ref, visible } = useScrollReveal();

  const features = [
    {
      Icon: Award,
      title: "Premium Coffee Beans",
      description:
        "We source only single-origin, specialty-grade beans from farms in Ethiopia, Colombia, and Guatemala — direct trade, always fresh-roasted.",
    },
    {
      Icon: Zap,
      title: "Fast, Friendly Service",
      description:
        "Your order is ready in under 4 minutes, guaranteed. Our team is trained to serve with warmth and precision at every visit.",
    },
    {
      Icon: Wifi,
      title: "High-Speed Free Wi-Fi",
      description:
        "Whether you're catching up on work or unwinding with a podcast, our gigabit-speed Wi-Fi keeps you connected all day.",
    },
    {
      Icon: Heart,
      title: "Cozy Atmosphere",
      description:
        "Warm lighting, curated playlists, and comfortable seating create a space where you can stay as long as you like.",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#4E342E] relative overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1553292218-4892c2e7e1ae?w=1200&h=800&fit=crop&auto=format')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel>Why Us</SectionLabel>
          <SectionTitle light>Why Choose Cafe</SectionTitle>
          <p className="text-white/50 max-w-md mx-auto text-sm leading-relaxed">
            We obsess over every detail so you can focus on what matters —
            enjoying the perfect cup.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ Icon, title, description }, i) => (
            <div
              key={title}
              className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-white/10 hover:border-[#C49A6C]/30 transition-all duration-300 group"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(28px)",
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s, background 0.3s ease, border 0.3s ease`,
              }}
            >
              <div className="w-12 h-12 bg-[#C49A6C]/15 rounded-xl flex items-center justify-center mb-5 group-hover:bg-[#C49A6C]/25 transition-colors">
                <Icon className="w-5 h-5 text-[#C49A6C]" />
              </div>
              <h3
                className="text-white font-semibold text-lg mb-3 leading-snug"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── GALLERY ──────────────────────────────────────────────────────────────────

function Gallery() {
  const { ref, visible } = useScrollReveal();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const open = (i: number) => setLightbox(i);
  const close = () => setLightbox(null);
  const prev = () =>
    setLightbox((l) => (l !== null ? (l - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length : null));
  const next = () =>
    setLightbox((l) => (l !== null ? (l + 1) % GALLERY_IMAGES.length : null));

  useEffect(() => {
    if (lightbox === null) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightbox]);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel>Gallery</SectionLabel>
          <SectionTitle>Moments at Cafe</SectionTitle>
          <p className="text-[#2E2E2E]/55 max-w-sm mx-auto text-sm">
            A glimpse into the warmth, craft, and community that makes us home.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[180px] gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <div
              key={i}
              className={`relative overflow-hidden rounded-xl bg-[#EDE8E3] cursor-pointer group ${img.span || ""}`}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? "scale(1)" : "scale(0.96)",
                transition: `opacity 0.5s ease ${i * 0.06}s, transform 0.5s ease ${i * 0.06}s`,
              }}
              onClick={() => open(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-[#4E342E]/0 group-hover:bg-[#4E342E]/30 transition-colors duration-300 flex items-center justify-center">
                <span className="text-white text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-sm">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={close}
        >
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-3"
            aria-label="Previous"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            className="relative max-w-4xl max-h-[85vh] w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_IMAGES[lightbox].src.replace("w=600", "w=1200").replace("&h=400", "&h=800").replace("&h=700", "&h=800").replace("&h=500", "&h=700").replace("&h=600", "&h=800")}
              alt={GALLERY_IMAGES[lightbox].alt}
              className="w-full h-full object-contain rounded-xl"
              style={{ maxHeight: "82vh" }}
            />
            <p className="text-white/60 text-xs text-center mt-3">
              {GALLERY_IMAGES[lightbox].alt}
            </p>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-3"
            aria-label="Next"
          >
            <ChevronRight size={22} />
          </button>

          <button
            onClick={close}
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors bg-white/10 hover:bg-white/20 rounded-full p-2"
            aria-label="Close"
          >
            <X size={20} />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5">
            {GALLERY_IMAGES.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); setLightbox(i); }}
                className={`w-1.5 h-1.5 rounded-full transition-colors ${i === lightbox ? "bg-[#C49A6C]" : "bg-white/30"}`}
                aria-label={`Go to image ${i + 1}`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

function Testimonials() {
  const [active, setActive] = useState(0);
  const { ref, visible } = useScrollReveal();

  const prev = () =>
    setActive((a) => (a - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setActive((a) => (a + 1) % TESTIMONIALS.length);

  useEffect(() => {
    const interval = setInterval(() => setActive((a) => (a + 1) % TESTIMONIALS.length), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-[#F8F3ED]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel>Testimonials</SectionLabel>
          <SectionTitle>What Our Guests Say</SectionTitle>
        </div>

        {/* Desktop: 2-up grid */}
        <div className="hidden md:grid md:grid-cols-2 gap-6 mb-12">
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.id}
              className={`bg-white rounded-2xl p-7 shadow-sm transition-all duration-300 border-2 ${
                i === active ? "border-[#C49A6C] shadow-lg" : "border-transparent"
              }`}
              onClick={() => setActive(i)}
              style={{ cursor: "pointer" }}
            >
              <StarRating rating={t.rating} size={16} />
              <p className="text-[#2E2E2E]/70 leading-relaxed mt-4 mb-6 text-sm">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-11 h-11 rounded-full object-cover bg-[#EDE8E3]"
                />
                <div>
                  <p className="font-semibold text-[#2E2E2E] text-sm">{t.name}</p>
                  <p className="text-[#2E2E2E]/45 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: single card */}
        <div className="md:hidden mb-8">
          <div className="bg-white rounded-2xl p-7 shadow-sm border border-[#C49A6C]/30">
            <StarRating rating={TESTIMONIALS[active].rating} size={16} />
            <p className="text-[#2E2E2E]/70 leading-relaxed mt-4 mb-6 text-sm">
              &ldquo;{TESTIMONIALS[active].text}&rdquo;
            </p>
            <div className="flex items-center gap-3">
              <img
                src={TESTIMONIALS[active].avatar}
                alt={TESTIMONIALS[active].name}
                className="w-11 h-11 rounded-full object-cover bg-[#EDE8E3]"
              />
              <div>
                <p className="font-semibold text-[#2E2E2E] text-sm">
                  {TESTIMONIALS[active].name}
                </p>
                <p className="text-[#2E2E2E]/45 text-xs">
                  {TESTIMONIALS[active].role}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full border border-[#4E342E]/20 flex items-center justify-center text-[#4E342E] hover:bg-[#4E342E] hover:text-white transition-colors"
            aria-label="Previous"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`rounded-full transition-all duration-300 ${
                  i === active
                    ? "bg-[#C49A6C] w-6 h-2"
                    : "bg-[#4E342E]/20 w-2 h-2"
                }`}
                aria-label={`Testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button
            onClick={next}
            className="w-10 h-10 rounded-full border border-[#4E342E]/20 flex items-center justify-center text-[#4E342E] hover:bg-[#4E342E] hover:text-white transition-colors"
            aria-label="Next"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

// ─── RESERVATION ──────────────────────────────────────────────────────────────

function Reservation() {
  const { ref, visible } = useScrollReveal();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
  };

  const inputClass =
    "w-full bg-[#F8F3ED] border border-[#4E342E]/15 rounded-xl px-4 py-3 text-sm text-[#2E2E2E] placeholder-[#2E2E2E]/35 focus:outline-none focus:border-[#C49A6C] focus:ring-2 focus:ring-[#C49A6C]/15 transition-all";

  const labelClass = "block text-xs font-semibold text-[#4E342E] mb-1.5 uppercase tracking-wide";

  return (
    <section id="reservation" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Image + info */}
          <div
            ref={ref}
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-24px)",
              transition: "opacity 0.7s ease, transform 0.7s ease",
            }}
          >
            <SectionLabel>Reservations</SectionLabel>
            <SectionTitle>
              Book Your<br />Table Today
            </SectionTitle>
            <p className="text-[#2E2E2E]/60 leading-relaxed mb-8 text-sm">
              Reserve your spot in advance to guarantee the best seats in the house.
              We accommodate groups of up to 20 — contact us directly for larger parties.
            </p>
            <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-[#EDE8E3]">
              <img
                src="https://images.unsplash.com/photo-1567880905822-56f8e06fe630?w=700&h=400&fit=crop&auto=format"
                alt="Cafe interior seating"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(24px)",
              transition: "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-[#F8F3ED] rounded-2xl p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="name">Full Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="jane@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="phone">Phone Number</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={form.phone}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className={labelClass} htmlFor="date">Date</label>
                  <input
                    id="date"
                    name="date"
                    type="date"
                    required
                    value={form.date}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className={labelClass} htmlFor="time">Time</label>
                  <input
                    id="time"
                    name="time"
                    type="time"
                    required
                    value={form.time}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="guests">Number of Guests</label>
                <select
                  id="guests"
                  name="guests"
                  value={form.guests}
                  onChange={handleChange}
                  className={inputClass}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-[#4E342E] text-white font-semibold py-3.5 rounded-xl hover:bg-[#C49A6C] transition-colors duration-300 text-sm flex items-center justify-center gap-2"
              >
                Confirm Reservation <ArrowRight size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success modal */}
      {success && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setSuccess(false)}
        >
          <div
            className="bg-white rounded-2xl p-10 max-w-md w-full text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-16 h-16 bg-[#C49A6C]/15 rounded-full flex items-center justify-center mx-auto mb-5">
              <CheckCircle className="w-8 h-8 text-[#C49A6C]" />
            </div>
            <h3
              className="text-2xl font-bold text-[#4E342E] mb-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Reservation Received!
            </h3>
            <p className="text-[#2E2E2E]/60 text-sm leading-relaxed mb-6">
              Your reservation request has been received. We'll send a
              confirmation to <strong className="text-[#4E342E]">{form.email}</strong> within
              30 minutes. We look forward to seeing you!
            </p>
            <button
              onClick={() => setSuccess(false)}
              className="bg-[#4E342E] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#C49A6C] transition-colors text-sm"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { ref, visible } = useScrollReveal();

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="py-24 md:py-32 bg-[#F8F3ED]">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-12"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel>FAQs</SectionLabel>
          <SectionTitle>Frequently Asked Questions</SectionTitle>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item, i) => (
            <div
              key={i}
              className={`bg-white rounded-2xl overflow-hidden border transition-all duration-300 ${
                openIndex === i ? "border-[#C49A6C]/40 shadow-md" : "border-[#4E342E]/08"
              }`}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left"
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold text-[#2E2E2E] text-sm pr-4">
                  {item.q}
                </span>
                <span
                  className={`shrink-0 w-7 h-7 rounded-full border border-[#4E342E]/15 flex items-center justify-center transition-all duration-300 ${
                    openIndex === i ? "bg-[#4E342E] border-[#4E342E]" : "bg-transparent"
                  }`}
                >
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-300 ${
                      openIndex === i ? "rotate-180 text-white" : "text-[#4E342E]"
                    }`}
                  />
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? "max-h-40" : "max-h-0"
                }`}
              >
                <p className="px-6 pb-5 text-sm text-[#2E2E2E]/60 leading-relaxed">
                  {item.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function Contact() {
  const { ref, visible } = useScrollReveal();

  const details = [
    {
      Icon: MapPin,
      label: "Address",
      lines: ["Jl Cafe Latte"],
    },
    { Icon: Phone, label: "Phone", lines: ["+62 812 3456 7890"] },
    { Icon: Mail, label: "Email", lines: ["hello@cafe.com"] },
    {
      Icon: Clock,
      label: "Hours",
      lines: ["Mon–Fri: 7:00 AM – 9:00 PM", "Sat–Sun: 8:00 AM – 10:00 PM"],
    },
  ];

  return (
    <section id="contact" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div
          ref={ref}
          className="text-center mb-16"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(24px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
        >
          <SectionLabel>Get in Touch</SectionLabel>
          <SectionTitle>Find Us Here</SectionTitle>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact details */}
          <div className="grid sm:grid-cols-2 gap-6">
            {details.map(({ Icon, label, lines }) => (
              <div
                key={label}
                className="bg-[#F8F3ED] rounded-2xl p-6 hover:shadow-md transition-shadow group"
              >
                <div className="w-10 h-10 bg-[#4E342E] rounded-xl flex items-center justify-center mb-4 group-hover:bg-[#C49A6C] transition-colors">
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#C49A6C] mb-2">
                  {label}
                </p>
                {lines.map((line) => (
                  <p key={line} className="text-sm text-[#2E2E2E]/70 leading-snug">
                    {line}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {/* Map placeholder */}
          <div className="rounded-2xl overflow-hidden bg-[#EDE8E3] aspect-[4/3] relative">
            <img
              src="https://images.unsplash.com/photo-1745135802892-aa617b62c28f?w=800&h=600&fit=crop&auto=format"
              alt="Cafe location map area"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl px-8 py-6 text-center shadow-xl">
                <MapPin className="w-8 h-8 text-[#C49A6C] mx-auto mb-2" />
                <p
                  className="font-bold text-[#4E342E] text-lg"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Cafe
                </p>
                <p className="text-[#2E2E2E]/60 text-xs mt-1">
                  Jl Cafe Latte
                </p>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-4 bg-[#4E342E] text-white text-xs font-semibold px-5 py-2 rounded-full hover:bg-[#C49A6C] transition-colors"
                >
                  Get Directions <ArrowRight size={12} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-[#2E1A14] text-white">
      {/* Upper footer */}
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-16 justify-items-center">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 bg-[#C49A6C]/20 rounded-full flex items-center justify-center">
              <Coffee className="w-4 h-4 text-[#C49A6C]" />
            </div>
            <span
              className="font-bold text-lg text-white"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Cafe
            </span>
          </div>
          <p className="text-white/45 text-sm leading-relaxed mb-6">
            Specialty coffee and warmth, crafted daily in the heart of New York City since 2012.
          </p>
          {/* Social */}
          <div className="flex gap-3">
            {[
              { Icon: Instagram, label: "Instagram" },
              { Icon: Facebook, label: "Facebook" },
              { Icon: Twitter, label: "Twitter / X" },
              { Icon: Youtube, label: "YouTube" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="w-9 h-9 bg-white/8 rounded-full flex items-center justify-center text-white/50 hover:bg-[#C49A6C] hover:text-white transition-all duration-300"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-xs uppercase tracking-widest text-[#C49A6C] font-semibold mb-5">
            Quick Links
          </p>
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="text-white/50 hover:text-[#C49A6C] text-sm transition-colors"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Menu categories */}
        <div>
          <p className="text-xs uppercase tracking-widest text-[#C49A6C] font-semibold mb-5">
            Our Menu
          </p>
          <ul className="space-y-3">
            {["Coffee", "Non Coffee", "Desserts", "Snacks", "Seasonal Specials"].map((item) => (
              <li key={item}>
                <button
                  onClick={() => scrollTo("#menu")}
                  className="text-white/50 hover:text-[#C49A6C] text-sm transition-colors"
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-3 text-white/30 text-xs">
          <p>© {new Date().getFullYear()} Cafe All rights reserved.</p>
          <div className="flex gap-5">
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  // Smooth scrolling globally
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
    return () => { document.documentElement.style.scrollBehavior = ""; };
  }, []);

  return (
    <div
      className="min-h-screen bg-background text-foreground antialiased"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      <Navbar />
      <Hero />
      <About />
      <FeaturedMenu />
      <Promotions />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Reservation />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
