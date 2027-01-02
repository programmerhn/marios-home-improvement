import { useState, useEffect, useRef, createContext, useContext } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import {
  Phone,
  Mail,
  Menu,
  X,
  ChevronRight,
  Star,
  CheckCircle2,
  Shield,
  MessageSquare,
  Wrench,
  Zap,
  Droplets,
  HardHat,
  Hammer,
  PaintBucket,
  Home,
  Clock,
  Award,
  ThumbsUp,
  Users,
  Lightbulb,
  Leaf,
  ArrowRight,
  MapPin,
  ChevronDown,
  Globe,
  Building2,
  DollarSign,
  FileCheck,
  Landmark,
  ChevronLeft,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoImg from "@/imports/Logo.jpg";
import galeria1 from "@/imports/galeria1.jpg";
import galeria2 from "@/imports/galeria2.jpg";
import galeria3 from "@/imports/galeria3.jpg";
import galeria4 from "@/imports/galeria4.jpg";
import galeria5 from "@/imports/galeria5.jpg";
import galeria6 from "@/imports/galeria6.jpg";
import galeria7 from "@/imports/galeria7.jpg";
import galeria8 from "@/imports/galeria8.jpg";
import galeria9 from "@/imports/galeria9.jpg";
import galeria10 from "@/imports/galeria10.jpg";

// ─── Types ────────────────────────────────────────────────────────────────────

type Lang = "en" | "es";

// ─── Translations ─────────────────────────────────────────────────────────────

const T = {
  en: {
    topbar: {
      hours: "Mon–Fri 7AM–7PM · 24/7 Emergency",
    },
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      gallery: "Gallery",
      contact: "Contact",
      callNow: "Call Now",
    },
    hero: {
      slides: [
        {
          tag: "Remodeling",
          heading: ["Transform Your", "Home Into a", "Dream Space"],
        },
        {
          tag: "Construction",
          heading: ["Built Right.", "Built to Last.", "Built for You."],
        },
        {
          tag: "Demolition & Repair",
          heading: ["Expert Crews", "For Every Phase", "Of Your Project"],
        },
      ],
      sub: "Expert remodeling, demolition, plumbing, and electrical services in Northern Virginia. Family owned, licensed & insured — free estimates.",
      callUs: "Call Us",
      messageUs: "Message Us",
    },
    trust: [
      "Family Owned & Operated",
      "Free Consultations",
      "Licensed & Insured",
      "5-Star Rated Service",
    ],
    about: {
      label: "About Us",
      heading: ["Your Trusted Home", "Improvement Partner"],
      p1: "Mario's Home Improvement LLC is a family-owned, licensed, and insured contracting company serving the Northern Virginia area. We bring craftsmanship, integrity, and dedication to every project — from small repairs to complete home transformations.",
      p2: "Whether it's demolition, restoration, plumbing, electrical, or a full renovation, our experienced crew handles it all. We're committed to transparent pricing, clean worksites, and results that exceed expectations.",
      checks: ["Licensed & Insured", "Free Estimates", "All Trades In-House", "Emergency Services"],
      cta: "Get a Free Estimate",
    },
    services: {
      label: "What We Do",
      heading: "Our Services",
      sub: "From demolition to full renovation — we handle every trade in-house so your project moves faster, cleaner, and under one contract.",
      details: "Service Details",
      items: [
        {
          title: "Demolition",
          desc: "Safe, controlled demolition of walls, structures, and entire properties. We handle debris removal and site cleanup.",
        },
        {
          title: "Home Restoration",
          desc: "Full structural and aesthetic restoration of residential properties, bringing older homes back to their best condition.",
        },
        {
          title: "Plumbing",
          desc: "Installation, repair, and maintenance of water supply lines, drains, fixtures, and complete sanitary systems.",
        },
        {
          title: "Electrical Work",
          desc: "Residential and commercial electrical installations, panel upgrades, rewiring, and code-compliant certifications.",
        },
        {
          title: "Drywall & Painting",
          desc: "Expert drywall installation, patching, texturing, and professional interior and exterior painting services.",
        },
        {
          title: "General Contracting",
          desc: "Full-scope project management for kitchens, bathrooms, basements, additions, and complete home renovations.",
        },
        {
          title: "Roofing",
          desc: "Roof installation, repair, and replacement using quality materials. We handle leaks, storm damage, full tear-offs, and new construction roofing.",
        },
        {
          title: "Siding",
          desc: "Professional installation and replacement of vinyl, fiber cement, and wood siding to boost curb appeal and protect your home from the elements.",
        },
      ],
    },
    cta: {
      label: "Ready to Start?",
      heading: "Call Now for a Free Estimate!",
      sub: "No obligation. No hidden fees. Just honest advice from experienced pros.",
      email: "Email Us",
    },
    why: {
      label: "Why Mario's?",
      heading: "Why Choose Us",
      items: [
        { title: "Experienced Contractors", desc: "Years of hands-on experience across all trades, delivering results that last." },
        { title: "Clear Communication", desc: "We keep you informed at every step — no surprises, no hidden fees." },
        { title: "Trustworthy & Reliable", desc: "We show up on time, do what we say, and stand behind every job." },
        { title: "Safety First", desc: "OSHA-compliant practices and proper protective measures on every project." },
        { title: "Problem-Solving Expertise", desc: "Complex challenges are our specialty. We find smart solutions fast." },
        { title: "Clean & Respectful", desc: "We treat your home like our own — thorough cleanup after every job." },
      ],
    },
    gallery: {
      label: "Our Work",
      heading: "Project Gallery",
      items: [
        "Roof Tear-Off",
        "Roof Decking & Repair",
        "Deck & Exterior Steps",
        "Kitchen Remodel",
        "Fireplace Installation",
        "Hardwood Floor Installation",
        "Living Room Flooring",
        "Full Room Flooring",
        "Carpet Removal & Prep",
        "Commercial Interior Finish",
      ],
    },
    contact: {
      label: "Get In Touch",
      heading: "Contact Us",
      sub: "Book an obligation-free consultation. We'll review your project and provide a detailed, honest estimate.",
      info: {
        phone: "Phone",
        email: "Email",
        area: "Service Area",
        areaVal: "Virginia, Maryland & Washington D.C.",
        hours: "Hours",
        hoursVal: "Mon–Fri 7AM–7PM · Sat by appt · 24/7 Emergencies",
      },
      payment: "Payment Methods Accepted",
      form: {
        heading: "Send Us a Message",
        name: "Full Name",
        namePh: "John Smith",
        phone: "Phone Number",
        phonePh: "(571) 000-0000",
        email: "Email Address",
        emailPh: "john@example.com",
        service: "Service Needed",
        servicePh: "Select a service…",
        message: "Project Description",
        messagePh: "Describe your project…",
        send: "Send Message",
        privacy: "Your information is protected and never shared with third parties.",
        successTitle: "Message Sent!",
        successSub: "Thanks for reaching out! We'll get back to you within 24 hours.",
      },
    },
    footer: {
      brand: "Family owned & operated. Licensed, bonded, and insured. Serving Northern Virginia with pride.",
      contact: "Contact",
      hours: "Hours",
      hoursRows: [
        { days: "Mon – Fri", hours: "7:00 AM – 7:00 PM" },
        { days: "Saturday", hours: "By Appointment" },
        { days: "Sunday", hours: "Closed" },
        { days: "Emergencies", hours: "24/7 Available" },
      ],
      services: "Services",
      rights: "All rights reserved.",
    },
  },

  es: {
    topbar: {
      hours: "Lun–Vie 7AM–7PM · Emergencias 24/7",
    },
    nav: {
      home: "Inicio",
      about: "Nosotros",
      services: "Servicios",
      gallery: "Galería",
      contact: "Contacto",
      callNow: "Llamar",
    },
    hero: {
      slides: [
        {
          tag: "Remodelaciones",
          heading: ["Transforma Tu", "Hogar en el Espacio", "de tus Sueños"],
        },
        {
          tag: "Construcción",
          heading: ["Construido Bien.", "Construido para Durar.", "Construido para Ti."],
        },
        {
          tag: "Demolición y Reparación",
          heading: ["Equipos Expertos", "Para Cada Fase", "De Tu Proyecto"],
        },
      ],
      sub: "Servicios expertos de remodelación, demolición, fontanería y electricidad en el Norte de Virginia. Empresa familiar, licenciada y asegurada — presupuestos gratis.",
      callUs: "Llamar",
      messageUs: "Escribirnos",
    },
    trust: [
      "Empresa Familiar",
      "Consultas Gratis",
      "Licenciados y Asegurados",
      "Servicio 5 Estrellas",
    ],
    about: {
      label: "Quiénes Somos",
      heading: ["Tu Socio de Confianza", "en Mejoras del Hogar"],
      p1: "Mario's Home Improvement LLC es una empresa familiar, licenciada y asegurada que atiende el área del Norte de Virginia. Aportamos artesanía, integridad y dedicación a cada proyecto — desde reparaciones pequeñas hasta transformaciones completas del hogar.",
      p2: "Ya sea demolición, restauración, fontanería, electricidad o una renovación completa, nuestro equipo con experiencia lo maneja todo. Estamos comprometidos con precios transparentes, sitios de trabajo limpios y resultados que superan las expectativas.",
      checks: ["Licenciados y Asegurados", "Presupuestos Gratis", "Todos los Oficios", "Servicios de Emergencia"],
      cta: "Obtener Presupuesto Gratis",
    },
    services: {
      label: "Lo Que Hacemos",
      heading: "Nuestros Servicios",
      sub: "De la demolición a la renovación completa — manejamos cada oficio internamente para que su proyecto avance más rápido, más limpio y bajo un solo contrato.",
      details: "Ver Detalles",
      items: [
        {
          title: "Demoliciones",
          desc: "Demolición segura y controlada de paredes, estructuras y propiedades completas. Nos encargamos de la remoción de escombros y limpieza del sitio.",
        },
        {
          title: "Restauración de Viviendas",
          desc: "Restauración estructural y estética completa de propiedades residenciales, devolviendo a las casas antiguas su mejor condición.",
        },
        {
          title: "Fontanería",
          desc: "Instalación, reparación y mantenimiento de tuberías de agua, desagüe, accesorios y sistemas sanitarios completos.",
        },
        {
          title: "Electricidad",
          desc: "Instalaciones eléctricas residenciales y comerciales, actualización de paneles, recableado y certificaciones conforme a código.",
        },
        {
          title: "Drywall y Pintura",
          desc: "Instalación experta de drywall, reparación, texturizado y servicios profesionales de pintura interior y exterior.",
        },
        {
          title: "Contratista General",
          desc: "Gestión integral de proyectos: cocinas, baños, sótanos, ampliaciones y renovaciones completas del hogar.",
        },
        {
          title: "Techos (Roofing)",
          desc: "Instalación, reparación y reemplazo de techos con materiales de calidad. Atendemos goteras, daños por tormentas, desmontaje completo y techos en obra nueva.",
        },
        {
          title: "Revestimiento (Siding)",
          desc: "Instalación y reemplazo profesional de revestimiento de vinilo, fibrocemento y madera para mejorar el aspecto exterior y proteger su hogar.",
        },
      ],
    },
    cta: {
      label: "¿Listo para Empezar?",
      heading: "¡Llame Ahora para un Presupuesto Gratis!",
      sub: "Sin compromiso. Sin cargos ocultos. Solo asesoría honesta de profesionales con experiencia.",
      email: "Escribirnos",
    },
    why: {
      label: "¿Por Qué Mario's?",
      heading: "Por Qué Elegirnos",
      items: [
        { title: "Contratistas con Experiencia", desc: "Años de experiencia práctica en todos los oficios, entregando resultados que duran." },
        { title: "Comunicación Clara", desc: "Le mantenemos informado en cada paso — sin sorpresas, sin tarifas ocultas." },
        { title: "Confiables y Puntuales", desc: "Llegamos a tiempo, cumplimos lo prometido y respaldamos cada trabajo." },
        { title: "Seguridad Primero", desc: "Prácticas conformes a OSHA y medidas de protección adecuadas en cada proyecto." },
        { title: "Experiencia en Resolución", desc: "Los desafíos complejos son nuestra especialidad. Encontramos soluciones rápidas e inteligentes." },
        { title: "Limpieza y Respeto", desc: "Tratamos su hogar como el nuestro — limpieza completa después de cada trabajo." },
      ],
    },
    gallery: {
      label: "Nuestro Trabajo",
      heading: "Galería de Proyectos",
      items: [
        "Retiro de Techo",
        "Reparación de Techo",
        "Escaleras y Terraza Exterior",
        "Remodelación de Cocina",
        "Instalación de Chimenea",
        "Instalación de Piso de Madera",
        "Piso en Sala Principal",
        "Renovación de Pisos",
        "Retiro de Alfombra y Preparación",
        "Acabado Interior Comercial",
      ],
    },
    contact: {
      label: "Contáctenos",
      heading: "Contáctenos",
      sub: "Reserve una consulta sin compromiso. Revisaremos su proyecto y le proporcionaremos un presupuesto detallado y honesto.",
      info: {
        phone: "Teléfono",
        email: "Correo Electrónico",
        area: "Área de Servicio",
        areaVal: "Virginia, Maryland y Washington D.C.",
        hours: "Horario",
        hoursVal: "Lun–Vie 7AM–7PM · Sáb con cita · Emergencias 24/7",
      },
      payment: "Métodos de Pago Aceptados",
      form: {
        heading: "Envíenos un Mensaje",
        name: "Nombre Completo",
        namePh: "Juan García",
        phone: "Número de Teléfono",
        phonePh: "(571) 000-0000",
        email: "Correo Electrónico",
        emailPh: "juan@ejemplo.com",
        service: "Servicio Necesario",
        servicePh: "Seleccionar un servicio…",
        message: "Descripción del Proyecto",
        messagePh: "Describa su proyecto…",
        send: "Enviar Mensaje",
        privacy: "Su información está protegida y no se comparte con terceros.",
        successTitle: "¡Mensaje Enviado!",
        successSub: "¡Gracias por contactarnos! Le responderemos en menos de 24 horas.",
      },
    },
    footer: {
      brand: "Empresa familiar. Licenciada, afianzada y asegurada. Sirviendo al Norte de Virginia con orgullo.",
      contact: "Contacto",
      hours: "Horario",
      hoursRows: [
        { days: "Lun – Vie", hours: "7:00 AM – 7:00 PM" },
        { days: "Sábado", hours: "Con cita previa" },
        { days: "Domingo", hours: "Cerrado" },
        { days: "Emergencias", hours: "Disponibles 24/7" },
      ],
      services: "Servicios",
      rights: "Todos los derechos reservados.",
    },
  },
} as const;

// ─── Context ──────────────────────────────────────────────────────────────────

const LangCtx = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "en",
  setLang: () => {},
});

function useLang() {
  return useContext(LangCtx);
}

function useT() {
  const { lang } = useLang();
  return T[lang];
}

// ─── Constants (non-translatable) ────────────────────────────────────────────

const PHONE = "(571) 274-2030";
const EMAIL = "mhomeimprovementllc@gmail.com";
const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61588084812029";

const SERVICE_IMAGES = [
  "1504307651254-35680f356dfd",
  "1600585154340-be6161a56a0c",
  "1517646287270-a5a9ca602e5c",
  "1621905252507-b35492cc74b4",
  "1558618666-fcd25c85cd64",
  "1484154218962-a197022b5858",
  "1635424824849-1b09bdcc55b1",
  "1617357283170-d924176b7f92",
];

const SERVICE_ICONS = [Hammer, Home, Droplets, Zap, PaintBucket, Wrench, HardHat, Building2];

const GALLERY_IMAGES = [
  galeria1,
  galeria2,
  galeria3,
  galeria4,
  galeria5,
  galeria6,
  galeria7,
  galeria8,
  galeria9,
  galeria10,
];

const HERO_IMAGES = [
  "1600566753190-17f0baa2a6c3",
  "1531834685032-c34bf0d84c77",
  "1504307651254-35680f356dfd",
];

const TRUST_ICONS = [Users, Star, Shield, Award];

const WHY_ICONS = [Award, MessageSquare, ThumbsUp, Shield, Lightbulb, Leaf];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[70] origin-left pointer-events-none"
      style={{
        scaleX,
        background: "linear-gradient(90deg, rgba(201,162,39,0.5), #F6DC8C, #C9A227)",
        boxShadow: "0 0 10px rgba(201,162,39,0.55)",
      }}
    />
  );
}

function GoldDivider() {
  return (
    <div className="flex items-center gap-3 justify-center my-4" aria-hidden="true">
      <div
        className="h-px w-16"
        style={{ background: "linear-gradient(to left, #C9A227, transparent)" }}
      />
      <div className="w-2 h-2 rotate-45 bg-primary shadow-[0_0_8px_rgba(201,162,39,0.65)]" />
      <div
        className="h-px w-16"
        style={{ background: "linear-gradient(to right, #C9A227, transparent)" }}
      />
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p
      className="text-primary uppercase tracking-[0.2em] text-sm font-bold text-center"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {children}
    </p>
  );
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="text-3xl md:text-4xl font-black text-center leading-tight text-foreground"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {children}
    </h2>
  );
}

// ─── Lang Toggle ──────────────────────────────────────────────────────────────

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center gap-1 border border-border rounded-sm overflow-hidden">
      {(["en", "es"] as Lang[]).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider transition-colors ${
            lang === l
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground"
          }`}
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {l}
        </button>
      ))}
    </div>
  );
}

// ─── Top Bar ──────────────────────────────────────────────────────────────────

function TopBar() {
  const t = useT();
  return (
    <div className="bg-primary text-primary-foreground text-sm py-2 px-6">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-6">
          <a
            href={`tel:${PHONE}`}
            className="flex items-center gap-2 font-bold hover:opacity-80 transition-opacity"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <Phone size={14} />
            {PHONE}
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="hidden md:flex items-center gap-2 hover:opacity-80 transition-opacity"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <Mail size={14} />
            {EMAIL}
          </a>
        </div>
        <div className="flex items-center gap-2" style={{ fontFamily: "'Montserrat', sans-serif" }}>
          <Clock size={13} />
          <span className="text-xs font-medium">{t.topbar.hours}</span>
        </div>
      </div>
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useT();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/85 backdrop-blur-md shadow-xl shadow-black/40 border-b border-primary/20"
          : "bg-card/95 backdrop-blur-sm border-b border-border"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 flex-shrink-0">
          <ImageWithFallback
            src={logoImg}
            alt="Mario's Home Improvement LLC logo"
            className="h-14 w-14 object-contain"
          />
          <div className="hidden sm:block">
            <div
              className="text-primary font-black leading-tight text-lg"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              MARIO&apos;S
            </div>
            <div
              className="text-foreground text-xs font-semibold leading-tight tracking-wider"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              HOME IMPROVEMENT LLC
            </div>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative py-1 text-foreground/80 hover:text-primary text-sm font-semibold tracking-wider transition-colors uppercase after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <LangToggle />
          <a
            href={`tel:${PHONE}`}
            className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-3 font-bold text-sm hover:bg-primary/90 transition-colors uppercase tracking-wide"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <Phone size={15} />
            {t.nav.callNow}
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-3">
          <LangToggle />
          <button
            className="text-foreground p-1"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-card border-t border-border">
          <nav className="flex flex-col">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="px-6 py-4 text-foreground font-semibold uppercase tracking-wider hover:text-primary hover:bg-secondary transition-colors border-b border-border text-sm"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {l.label}
              </a>
            ))}
            <div className="px-6 py-5">
              <a
                href={`tel:${PHONE}`}
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground w-full py-3 font-bold text-sm uppercase tracking-wide"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                <Phone size={15} /> {PHONE}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [state, setState] = useState({ index: 0, prevIndex: 0, tick: 0 });
  const t = useT();
  const { index: slide, prevIndex, tick } = state;

  // Preload all hero images once so no frame ever flashes while decoding
  useEffect(() => {
    HERO_IMAGES.forEach((img) => {
      const preload = new Image();
      preload.src = `https://images.unsplash.com/photo-${img}?w=1800&h=1000&fit=crop&auto=format`;
    });
  }, []);

  const goToSlide = (next: number) => {
    setState((s) =>
      next === s.index ? s : { index: next, prevIndex: s.index, tick: s.tick + 1 }
    );
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setState((s) => ({
        index: (s.index + 1) % HERO_IMAGES.length,
        prevIndex: s.index,
        tick: s.tick + 1,
      }));
    }, 6500);
    return () => clearTimeout(timer);
  }, [tick]);

  const current = t.hero.slides[slide];
  const prevSrc = `https://images.unsplash.com/photo-${HERO_IMAGES[prevIndex]}?w=1800&h=1000&fit=crop&auto=format`;
  const currSrc = `https://images.unsplash.com/photo-${HERO_IMAGES[slide]}?w=1800&h=1000&fit=crop&auto=format`;

  return (
    <section
      id="home"
      className="relative h-[620px] sm:h-[680px] lg:h-[88vh] lg:min-h-[680px] lg:max-h-[860px] flex items-center overflow-hidden bg-background"
    >
      {/* Dual-layer seamless crossfade inside a fixed-height container so images never resize */}
      <div className="absolute inset-0">
        <img
          src={prevSrc}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <motion.div
          key={tick}
          className="absolute inset-0 will-change-opacity"
          initial={tick === 0 ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2.2, ease: [0.4, 0, 0.2, 1] }}
        >
          <img
            src={currSrc}
            alt={t.hero.slides[slide].tag}
            loading="eager"
            decoding="sync"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </motion.div>
        {/* Single static cinematic vignette + warm gold ambient light */}
        <div className="absolute inset-0 z-[3] hero-vignette pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 w-full">
        <div className="max-w-3xl">
          {/* Grid stacking keeps exact height & prevents subtitle/buttons from jumping */}
          <div className="relative h-[220px] sm:h-[260px] lg:h-[310px] mb-6 flex items-end">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide}
                className="w-full"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
              >
                <div
                  className="inline-flex items-center gap-2 bg-primary/20 border border-primary/40 text-primary px-4 py-2 text-xs font-bold uppercase tracking-widest mb-5"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  <Star size={12} fill="currentColor" />
                  {current.tag}
                </div>

                <h1
                  className="text-foreground font-black leading-[1.02]"
                  style={{
                    fontFamily: "'Montserrat', sans-serif",
                    fontSize: "clamp(2.25rem, 5.4vw, 4.75rem)",
                  }}
                >
                  {current.heading.map((line, i) => (
                    <span key={i} className="block">
                      {i === 1 ? <span className="text-primary">{line}</span> : line}
                    </span>
                  ))}
                </h1>
              </motion.div>
            </AnimatePresence>
          </div>

          <p
            className="text-foreground/70 text-lg leading-relaxed mb-10 max-w-lg"
            style={{ fontFamily: "'Open Sans', sans-serif", fontWeight: 300 }}
          >
            {t.hero.sub}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors text-sm"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <Phone size={16} /> {t.hero.callUs}
            </a>
            <a
              href="#contact"
              className="flex items-center gap-3 border-2 border-primary text-primary px-8 py-4 font-bold uppercase tracking-widest hover:bg-primary hover:text-primary-foreground transition-colors text-sm"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              <MessageSquare size={16} /> {t.hero.messageUs}
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-10">
        {HERO_IMAGES.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            className={`relative overflow-hidden transition-all duration-500 ${
              i === slide ? "w-14 h-[3px] bg-foreground/25" : "w-6 h-[3px] bg-foreground/25 hover:bg-primary/50"
            }`}
            aria-label={`Slide ${i + 1}`}
          >
            {i === slide && (
              <span
                key={tick}
                className="cinematic-progress-fill block w-full h-full bg-primary"
              />
            )}
          </button>
        ))}
      </div>

      <div className="absolute bottom-8 right-8 hidden md:flex flex-col items-center gap-2 z-10 pointer-events-none" aria-hidden="true">
        <span
          className="text-[10px] tracking-[0.28em] uppercase text-primary/70"
          style={{ fontFamily: "'Montserrat', sans-serif", writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
        <div className="w-px h-10 bg-foreground/15 overflow-hidden">
          <div className="cinematic-scroll-line w-full h-full bg-gradient-to-b from-primary to-primary/20" />
        </div>
      </div>
    </section>
  );
}

// ─── Trust Bar ────────────────────────────────────────────────────────────────

function TrustBar() {
  const t = useT();
  return (
    <section className="bg-primary py-6 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {t.trust.map((label, i) => {
          const Icon = TRUST_ICONS[i];
          return (
            <motion.div
              key={label}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.4 }}
              className="flex items-center gap-3 justify-center md:justify-start"
            >
              <div className="w-10 h-10 rounded-full bg-primary-foreground/15 border border-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                <Icon size={17} strokeWidth={1.6} className="text-primary-foreground" />
              </div>
              <span
                className="text-primary-foreground font-bold text-sm leading-tight"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {label}
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────

function About() {
  const t = useT();
  return (
    <section id="about" className="bg-background py-24 px-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          className="relative"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <div className="relative p-2">
            {/* Subtle architectural gold corner accents */}
            <div className="pointer-events-none absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-primary/60" aria-hidden="true" />
            <div className="pointer-events-none absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-primary/60" aria-hidden="true" />
            <div className="aspect-[4/3] overflow-hidden bg-secondary relative">
              <img
                src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=900&h=675&fit=crop&auto=format"
                alt="Mario's Home Improvement team at work"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/45 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>
          <div className="absolute -bottom-6 -right-4 md:-right-8 bg-card border border-border p-4 shadow-2xl flex items-center gap-4 max-w-[220px]">
            <ImageWithFallback
              src={logoImg}
              alt="Mario's Home Improvement LLC"
              className="w-16 h-16 object-contain flex-shrink-0"
            />
            <div>
              <div
                className="text-primary font-black text-sm leading-tight"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                MARIO&apos;S
              </div>
              <div
                className="text-foreground/70 text-xs leading-tight mt-0.5"
                style={{ fontFamily: "'Open Sans', sans-serif" }}
              >
                Home Improvement LLC
              </div>
              <div className="flex gap-0.5 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={10} className="text-primary fill-primary" />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="pt-4 lg:pt-0"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
        >
          <SectionLabel>{t.about.label}</SectionLabel>
          <GoldDivider />
          <h2
            className="text-3xl md:text-4xl font-black text-center leading-tight text-foreground"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {t.about.heading[0]}
            <br />
            {t.about.heading[1]}
          </h2>

          <p
            className="text-foreground/70 text-base leading-relaxed mt-6 mb-4"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            {t.about.p1}
          </p>
          <p
            className="text-foreground/70 text-base leading-relaxed mb-8"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            {t.about.p2}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {t.about.checks.map((item, i) => (
              <motion.div
                key={item}
                className="flex items-center gap-3"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.5 }}
              >
                <CheckCircle2 size={16} className="text-primary flex-shrink-0" />
                <span
                  className="text-foreground text-sm font-semibold"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {item}
                </span>
              </motion.div>
            ))}
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-7 py-4 font-bold uppercase tracking-wider hover:bg-primary/90 transition-colors text-sm"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            {t.about.cta} <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

// ─── Services ─────────────────────────────────────────────────────────────────

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" },
  }),
};

function Services() {
  const t = useT();
  return (
    <section id="services" className="bg-card py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Animated header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionLabel>{t.services.label}</SectionLabel>
          <GoldDivider />
          <SectionHeading>{t.services.heading}</SectionHeading>
          <p
            className="text-foreground/60 text-center mt-4 max-w-2xl mx-auto leading-relaxed"
            style={{ fontFamily: "'Open Sans', sans-serif" }}
          >
            {t.services.sub}
          </p>
        </motion.div>

        {/* Staggered cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
          {t.services.items.map((svc, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
            >
              <ServiceCard
                title={svc.title}
                desc={svc.desc}
                detailsLabel={t.services.details}
                img={SERVICE_IMAGES[i]}
                Icon={SERVICE_ICONS[i]}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  title,
  desc,
  detailsLabel,
  img,
  Icon,
}: {
  title: string;
  desc: string;
  detailsLabel: string;
  img: string;
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}) {
  const [hov, setHov] = useState(false);
  return (
    <div
      className={`relative overflow-hidden border border-border bg-secondary transition-all duration-500 cursor-default ${
        hov ? "border-primary/60 shadow-2xl shadow-primary/10 -translate-y-1" : ""
      }`}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      <div className="h-52 overflow-hidden bg-secondary relative">
        <img
          src={`https://images.unsplash.com/photo-${img}?w=600&h=400&fit=crop&auto=format`}
          alt={title}
          className={`w-full h-full object-cover transition-transform duration-700 ease-out ${hov ? "scale-110" : "scale-100"}`}
        />
        {/* Seamless blend from photo into card body */}
        <div className="absolute inset-0 bg-gradient-to-t from-secondary via-background/35 to-background/20" />
        <div
          className={`absolute top-4 left-4 w-11 h-11 rounded-sm flex items-center justify-center transition-all duration-300 ${
            hov
              ? "bg-primary shadow-lg shadow-primary/30"
              : "icon-badge-modern backdrop-blur-md"
          }`}
        >
          <Icon size={20} strokeWidth={1.5} className={hov ? "text-primary-foreground" : "text-primary"} />
        </div>
      </div>
      <div className="bg-secondary p-6 pt-3">
        <h3
          className="text-foreground font-black text-lg mb-2"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {title}
        </h3>
        <p
          className="text-foreground/60 text-sm leading-relaxed mb-5"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {desc}
        </p>
        <a
          href="#contact"
          className={`inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider transition-colors ${
            hov ? "text-primary" : "text-foreground/50"
          }`}
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {detailsLabel} <ChevronRight size={13} strokeWidth={1.8} />
        </a>
      </div>
      {/* Subtle gold reveal line on hover */}
      <div
        className={`h-[2px] w-full bg-gradient-to-r from-transparent via-primary to-transparent transition-opacity duration-500 ${
          hov ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────

function CTABanner() {
  const t = useT();
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1800&h=600&fit=crop&auto=format"
          alt="Construction background"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 50%, rgba(201,162,39,0.14) 0%, rgba(11,24,41,0.88) 55%, rgba(11,24,41,0.95) 100%)",
          }}
        />
      </div>
      <motion.div
        className="relative z-10 max-w-5xl mx-auto text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.4 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <p
          className="text-primary uppercase tracking-[0.2em] text-sm font-bold mb-3"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          {t.cta.label}
        </p>
        <h2
          className="text-foreground font-black mb-4 leading-tight"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
          }}
        >
          {t.cta.heading}
        </h2>
        <p
          className="text-foreground/60 mb-10 text-lg"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {t.cta.sub}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={`tel:${PHONE}`}
            className="flex items-center gap-3 bg-primary text-primary-foreground px-10 py-5 font-black text-lg uppercase tracking-wider hover:bg-primary/90 transition-colors"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <Phone size={20} /> {PHONE}
          </a>
          <a
            href="#contact"
            className="flex items-center gap-3 border-2 border-primary text-primary px-8 py-5 font-bold uppercase tracking-wider hover:bg-primary hover:text-primary-foreground transition-colors text-sm"
            style={{ fontFamily: "'Montserrat', sans-serif" }}
          >
            <Mail size={16} /> {t.cta.email}
          </a>
        </div>
      </motion.div>
    </section>
  );
}

// ─── Why Choose Us ────────────────────────────────────────────────────────────

function WhyUs() {
  const t = useT();
  return (
    <section className="bg-background py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionLabel>{t.why.label}</SectionLabel>
          <GoldDivider />
          <SectionHeading>{t.why.heading}</SectionHeading>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">
          {t.why.items.map(({ title, desc }, i) => {
            const Icon = WHY_ICONS[i];
            return (
              <motion.div
                key={title}
                className="flex gap-5"
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
              >
                <div className="w-12 h-12 rounded-sm icon-badge-modern flex items-center justify-center flex-shrink-0 mt-1 transition-transform duration-300 hover:scale-105">
                  <Icon size={20} strokeWidth={1.5} className="text-primary" />
                </div>
                <div>
                  <h3
                    className="text-foreground font-black text-base mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-foreground/60 text-sm leading-relaxed"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    {desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── Gallery ──────────────────────────────────────────────────────────────────

function GalleryLightbox({
  index,
  onClose,
  onNavigate,
}: {
  index: number | null;
  onClose: () => void;
  onNavigate: (next: number) => void;
}) {
  const t = useT();
  const { lang } = useLang();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const total = GALLERY_IMAGES.length;

  // Open / close the native modal dialog in sync with state
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) dialog.showModal();
    if (index === null && dialog.open) dialog.close();
  }, [index]);

  // Reset zoom whenever the photo changes
  useEffect(() => {
    setZoomed(false);
    setOrigin("50% 50%");
  }, [index]);

  const prev = () => index !== null && onNavigate((index - 1 + total) % total);
  const next = () => index !== null && onNavigate((index + 1) % total);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
    if (e.key === "ArrowRight") { e.preventDefault(); next(); }
  };

  const updateOrigin = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOrigin(`${x}% ${y}%`);
  };

  const labels =
    lang === "es"
      ? { close: "Cerrar", prev: "Foto anterior", next: "Foto siguiente", zoomIn: "Clic para ampliar", zoomOut: "Clic para reducir" }
      : { close: "Close", prev: "Previous photo", next: "Next photo", zoomIn: "Click to zoom in", zoomOut: "Click to zoom out" };

  const btn =
    "flex items-center justify-center w-12 h-12 rounded-full bg-background/70 border border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-colors";

  return (
    <dialog
      ref={dialogRef}
      className="gallery-lightbox"
      aria-label={index !== null ? t.gallery.items[index] : t.gallery.heading}
      {...({ closedby: "any" } as Record<string, string>)}
      onClose={onClose}
      onKeyDown={handleKeyDown}
      onClick={(e) => {
        // Full-screen dialog: clicks on the empty area act as light dismiss in every browser
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {index !== null && (
        <div className="relative w-full h-full flex flex-col items-center justify-center gap-4 p-4 md:p-10 pointer-events-none">
          {/* Top bar */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
            <span
              className="text-foreground/80 text-sm font-semibold tracking-widest"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {index + 1} / {total}
            </span>
            <button type="button" autoFocus onClick={onClose} aria-label={labels.close} className={btn}>
              <X size={22} />
            </button>
          </div>

          {/* Image */}
          <div
            className={`relative overflow-hidden max-w-[92vw] max-h-[78vh] pointer-events-auto shadow-2xl ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
            onClick={(e) => {
              updateOrigin(e);
              setZoomed((z) => !z);
            }}
            onPointerMove={(e) => zoomed && updateOrigin(e)}
            title={zoomed ? labels.zoomOut : labels.zoomIn}
          >
            <motion.img
              key={index}
              src={GALLERY_IMAGES[index]}
              alt={t.gallery.items[index]}
              className="block max-w-[92vw] max-h-[78vh] w-auto h-auto object-contain select-none"
              draggable={false}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: zoomed ? 2.2 : 1 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              style={{ transformOrigin: origin }}
            />
          </div>

          {/* Caption */}
          <div className="flex items-center gap-3 pointer-events-auto">
            <div className="w-6 h-0.5 bg-primary" />
            <span
              className="text-foreground font-bold text-sm uppercase tracking-wider"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              {t.gallery.items[index]}
            </span>
            <span className="text-foreground/50 hidden sm:flex items-center gap-1 text-xs">
              {zoomed ? <ZoomOut size={14} /> : <ZoomIn size={14} />}
              {zoomed ? labels.zoomOut : labels.zoomIn}
            </span>
          </div>

          {/* Prev / Next */}
          <button
            type="button"
            onClick={prev}
            aria-label={labels.prev}
            className={`${btn} absolute left-3 md:left-6 top-1/2 -translate-y-1/2 pointer-events-auto`}
          >
            <ChevronLeft size={26} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={labels.next}
            className={`${btn} absolute right-3 md:right-6 top-1/2 -translate-y-1/2 pointer-events-auto`}
          >
            <ChevronRight size={26} />
          </button>
        </div>
      )}
    </dialog>
  );
}

function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const t = useT();
  return (
    <section id="gallery" className="bg-card py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.4 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SectionLabel>{t.gallery.label}</SectionLabel>
          <GoldDivider />
          <SectionHeading>{t.gallery.heading}</SectionHeading>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-14">
          {GALLERY_IMAGES.map((img, i) => {
            const col = i % 5;
            const slideFrom =
              col === 0 ? { x: -40, opacity: 0 } :
              col === 4 ? { x: 40, opacity: 0 } :
                          { y: 40, opacity: 0 };
            return (
            <motion.div
              key={i}
              className="relative aspect-square overflow-hidden bg-secondary"
              initial={slideFrom}
              whileInView={{ x: 0, y: 0, opacity: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.55, delay: col * 0.06, ease: "easeOut" }}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={t.gallery.items[i]}
                className="group block w-full h-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2"
              >
                <img
                  src={img}
                  alt={t.gallery.items[i]}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 group-focus-visible:scale-110"
                />
                <div className="absolute inset-0 bg-background/70 flex flex-col justify-between p-5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300">
                  <div className="self-end flex items-center justify-center w-10 h-10 rounded-full border border-primary/60 text-primary bg-background/60">
                    <ZoomIn size={18} />
                  </div>
                  <div className="text-left">
                    <div className="w-6 h-0.5 bg-primary mb-2" />
                    <span
                      className="text-foreground font-bold text-sm uppercase tracking-wider"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {t.gallery.items[i]}
                    </span>
                  </div>
                </div>
              </button>
            </motion.div>
            );
          })}
        </div>
      </div>

      <GalleryLightbox index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────

function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", service: "", message: "" });
  const t = useT();
  const f = t.contact.form;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="bg-background py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionLabel>{t.contact.label}</SectionLabel>
        <GoldDivider />
        <SectionHeading>{t.contact.heading}</SectionHeading>
        <p
          className="text-foreground/60 text-center mt-4 max-w-xl mx-auto"
          style={{ fontFamily: "'Open Sans', sans-serif" }}
        >
          {t.contact.sub}
        </p>

        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 mt-14">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="space-y-8 mb-12">
              {[
                { label: t.contact.info.phone, value: PHONE, href: `tel:${PHONE}`, Icon: Phone },
                { label: t.contact.info.email, value: EMAIL, href: `mailto:${EMAIL}`, Icon: Mail },
                { label: t.contact.info.area, value: t.contact.info.areaVal, href: undefined, Icon: MapPin },
                { label: t.contact.info.hours, value: t.contact.info.hoursVal, href: undefined, Icon: Clock },
              ].map(({ label, value, href, Icon }) => (
                <div key={label} className="flex gap-5 items-start">
                  <div className="w-11 h-11 rounded-sm icon-badge-modern flex items-center justify-center flex-shrink-0">
                    <Icon size={18} strokeWidth={1.5} className="text-primary" />
                  </div>
                  <div>
                    <div
                      className="text-primary text-xs font-bold uppercase tracking-widest mb-1"
                      style={{ fontFamily: "'Montserrat', sans-serif" }}
                    >
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        className="text-foreground text-base hover:text-primary transition-colors"
                        style={{ fontFamily: "'Open Sans', sans-serif" }}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="text-foreground text-base" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                        {value}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-border p-6">
              <p
                className="text-primary text-xs font-bold uppercase tracking-widest mb-4"
                style={{ fontFamily: "'Montserrat', sans-serif" }}
              >
                {t.contact.payment}
              </p>
              <div className="grid grid-cols-2 gap-3">
                <PaymentBadge
                  label="Zelle"
                  color="#6D1ED4"
                  icon={
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M17.541 6H13.12l-7.666 9h4.005L3 15v3h6.459l7.666-9H13.12L21 9V6z" />
                    </svg>
                  }
                />
                <PaymentBadge
                  label="Cash"
                  color="#16a34a"
                  icon={<DollarSign size={16} />}
                />
                <PaymentBadge
                  label="Check"
                  color="#1d4ed8"
                  icon={<FileCheck size={16} />}
                />
                <PaymentBadge
                  label="Bank Transfer"
                  color="#0e7490"
                  icon={<Landmark size={16} />}
                />
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            className="bg-card border border-border p-8 md:p-10"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          >
            {sent ? (
              <div className="flex flex-col items-center justify-center py-16 text-center h-full">
                <CheckCircle2 size={48} className="text-primary mb-5" />
                <h3
                  className="text-foreground text-2xl font-black mb-3"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {f.successTitle}
                </h3>
                <p className="text-foreground/60" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                  {f.successSub}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3
                  className="text-foreground font-black text-xl mb-6"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {f.heading}
                </h3>
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label={f.name} id="name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder={f.namePh} />
                  <Field label={f.phone} id="phone" type="tel" value={form.phone} onChange={(v) => setForm({ ...form, phone: v })} placeholder={f.phonePh} />
                </div>
                <Field label={f.email} id="email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder={f.emailPh} />
                <div>
                  <label
                    htmlFor="service"
                    className="block text-foreground/60 text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {f.service}
                  </label>
                  <select
                    id="service"
                    value={form.service}
                    onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className="w-full bg-secondary border border-border text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  >
                    <option value="">{f.servicePh}</option>
                    {t.services.items.map((s) => (
                      <option key={s.title} value={s.title}>{s.title}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-foreground/60 text-xs font-bold uppercase tracking-widest mb-2"
                    style={{ fontFamily: "'Montserrat', sans-serif" }}
                  >
                    {f.message}
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder={f.messagePh}
                    className="w-full bg-secondary border border-border text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none placeholder:text-foreground/30"
                    style={{ fontFamily: "'Open Sans', sans-serif" }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 font-black uppercase tracking-widest hover:bg-primary/90 transition-colors flex items-center justify-center gap-3 text-sm"
                  style={{ fontFamily: "'Montserrat', sans-serif" }}
                >
                  {f.send} <ArrowRight size={16} />
                </button>
                <p
                  className="text-foreground/40 text-xs text-center"
                  style={{ fontFamily: "'Open Sans', sans-serif" }}
                >
                  {f.privacy}
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  id,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  id: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-foreground/60 text-xs font-bold uppercase tracking-widest mb-2"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-secondary border border-border text-foreground px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-foreground/30"
        style={{ fontFamily: "'Open Sans', sans-serif" }}
      />
    </div>
  );
}

// ─── Payment Badge ────────────────────────────────────────────────────────────

function PaymentBadge({
  label,
  color,
  icon,
}: {
  label: string;
  color: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 bg-secondary border border-border px-4 py-3 rounded-sm">
      <div
        className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 text-white"
        style={{ backgroundColor: color }}
      >
        {icon}
      </div>
      <span
        className="text-foreground text-sm font-semibold"
        style={{ fontFamily: "'Montserrat', sans-serif" }}
      >
        {label}
      </span>
    </div>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  const t = useT();
  return (
    <footer className="bg-card border-t border-border">
      <motion.div
        className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 lg:grid-cols-4 gap-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div>
          <div className="flex items-center gap-3 mb-4">
            <ImageWithFallback src={logoImg} alt="Mario's Home Improvement LLC" className="w-14 h-14 object-contain" />
            <div>
              <div className="text-primary font-black text-base" style={{ fontFamily: "'Montserrat', sans-serif" }}>MARIO&apos;S</div>
              <div className="text-foreground/70 text-xs" style={{ fontFamily: "'Montserrat', sans-serif" }}>HOME IMPROVEMENT LLC</div>
            </div>
          </div>
          <p className="text-foreground/50 text-sm leading-relaxed" style={{ fontFamily: "'Open Sans', sans-serif" }}>
            {t.footer.brand}
          </p>
        </div>

        <div>
          <h4 className="text-primary font-bold text-sm uppercase tracking-widest mb-5" style={{ fontFamily: "'Montserrat', sans-serif" }}>{t.footer.contact}</h4>
          <ul className="space-y-3">
            <li>
              <a href={`tel:${PHONE}`} className="flex items-center gap-2 text-foreground/60 text-sm hover:text-primary transition-colors" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                <Phone size={13} className="text-primary" /> {PHONE}
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 text-foreground/60 text-sm hover:text-primary transition-colors" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                <Mail size={13} className="text-primary" /> {EMAIL}
              </a>
            </li>
            <li className="flex items-start gap-2 text-foreground/60 text-sm" style={{ fontFamily: "'Open Sans', sans-serif" }}>
              <MapPin size={13} className="text-primary mt-0.5 flex-shrink-0" /> Northern Virginia
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-primary font-bold text-sm uppercase tracking-widest mb-5" style={{ fontFamily: "'Montserrat', sans-serif" }}>{t.footer.hours}</h4>
          <ul className="space-y-2">
            {t.footer.hoursRows.map(({ days, hours }) => (
              <li key={days} className="flex justify-between text-sm gap-4" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                <span className="text-foreground/50">{days}</span>
                <span className="text-foreground font-medium">{hours}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-primary font-bold text-sm uppercase tracking-widest mb-5" style={{ fontFamily: "'Montserrat', sans-serif" }}>{t.footer.services}</h4>
          <ul className="space-y-2">
            {t.services.items.map((s) => (
              <li key={s.title}>
                <a href="#services" className="flex items-center gap-2 text-foreground/50 text-sm hover:text-primary transition-colors" style={{ fontFamily: "'Open Sans', sans-serif" }}>
                  <ChevronRight size={12} className="text-primary" /> {s.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>

      <div className="border-t border-border px-6 py-5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-foreground/40 text-xs" style={{ fontFamily: "'Open Sans', sans-serif" }}>
            © {new Date().getFullYear()} Mario&apos;s Home Improvement LLC — {t.footer.rights}
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service"].map((l) => (
              <a key={l} href="#" className="text-foreground/40 text-xs hover:text-primary transition-colors" style={{ fontFamily: "'Open Sans', sans-serif" }}>{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── WhatsApp Float ───────────────────────────────────────────────────────────

function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);
  const { lang } = useLang();

  useEffect(() => {
    const section = document.getElementById("contact");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const whatsappTooltip = lang === "es" ? "Escríbenos por WhatsApp" : "Chat on WhatsApp";
  const facebookTooltip = lang === "es" ? "Síguenos en Facebook" : "Follow us on Facebook";

  return (
    <motion.div
      className="fixed bottom-8 right-6 z-50 flex flex-col items-end gap-3"
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 60 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      {/* Facebook */}
      <div className="flex items-center gap-2.5">
        <motion.span
          className="bg-card border border-border text-foreground text-xs font-semibold px-3 py-1.5 shadow-lg whitespace-nowrap"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 8 }}
          transition={{ duration: 0.35, delay: 0.1 }}
        >
          {facebookTooltip}
        </motion.span>
        <a
          href={FACEBOOK_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
          style={{ backgroundColor: "#1877F2" }}
        >
          <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
            <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073c0 6.026 4.388 11.02 10.125 11.927v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.97h-1.513c-1.491 0-1.956.93-1.956 1.886v2.265h3.328l-.532 3.49h-2.796v8.437C19.612 23.093 24 18.099 24 12.073z" />
          </svg>
        </a>
      </div>

      {/* WhatsApp */}
      <div className="flex items-center gap-2.5">
        <motion.span
          className="bg-card border border-border text-foreground text-xs font-semibold px-3 py-1.5 shadow-lg whitespace-nowrap"
          style={{ fontFamily: "'Montserrat', sans-serif" }}
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: visible ? 1 : 0, x: visible ? 0 : 8 }}
          transition={{ duration: 0.35, delay: 0.15 }}
        >
          {whatsappTooltip}
        </motion.span>
        <a
          href="https://wa.me/15712742030"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
          style={{ backgroundColor: "#25D366" }}
        >
          <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      </div>
    </motion.div>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [lang, setLang] = useState<Lang>("en");

  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <div className="bg-background text-foreground min-h-screen relative">
        <div className="cinematic-grain" aria-hidden="true" />
        <ScrollProgress />
        <TopBar />
        <Nav />
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <CTABanner />
        <WhyUs />
        <Gallery />
        <Contact />
        <Footer />
        <WhatsAppFloat />
      </div>
    </LangCtx.Provider>
  );
}
