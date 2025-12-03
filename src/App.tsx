/**
 * App.tsx - Entry point
 * Sets up routing, global providers, and layout structure.
 */
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { HashRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useMotionValue, useTransform, useAnimationFrame } from 'framer-motion';
import { 
  Home, 
  Search, 
  ShoppingBag, 
  User, 
  Plus, 
  Camera, 
  ChevronLeft, 
  MoreHorizontal, 
  SlidersHorizontal,
  Share, 
  Heart,
  X,
  Check,
  ArrowRight,
  Instagram,
  Twitter,
  MessageCircle,
  Sparkles,
  CreditCard,
  Facebook,
  Youtube,
  Star,
  Globe,
  Search as SearchIcon,
  Bell,
  Shield,
  Mail,
  Smartphone
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import './global.css';

// Utility for merging classes
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// -- Custom Tailwind Config --
// @ts-ignore
if (typeof window !== 'undefined') {
  // @ts-ignore
  window.tailwind = window.tailwind || {};
  // @ts-ignore
  window.tailwind.config = {
    theme: {
      extend: {
        fontFamily: {
          sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Text"', '"Segoe UI"', 'Roboto', 'sans-serif'],
        },
        colors: {
          ios: {
            bg: '#FFFFFF',
            card: '#F2F2F7',
            gray: '#8E8E93',
            'gray-2': '#AEAEB2',
            'gray-3': '#C7C7CC',
            'gray-4': '#D1D1D6',
            'gray-5': '#E5E5EA',
            'gray-6': '#F2F2F7',
            blue: '#007AFF',
            green: '#34C759',
            indigo: '#5856D6',
            orange: '#FF9500',
            pink: '#FF2D55',
            purple: '#AF52DE',
            red: '#FF3B30',
            teal: '#5AC8FA',
            yellow: '#FFCC00',
          }
        },
        boxShadow: {
          'glow': '0 0 20px rgba(0, 0, 0, 0.05)',
          'sheet': '0 -8px 40px rgba(0, 0, 0, 0.15)',
        }
      }
    }
  };
}

// --- Mock Data ---

const PRODUCTS = [
  {
    id: 'p1',
    brand: 'Acne Studios',
    name: 'Mohair Checked Scarf',
    price: 290,
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=2787&auto=format&fit=crop',
    likes: 1240,
    category: 'Accessories'
  },
  {
    id: 'p2',
    brand: 'Sony',
    name: 'WH-1000XM5',
    price: 399,
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=2788&auto=format&fit=crop',
    likes: 856,
    category: 'Electronics'
  },
  {
    id: 'p3',
    brand: 'Aesop',
    name: 'Resurrection Hand Balm',
    price: 31,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=2787&auto=format&fit=crop',
    likes: 2430,
    category: 'Beauty'
  },
  {
    id: 'p4',
    brand: 'Herman Miller',
    name: 'Eames Lounge Chair',
    price: 6495,
    image: 'https://images.unsplash.com/photo-1567538096630-e0c55bd941c2?q=80&w=2787&auto=format&fit=crop',
    likes: 5100,
    category: 'Furniture'
  },
  {
    id: 'p5',
    brand: 'Leica',
    name: 'M11 Rangefinder',
    price: 8995,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=2800&auto=format&fit=crop',
    likes: 3200,
    category: 'Photography'
  },
  {
    id: 'p6',
    brand: 'Rimowa',
    name: 'Original Cabin',
    price: 1400,
    image: 'https://images.unsplash.com/photo-1565026057447-bc27a3960d8a?q=80&w=2874&auto=format&fit=crop',
    likes: 1800,
    category: 'Travel'
  }
];

const TASTE_CLUSTERS = [
  { id: 'c1', label: 'Minimalist Tech', color: 'bg-ios-blue' },
  { id: 'c2', label: 'Scandinavian Home', color: 'bg-ios-orange' },
  { id: 'c3', label: 'Sustainable Fashion', color: 'bg-ios-green' },
  { id: 'c4', label: 'Analog Photography', color: 'bg-ios-red' },
  { id: 'c5', label: 'Japanese Stationery', color: 'bg-ios-purple' },
];

const ONBOARDING_ITEMS = [
  // Fashion
  { id: 1, img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=200&q=80', cat: 'fashion', depth: 1 },
  { id: 6, img: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=200&q=80', cat: 'fashion', depth: 2 },
  { id: 11, img: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=200&q=80', cat: 'fashion', depth: 1 },
  { id: 15, img: 'https://images.unsplash.com/photo-1503602642458-2321114458ed?auto=format&fit=crop&w=200&q=80', cat: 'fashion', depth: 3 },
  { id: 101, img: 'https://images.unsplash.com/photo-1551488852-d81a61860b5b?auto=format&fit=crop&w=200&q=80', cat: 'fashion', depth: 2 },
  { id: 102, img: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=200&q=80', cat: 'fashion', depth: 1 },
  
  // Electronics
  { id: 2, img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=200&q=80', cat: 'electronics', depth: 2 },
  { id: 7, img: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=200&q=80', cat: 'electronics', depth: 3 },
  { id: 13, img: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?auto=format&fit=crop&w=200&q=80', cat: 'electronics', depth: 1 },
  { id: 103, img: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=200&q=80', cat: 'electronics', depth: 2 },
  { id: 104, img: 'https://images.unsplash.com/photo-1588872657578-a3d2af1a2943?auto=format&fit=crop&w=200&q=80', cat: 'electronics', depth: 3 },

  // Accessories
  { id: 3, img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=200&q=80', cat: 'accessories', depth: 1 },
  { id: 105, img: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=200&q=80', cat: 'accessories', depth: 2 },
  { id: 106, img: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=200&q=80', cat: 'accessories', depth: 3 },

  // Beauty
  { id: 4, img: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=200&q=80', cat: 'beauty', depth: 3 },
  { id: 8, img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=200&q=80', cat: 'beauty', depth: 1 },
  { id: 14, img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=200&q=80', cat: 'beauty', depth: 2 },
  { id: 107, img: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=200&q=80', cat: 'beauty', depth: 1 },

  // Furniture/Home
  { id: 5, img: 'https://images.unsplash.com/photo-1583058762765-9a6893c49363?auto=format&fit=crop&w=200&q=80', cat: 'furniture', depth: 2 },
  { id: 9, img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4f9d?auto=format&fit=crop&w=200&q=80', cat: 'furniture', depth: 1 },
  { id: 10, img: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=200&q=80', cat: 'home', depth: 3 },
  { id: 12, img: 'https://images.unsplash.com/photo-1588872657578-a3d2af1a2943?auto=format&fit=crop&w=200&q=80', cat: 'home', depth: 2 },
  { id: 108, img: 'https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=200&q=80', cat: 'furniture', depth: 1 },
];

// Generate full list of ~60 items
const ALL_ONBOARDING_ITEMS = [
  ...ONBOARDING_ITEMS,
  ...ONBOARDING_ITEMS.map(i => ({ ...i, id: i.id + 200, depth: (i.depth % 3) + 1 })),
  ...ONBOARDING_ITEMS.map(i => ({ ...i, id: i.id + 400, depth: ((i.depth + 1) % 3) + 1 })),
].slice(0, 48);


// --- Physics & Animation System ---

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  img: string;
  refX: any; // MotionValue
  refY: any; // MotionValue
}

const PhysicsCanvas = ({ items }: { items: typeof ALL_ONBOARDING_ITEMS }) => {
  // Use refs for physics state to avoid React re-renders
  const particlesRef = useRef<Particle[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const initializedRef = useRef(false);
  
  // Motion values for rendering
  const particleMotionValues = useRef(items.map(() => ({
    x: useMotionValue(0),
    y: useMotionValue(0)
  }))).current;

  // Initialize particles
  useEffect(() => {
    if (initializedRef.current) return;
    
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    particlesRef.current = items.map((item, i) => {
      // Determine size based on depth for collision radius (Reduced sizes)
      const sizePx = item.depth === 1 ? 64 : item.depth === 2 ? 48 : 32;
      
      return {
        id: item.id,
        // Spread mainly within screen with slight bleed
        x: Math.random() * (width + 100) - 50,
        y: Math.random() * (height + 100) - 50,
        // Random velocity - 50% slower
        vx: (Math.random() - 0.5) * (item.depth === 1 ? 0.4 : 0.2),
        vy: (Math.random() - 0.5) * (item.depth === 1 ? 0.4 : 0.2),
        radius: sizePx / 2,
        depth: item.depth,
        img: item.img,
        refX: particleMotionValues[i].x,
        refY: particleMotionValues[i].y
      };
    });
    
    initializedRef.current = true;
  }, [items, particleMotionValues]);

  // Physics Loop
  useAnimationFrame((t, delta) => {
    if (!containerRef.current) return;
    
    // Clamp delta to avoid jumps
    const dt = Math.min(delta, 30) * 0.04; // scaling factor reduced
    const width = window.innerWidth;
    const height = window.innerHeight;
    // Tighter bounds so items don't disappear (radius max ~60px, so 80px margin keeps them touching edge)
    const margin = 80; 
    const bounds = { minX: -margin, maxX: width + margin, minY: -margin, maxY: height + margin };
    
    const centerX = width / 2;
    const centerY = height / 2;
    // Elliptical "No-Fly Zone" radii (approx 340px width, 280px height safe area)
    const zoneRadiusX = 170; 
    const zoneRadiusY = 140;
    
    const particles = particlesRef.current;
    
    // 1. Update Positions & Wall Bouncing
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // --- Exclusion Zone Logic ---
      const dx = p.x - centerX;
      const dy = p.y - centerY;
      // Normalized distance to elliptical boundary
      const distNorm = Math.sqrt((dx*dx)/(zoneRadiusX*zoneRadiusX) + (dy*dy)/(zoneRadiusY*zoneRadiusY));
      
      if (distNorm < 1.3) { // Interaction starts before hitting boundary (1.0)
        const angle = Math.atan2(dy, dx);
        // Exponential repulsion force as they get closer
        const force = Math.pow(1.3 - distNorm, 2) * 4; 
        
        p.vx += Math.cos(angle) * force;
        p.vy += Math.sin(angle) * force;
        
        // If actually inside the zone, push harder and damp velocity to prevent passing through
        if (distNorm < 1.0) {
           p.vx += Math.cos(angle) * 0.5;
           p.vy += Math.sin(angle) * 0.5;
        }
      }
      // ---------------------------

      p.x += p.vx * dt;
      p.y += p.vy * dt;
      
      // Soft bounce off boundaries
      if (p.x < bounds.minX) { p.x = bounds.minX; p.vx *= -1; }
      if (p.x > bounds.maxX) { p.x = bounds.maxX; p.vx *= -1; }
      if (p.y < bounds.minY) { p.y = bounds.minY; p.vy *= -1; }
      if (p.y > bounds.maxY) { p.y = bounds.maxY; p.vy *= -1; }
      
      // Apply drag/friction to settle after interactions, but maintain movement
      p.vx *= 0.995; 
      p.vy *= 0.995;

      // Speed Governance
      const speed = Math.sqrt(p.vx*p.vx + p.vy*p.vy);
      
      const maxSpeed = p.depth === 1 ? 1.2 : 0.8; // Top speed
      const minSpeed = p.depth === 1 ? 0.3 : 0.15; // Minimum continuous drift

      // 1. Cap Max Speed
      if (speed > maxSpeed) {
        p.vx = (p.vx / speed) * maxSpeed;
        p.vy = (p.vy / speed) * maxSpeed;
      } 
      // 2. Enforce Min Speed (keep them moving)
      else if (speed < minSpeed) {
        // If too slow (or stopped), boost back to minSpeed
        // If effectively zero, pick random direction
        if (speed < 0.001) {
           const angle = Math.random() * Math.PI * 2;
           p.vx = Math.cos(angle) * minSpeed;
           p.vy = Math.sin(angle) * minSpeed;
        } else {
           const scale = minSpeed / speed;
           p.vx *= scale;
           p.vy *= scale;
        }
      }
    }
    
    // 2. Collision Detection (Simple Bouncing)
    // O(N^2) is fine for N=60
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        
        // Only collide if on same depth plane (optional, but makes sense visually)
        // Actually, let's allow some interaction across depths for chaos, but stronger on same depth
        if (Math.abs(p1.depth - p2.depth) > 0) continue; 

        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        const minDist = p1.radius + p2.radius + 20; // +buffer
        
        if (dist < minDist) {
          // Resolve collision
          const angle = Math.atan2(dy, dx);
          const tx = p1.x + Math.cos(angle) * minDist;
          const ty = p1.y + Math.sin(angle) * minDist;
          
          const ax = (tx - p2.x) * 0.05; // spring force
          const ay = (ty - p2.y) * 0.05;
          
          p1.vx -= ax;
          p1.vy -= ay;
          p2.vx += ax;
          p2.vy += ay;
          
          // Separate stronger to prevent sticking/overlap
          const separation = (minDist - dist) / 2;
          // Harder separation factor (0.8 instead of 0.1) for solid collision
          p1.x -= Math.cos(angle) * separation * 0.8;
          p1.y -= Math.sin(angle) * separation * 0.8;
          p2.x += Math.cos(angle) * separation * 0.8;
          p2.y += Math.sin(angle) * separation * 0.8;
        }
      }
    }
    
    // 3. Update DOM
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.refX.set(p.x);
      p.refY.set(p.y);
    }
  });

  const handleInteraction = (clientX: number, clientY: number) => {
    const particles = particlesRef.current;
    const radius = 300; // Impact radius
    const force = 8; // Impact strength reduced significantly
    
    particles.forEach(p => {
      const dx = p.x - (clientX - window.innerWidth/2); // approximate offset correction not needed if p.x is screen relative? 
      // Actually p.x is absolute in container. Interaction coordinates need to match container.
      // Let's assume container covers screen.
      
      const pScreenX = p.x; // Since we render fixed/absolute
      const pScreenY = p.y;
      
      const diffX = pScreenX - clientX;
      const diffY = pScreenY - clientY;
      const dist = Math.sqrt(diffX*diffX + diffY*diffY);
      
      if (dist < radius) {
        const angle = Math.atan2(diffY, diffX);
        // Force decays with distance
        const power = (1 - dist / radius) * force;
        
        p.vx += Math.cos(angle) * power;
        p.vy += Math.sin(angle) * power;
      }
    });
  };

  return (
    <div 
      ref={containerRef}
      className="absolute inset-0 overflow-hidden"
      onPointerDown={(e) => handleInteraction(e.clientX, e.clientY)}
    >
      {items.map((item, i) => (
        <PhysicsItem 
          key={i}
          item={item}
          x={particleMotionValues[i].x}
          y={particleMotionValues[i].y}
        />
      ))}
    </div>
  );
};

const PhysicsItem = ({ item, x, y }: { item: any, x: any, y: any }) => {
  // Visual styles based on depth (Reduced sizes: ~60-70% of original)
  const sizeClass = item.depth === 1 ? 'w-20 h-20' : item.depth === 2 ? 'w-16 h-16' : 'w-12 h-12';
  const blurClass = item.depth === 1 ? 'blur-0' : item.depth === 2 ? 'blur-[1px]' : 'blur-[2px]';
  const opacity = 1; // All items fully opaque as requested
  const zIndex = item.depth === 1 ? 30 : item.depth === 2 ? 20 : 10;

  return (
    <motion.div
      className={`absolute rounded-2xl overflow-hidden shadow-2xl ${sizeClass} ${blurClass}`}
      style={{ 
        x, 
        y,
        zIndex,
        opacity
      }}
    >
      <img 
        src={item.img} 
        alt="Floating Item" 
        className="w-full h-full object-cover mix-blend-multiply pointer-events-none select-none"
        draggable={false}
      />
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none" />
    </motion.div>
  );
};

const ONBOARDING_STEPS = [
  {
    id: 'intro',
    title: 'See it. Want it. Find it.',
    desc: '',
    visual: 'logo'
  },
  {
    id: 'social',
    title: 'Find products across social media',
    desc: 'Discover products anywhere on the internet or social media like you always do.',
    visual: 'social'
  },
  {
    id: 'share',
    title: 'Share content with us',
    desc: 'Tag @findgpt in comments, take photos, or upload screenshots to start searching.',
    visual: 'share'
  },
  {
    id: 'discovery',
    title: 'Instant Discovery',
    desc: 'We instantly identify products, reviews, and prices.',
    visual: 'discovery'
  },
  {
    id: 'research',
    title: 'Research what you find',
    desc: 'See product info, reviews, and internet feedback in one place.',
    visual: 'research'
  },
  {
    id: 'checkout',
    title: 'One-click checkout',
    desc: 'Buy instantly without leaving your app.',
    visual: 'checkout'
  },
  {
    id: 'login',
    title: 'Create your account',
    desc: 'Save your finds and track your orders.',
    visual: 'login'
  },
  {
    id: 'notifications',
    title: 'Don’t miss a find',
    desc: 'We need notifications to tell you when we find your items.',
    visual: 'notifications'
  },
  {
    id: 'connect',
    title: 'Connect your socials',
    desc: 'To enable search via Tag & DM, we need to verify your account.',
    visual: 'connect'
  }
];

const OnboardingScreen = ({ onComplete }: { onComplete: () => void }) => {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(0);
  const [showModal, setShowModal] = useState(false);

  const handleNext = () => {
    if (step < ONBOARDING_STEPS.length - 1) {
      setDirection(1);
      setStep(s => s + 1);
    } else {
      onComplete();
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 200 : -200,
      opacity: 0,
      scale: 0.95,
      filter: "blur(10px)"
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)"
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 200 : -200,
      opacity: 0,
      scale: 0.95,
      filter: "blur(10px)"
    })
  };

  const currentContent = ONBOARDING_STEPS[step];

  return (
    <div className="fixed inset-0 z-[100] bg-white overflow-hidden flex flex-col items-center justify-center">
      
      {/* Physics Layer - Persistent Background */}
      <PhysicsCanvas items={ALL_ONBOARDING_ITEMS} />

      {/* White Overlay for Non-Splash Screens */}
      <div className={cn("absolute inset-0 bg-white/85 pointer-events-none transition-opacity duration-700 z-40", step === 0 ? "opacity-0" : "opacity-100")} />

      {/* Top Navigation / Progress */}
      {!['login', 'notifications', 'connect'].includes(currentContent.id) && (
        <div className={cn("absolute top-14 left-0 right-0 z-50 flex justify-center transition-opacity duration-500", step === 0 ? "opacity-0" : "opacity-100")}>
          <div className="flex gap-2 bg-black/5 backdrop-blur-sm px-3 py-1.5 rounded-full">
            {ONBOARDING_STEPS.map((_, idx) => (
               !['login', 'notifications', 'connect'].includes(ONBOARDING_STEPS[idx].id) && (
                 <div 
                   key={idx}
                   className={`h-1.5 rounded-full transition-all duration-300 ${idx === step ? 'w-6 bg-black' : 'w-1.5 bg-black/20'}`}
                 />
               )
            ))}
          </div>
        </div>
      )}

      {/* Main Carousel Content */}
      <div className="relative z-50 w-full max-w-md px-8 flex flex-col items-center h-[60vh] justify-center">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
              scale: { duration: 0.4 },
              filter: { duration: 0.4 }
            }}
            className="flex flex-col items-center text-center w-full"
          >
            {/* Visual Container - Fixed height to prevent layout shifts */}
            <div className={`flex items-center justify-center ${currentContent.visual === 'logo' ? 'mb-2 h-[200px]' : (currentContent.visual === 'share' || currentContent.visual === 'discovery' || currentContent.visual === 'research' || currentContent.visual === 'login' || currentContent.visual === 'notifications' || currentContent.visual === 'connect') ? 'mb-4 h-[400px]' : 'mb-4 h-[200px]'} relative w-full transition-[height] duration-500`}>
              {/* Soft Bloom reused for all steps */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] hidden" />
              
              {currentContent.visual === 'logo' && (
                <div className="flex flex-col items-center">
                   {/* Rainbow Bar */}
                   <motion.div 
                     initial={{ width: 0, opacity: 0 }}
                     animate={{ width: 120, opacity: 1 }}
                     transition={{ delay: 0.2, duration: 1, ease: "easeOut" }}
                     className="h-1.5 rounded-full bg-gradient-to-r from-[#FF3B30] via-[#FF9500] via-[#FFCC00] via-[#34C759] via-[#5AC8FA] via-[#007AFF] to-[#5856D6] mb-8 shadow-lg" 
                   />
                   <h1 className="text-6xl text-black tracking-tight flex items-baseline gap-1" style={{ fontFamily: '"Playfair Display", serif' }}>
                     <span className="font-medium tracking-tight italic">find</span>
                     <span className="font-normal tracking-wide text-[0.9em]">GPT</span>
                   </h1>
                </div>
              )}

              {currentContent.visual === 'social' && (
                <div className="relative w-full h-[240px] flex items-center justify-center">
                   {/* Central Pulse */}
                   <motion.div 
                     className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-gradient-to-br from-ios-blue/20 to-ios-purple/20 rounded-full blur-3xl"
                     animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0.8, 0.5] }}
                     transition={{ duration: 4, repeat: Infinity }}
                   />
                   
                   <div className="relative w-full max-w-[300px] h-[200px]">
                      {/* Instagram - Center */}
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.1, type: "spring" }}
                        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
                      >
                        <div className="w-20 h-20 rounded-[22px] bg-gradient-to-bl from-[#405DE6] via-[#E1306C] to-[#FFDC80] shadow-xl flex items-center justify-center text-white p-1">
                          <div className="border-2 border-white/20 w-full h-full rounded-[18px] flex items-center justify-center">
                             <Instagram size={40} strokeWidth={2} />
                          </div>
                        </div>
                      </motion.div>

                      {/* TikTok - Top Left */}
                      <motion.div 
                        initial={{ scale: 0, x: -20, y: 20 }}
                        animate={{ scale: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.2, type: "spring" }}
                        className="absolute top-0 left-10 z-20"
                      >
                        <div className="w-14 h-14 rounded-2xl bg-black shadow-lg flex items-center justify-center text-white border border-white/10">
                           <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93v6.16c0 3.48-1.75 5.71-4.59 5.71-1.62 0-3.09-.83-3.91-2.15-.63-1.02-.85-2.28-.6-3.46.35-1.69 1.71-2.77 3.36-2.83 1.34.06 2.59.82 3.21 2.03v-4.53c-3.42-.21-6.56 1.6-7.54 4.92-.71 2.45.15 5.22 2.05 6.87 1.91 1.65 4.7 1.76 6.81.41 1.95-1.25 3.1-3.43 3.1-5.76V.01c-1.97.02-3.94.01-5.91.01z" /></svg>
                        </div>
                      </motion.div>

                      {/* Twitter/X - Top Right */}
                      <motion.div 
                        initial={{ scale: 0, x: 20, y: 20 }}
                        animate={{ scale: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.3, type: "spring" }}
                        className="absolute top-4 right-4 z-20"
                      >
                        <div className="w-12 h-12 rounded-xl bg-black shadow-lg flex items-center justify-center text-white border border-white/10">
                          <span className="font-bold text-2xl font-sans">X</span>
                        </div>
                      </motion.div>

                      {/* Pinterest - Bottom Left */}
                      <motion.div 
                        initial={{ scale: 0, x: -20, y: -20 }}
                        animate={{ scale: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.4, type: "spring" }}
                        className="absolute bottom-0 left-12 z-20"
                      >
                         <div className="w-14 h-14 rounded-2xl bg-[#E60023] shadow-lg flex items-center justify-center text-white">
                           <span className="font-bold text-2xl font-serif">P</span>
                         </div>
                      </motion.div>

                      {/* Facebook - Bottom Right */}
                      <motion.div 
                        initial={{ scale: 0, x: 20, y: -20 }}
                        animate={{ scale: 1, x: 0, y: 0 }}
                        transition={{ delay: 0.5, type: "spring" }}
                        className="absolute bottom-6 right-10 z-20"
                      >
                         <div className="w-12 h-12 rounded-xl bg-[#1877F2] shadow-lg flex items-center justify-center text-white">
                            <Facebook size={24} fill="currentColor" strokeWidth={0} />
                         </div>
                      </motion.div>
                   </div>
                </div>
              )}

              {currentContent.visual === 'share' && (
                <div className="relative w-full h-full flex items-center justify-center">
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.5 }}
                     className="flex flex-col gap-3 w-full max-w-[320px]"
                   >
                      {/* 1. Tag Option - Full Width Hero */}
                      <motion.div 
                        className="w-full bg-white rounded-[28px] p-3 pr-5 shadow-sm border border-black/5 flex items-center gap-4 relative overflow-hidden group h-24"
                        initial={{ y: -10, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        whileHover={{ scale: 1.02 }}
                      >
                         <div className="w-16 h-16 rounded-[20px] bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2px] flex-shrink-0">
                            <div className="w-full h-full bg-white rounded-[18px] flex flex-col items-center justify-center relative overflow-hidden">
                               <div className="absolute top-3 left-3 right-3 h-2 bg-gray-100 rounded-full" />
                               <div className="absolute top-7 left-3 w-8 h-2 bg-gray-100 rounded-full" />
                               <motion.div 
                                 className="absolute bottom-3 right-3 bg-ios-blue/10 px-2 py-1 rounded-lg"
                                 animate={{ scale: [1, 1.1, 1] }}
                                 transition={{ repeat: Infinity, duration: 2 }}
                               >
                                  <span className="text-[10px] font-bold text-ios-blue">@</span>
                               </motion.div>
                            </div>
                         </div>
                         <div className="flex-1 z-10">
                            <div className="text-[15px] font-bold text-black">Tag us</div>
                            <div className="text-[13px] text-gray-500 leading-tight mt-0.5">Mention <span className="text-ios-blue font-semibold">@findgpt</span> in any comment</div>
                         </div>
                         <ArrowRight size={16} className="text-black/20" />
                      </motion.div>

                      {/* Bottom Row Grid */}
                      <div className="grid grid-cols-2 gap-3 w-full">
                        
                        {/* 2. DM Option - Vertical Card */}
                        <motion.div 
                          className="bg-white rounded-[28px] p-4 shadow-sm border border-black/5 flex flex-col justify-between relative overflow-hidden group aspect-[0.85]"
                          initial={{ x: -10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.2 }}
                          whileHover={{ scale: 1.02 }}
                        >
                           <div className="w-14 h-14 rounded-[20px] bg-ios-blue p-[2px] shadow-lg shadow-blue-500/20">
                              <div className="w-full h-full bg-white rounded-[18px] flex items-center justify-center relative overflow-hidden">
                                 <motion.div
                                   animate={{ x: [0, 3, 0], y: [0, -3, 0] }}
                                   transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                 >
                                    <Share size={20} className="text-ios-blue fill-current" />
                                 </motion.div>
                              </div>
                           </div>
                           
                           <div className="mt-2">
                             <div className="text-[15px] font-bold text-black leading-tight mb-1">DM us</div>
                             <div className="text-[12px] text-gray-500 leading-tight">Send posts to our inbox</div>
                           </div>
                           
                           <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ArrowRight size={14} className="text-black/30" />
                           </div>
                        </motion.div>

                        {/* 3. Upload Option - Vertical Card */}
                        <motion.div 
                          className="bg-white rounded-[28px] p-4 shadow-sm border border-black/5 flex flex-col justify-between relative overflow-hidden group aspect-[0.85]"
                          initial={{ x: 10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          whileHover={{ scale: 1.02 }}
                        >
                           <div className="w-14 h-14 rounded-[20px] bg-black p-[2px] shadow-lg shadow-black/10">
                              <div className="w-full h-full bg-white rounded-[18px] flex items-center justify-center relative">
                                 <div className="absolute inset-3 border border-black/10 rounded-lg" />
                                 <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                 <Camera size={20} className="text-black" />
                              </div>
                           </div>
                           
                           <div className="mt-2">
                             <div className="text-[15px] font-bold text-black leading-tight mb-1">Upload</div>
                             <div className="text-[12px] text-gray-500 leading-tight">Screenshots or photos</div>
                           </div>
                           
                           <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                              <ArrowRight size={14} className="text-black/30" />
                           </div>
                        </motion.div>
                      </div>
                   </motion.div>
                </div>
              )}

              {currentContent.visual === 'discovery' && (
                <div className="relative w-full h-[400px] flex items-center justify-center">
                   {/* Central Image */}
                   <div className="relative w-[260px] h-[360px]">
                      <motion.div 
                        className="absolute inset-0 rounded-[32px] overflow-hidden shadow-2xl bg-gray-100 z-10"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8 }}
                      >
                        <img 
                          src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
                          className="w-full h-full object-cover"
                          alt="Discovery"
                        />
                        {/* AI Scanner Overlay */}
                        <motion.div className="absolute inset-0 z-20 rounded-[32px] overflow-hidden pointer-events-none">
                           {/* Scanning Line */}
                           <motion.div 
                             className="absolute left-0 right-0 h-[2px] bg-white shadow-[0_0_20px_4px_rgba(255,255,255,0.6)]"
                             initial={{ top: "-10%", opacity: 0 }}
                             animate={{ 
                               top: ["0%", "100%"],
                               opacity: [0, 1, 1, 0]
                             }}
                             transition={{ 
                               duration: 1.5, 
                               ease: "linear",
                               delay: 0.5,
                               repeat: Infinity,
                               repeatDelay: 3
                             }}
                           />
                           {/* Trailing Gradient */}
                           <motion.div 
                             className="absolute left-0 right-0 h-32 bg-gradient-to-t from-white/20 to-transparent"
                             initial={{ top: "-20%", opacity: 0 }}
                             animate={{ 
                               top: ["0%", "100%"],
                               opacity: [0, 1, 1, 0]
                             }}
                             transition={{ 
                               duration: 1.5, 
                               ease: "linear",
                               delay: 0.5,
                               repeat: Infinity,
                               repeatDelay: 3
                             }}
                           />
                        </motion.div>
                      </motion.div>

                      {/* Perimeter Popups */}
                      
                      {/* 1. Jacket (Top Right) */}
                      <motion.div
                        className="absolute -top-4 -right-12 w-24 h-24 bg-white rounded-2xl shadow-xl border border-white/20 z-20 overflow-hidden"
                        initial={{ scale: 0, opacity: 0, x: -20, y: 20 }}
                        animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 2.2, type: "spring", stiffness: 200 }}
                      >
                         <div className="relative w-full h-full">
                            <img 
                               src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
                               className="w-full h-full object-cover scale-[3] origin-[50%_25%]" 
                               alt="Jacket"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur p-1.5 text-center border-t border-black/5">
                              <p className="text-[10px] font-bold text-black">$128</p>
                            </div>
                         </div>
                      </motion.div>

                      {/* 2. Pants (Bottom Right) */}
                      <motion.div
                        className="absolute bottom-20 -right-16 w-20 h-20 bg-white rounded-2xl shadow-xl border border-white/20 z-20 overflow-hidden"
                        initial={{ scale: 0, opacity: 0, x: -20, y: -20 }}
                        animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 2.6, type: "spring", stiffness: 200 }}
                      >
                         <div className="relative w-full h-full">
                            <img 
                               src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
                               className="w-full h-full object-cover scale-[4] origin-[50%_70%]" 
                               alt="Pants"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur p-1.5 text-center border-t border-black/5">
                              <p className="text-[10px] font-bold text-black">$85</p>
                            </div>
                         </div>
                      </motion.div>

                      {/* 3. Bag (Bottom Left) */}
                      <motion.div
                        className="absolute -bottom-6 -left-8 w-28 h-28 bg-white rounded-2xl shadow-xl border border-white/20 z-30 overflow-hidden"
                        initial={{ scale: 0, opacity: 0, x: 20, y: -20 }}
                        animate={{ scale: 1, opacity: 1, x: 0, y: 0 }}
                        transition={{ delay: 3.0, type: "spring", stiffness: 200 }}
                      >
                         <div className="relative w-full h-full">
                            <img 
                               src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
                               className="w-full h-full object-cover scale-[2.5] origin-[80%_60%]" 
                               alt="Bag"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur p-1.5 flex justify-between items-center px-2 border-t border-black/5">
                              <p className="text-[10px] font-bold text-black">Bag</p>
                              <p className="text-[10px] font-bold text-ios-blue">$240</p>
                            </div>
                         </div>
                      </motion.div>
                   </div>
                </div>
              )}

              {currentContent.visual === 'research' && (
                <div className="relative w-full h-[400px] flex items-center justify-center">
                   {/* Central Product */}
                   <div className="relative z-10">
                     <motion.div 
                       className="w-48 h-48 bg-white rounded-[24px] shadow-2xl p-3 flex flex-col gap-2 relative"
                       initial={{ scale: 0.8, opacity: 0 }}
                       animate={{ scale: 1, opacity: 1 }}
                       transition={{ duration: 0.6 }}
                     >
                        <div className="flex-1 rounded-2xl overflow-hidden relative bg-gray-100">
                           <img 
                              src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1000&auto=format&fit=crop" 
                              className="w-full h-full object-cover scale-[2.5] origin-[80%_60%]" 
                              alt="Product"
                           />
                        </div>
                        <div className="h-8 flex items-center justify-between px-1">
                           <div className="h-2 w-16 bg-gray-200 rounded-full" />
                           <div className="h-2 w-8 bg-gray-200 rounded-full" />
                        </div>
                     </motion.div>

                     {/* Orbiting Info Bubbles */}
                     
                     {/* Rating */}
                     <motion.div
                       className="absolute -top-6 -right-12 bg-white px-3 py-2 rounded-xl shadow-lg flex items-center gap-1.5 border border-black/5"
                       initial={{ scale: 0, x: -20 }}
                       animate={{ scale: 1, x: 0 }}
                       transition={{ delay: 0.8, type: "spring" }}
                     >
                        <Star size={14} className="fill-yellow-400 text-yellow-400" />
                        <span className="text-xs font-bold">4.9/5</span>
                     </motion.div>

                     {/* Video Review */}
                     <motion.div
                       className="absolute -bottom-4 -right-8 bg-white px-3 py-2 rounded-xl shadow-lg flex items-center gap-2 border border-black/5"
                       initial={{ scale: 0, y: -20 }}
                       animate={{ scale: 1, y: 0 }}
                       transition={{ delay: 1.0, type: "spring" }}
                     >
                        <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                           <Youtube size={10} className="text-white fill-white" />
                        </div>
                        <span className="text-[10px] font-medium">Video Review</span>
                     </motion.div>

                     {/* Reddit/Forum */}
                     <motion.div
                       className="absolute top-10 -left-16 bg-white px-3 py-2 rounded-xl shadow-lg flex items-center gap-2 border border-black/5"
                       initial={{ scale: 0, x: 20 }}
                       animate={{ scale: 1, x: 0 }}
                       transition={{ delay: 1.2, type: "spring" }}
                     >
                        <div className="w-5 h-5 bg-[#FF4500] rounded-full flex items-center justify-center text-white text-[10px] font-bold">
                           R
                        </div>
                        <span className="text-[10px] font-medium">"Best purchase..."</span>
                     </motion.div>
                     
                     {/* Price Comparison */}
                     <motion.div
                       className="absolute -bottom-2 -left-10 bg-green-500 text-white px-3 py-1.5 rounded-xl shadow-lg flex items-center gap-1.5 border border-green-600"
                       initial={{ scale: 0, y: -20 }}
                       animate={{ scale: 1, y: 0 }}
                       transition={{ delay: 1.4, type: "spring" }}
                     >
                        <Check size={12} strokeWidth={3} />
                        <span className="text-[10px] font-bold">Best Price</span>
                     </motion.div>
                   </div>
                </div>
              )}

              {currentContent.visual === 'checkout' && (
                <div className="relative">
                   <div className="w-48 h-32 rounded-2xl bg-gradient-to-br from-black to-gray-800 shadow-2xl flex flex-col justify-between p-5 text-white relative overflow-hidden">
                      <div className="flex justify-between items-start">
                        <div className="w-8 h-5 rounded bg-white/20" />
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                          <Check size={16} className="text-white" />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="w-24 h-2 rounded bg-white/20" />
                        <div className="w-16 h-2 rounded bg-white/10" />
                      </div>
                      {/* Shine effect */}
                      <motion.div 
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                        animate={{ x: ['-100%', '200%'] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                      />
                   </div>
                </div>
              )}

              {currentContent.visual === 'login' && (
                <div className="relative w-full flex flex-col items-center gap-3 max-w-[320px]">
                   {/* Header Text Moved Here */}
                   <div className="text-center mb-4">
                      <h2 className="text-3xl font-medium text-black tracking-tight leading-tight mb-2">
                        {currentContent.title}
                      </h2>
                      <p className="text-sm text-gray-500 font-normal leading-relaxed">
                        {currentContent.desc}
                      </p>
                   </div>

                   <motion.button
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.1 }}
                     onClick={handleNext}
                     className="w-full h-14 bg-black text-white rounded-2xl font-semibold flex items-center justify-center gap-3 hover:scale-[1.02] transition-transform"
                   >
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M16.365 1.43c0 1.14-.493 2.18-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.15-.04-.21.02-1.19.58-2.29 1.27-3.08.73-.9 2.01-1.5 2.95-1.5.06 0 .12.01.25.01h.03c0 .01.004.04.004.09zm-2.325 4.22c-.128.002-1.01.02-1.873.47-.72.41-1.13.92-1.42 1.13-.3.22-.93.6-1.87.6-1.1 0-2.3-.6-3.1-.6-.99 0-2.58.62-3.66 2.16-1.69 2.44-1.34 6.56.77 9.65.83 1.21 1.96 2.5 3.34 2.5.97 0 1.21-.61 2.62-.61 1.4 0 1.69.6 2.64.6 1.33 0 2.47-1.33 3.42-2.5.65-.81 1.1-1.86 1.1-1.9-.01-.01-2.18-.8-2.23-3.12-.01-1.92 1.55-2.81 1.62-2.86-.88-1.33-2.2-1.5-2.68-1.52h-.14l-.02-.01z"/></svg>
                      Continue with Apple
                   </motion.button>
                   
                   <motion.button
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.2 }}
                     onClick={handleNext}
                     className="w-full h-14 bg-white border border-black/10 text-black rounded-2xl font-semibold flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors hover:scale-[1.02]"
                   >
                      <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="#EA4335" d="M5.266 9.765A7.077 7.077 0 0 1 12 4.909c1.69 0 3.218.6 4.418 1.582L19.91 3C17.782 1.145 15.065 0 12 0 7.366 0 3.379 2.608 1.42 6.439l3.846 3.326z"/><path fill="#34A853" d="M16.041 18.013c-1.09.703-2.537 1.167-4.041 1.167-2.98 0-5.516-2.009-6.419-4.813L1.74 17.326C3.693 21.259 7.74 24 12.42 24c3.382 0 6.299-1.121 8.388-3.043l-4.767-2.944z"/><path fill="#4A90E2" d="M19.834 10.089c0-.662-.092-1.309-.249-1.919H12.42v3.975h4.309c-.207 1.003-.772 1.859-1.585 2.419l4.766 2.944c2.806-2.592 4.38-6.32 3.924-9.419z"/><path fill="#FBBC05" d="M5.266 14.235c-.207-.619-.326-1.276-.326-1.965 0-.692.118-1.353.326-1.97l-3.846-3.326A11.947 11.947 0 0 0 1 12.27c0 1.956.483 3.764 1.336 5.335l3.93-3.37z"/></svg>
                      Continue with Google
                   </motion.button>

                   <motion.button
                     initial={{ opacity: 0, y: 20 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.3 }}
                     onClick={handleNext}
                     className="w-full h-14 bg-white border border-black/10 text-black rounded-2xl font-semibold flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors hover:scale-[1.02]"
                   >
                      <Mail size={20} />
                      Continue with Email
                   </motion.button>

                   <div className="mt-2 w-full flex flex-col items-center gap-4">
                      <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-[10px] text-gray-400 text-center leading-tight"
                      >
                        By continuing you agree to our Terms of Service and Privacy Policy.
                      </motion.p>
                      
                      <button 
                        onClick={handleNext}
                        className="text-[10px] font-medium text-gray-400 hover:text-black transition-colors py-2"
                      >
                        Continue as guest
                      </button>
                   </div>
                </div>
              )}

              {currentContent.visual === 'notifications' && (
                <div className="relative w-full h-full flex flex-col items-center justify-center">
                   {/* Confetti Burst - Triggered at success moment */}
                   <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
                     {[...Array(20)].map((_, i) => (
                       <motion.div
                         key={i}
                         className="absolute top-[-20px] w-1.5 h-3 rounded-full"
                         style={{
                           backgroundColor: ['#FF3B30', '#FF9500', '#34C759', '#007AFF', '#5856D6'][i % 5],
                           left: `${20 + Math.random() * 60}%`,
                         }}
                         animate={{ 
                            y: [0, 600], 
                            rotate: [0, 720], 
                            opacity: [0, 1, 0] 
                         }}
                         transition={{
                           duration: 2.5,
                           repeat: Infinity,
                           delay: 5.0 + Math.random() * 0.5, // Sync with success state
                           repeatDelay: 5.5 // Wait for next loop
                         }}
                       />
                     ))}
                   </div>

                   <div className="relative w-full max-w-[340px] flex flex-col items-center">
                      
                      {/* 1. Mock Social Post & Comment (Trigger) */}
                      <motion.div 
                        className="absolute top-[160px] left-0 right-0 mx-auto w-[280px] bg-white rounded-xl shadow-lg border border-black/5 overflow-hidden z-10"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                           opacity: [0, 1, 1, 0],
                           y: [20, 0, 0, 20],
                           scale: [0.95, 1, 1, 0.95]
                        }}
                        transition={{ 
                           duration: 8, 
                           times: [0, 0.1, 0.9, 1],
                           repeat: Infinity 
                        }}
                      >
                         {/* Mock Post Image */}
                         <div className="h-32 bg-gray-100 relative">
                            <img 
                              src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop" 
                              className="w-full h-full object-cover"
                              alt="Hat"
                            />
                         </div>
                         {/* Comment */}
                         <div className="p-3 bg-white">
                            <div className="flex items-start gap-2">
                               <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-blue-400 rounded-full flex-shrink-0" />
                               <div className="flex-1">
                                  <p className="text-[11px] font-semibold text-black">sarah_j</p>
                                  <p className="text-[11px] text-black leading-tight">
                                    <span className="text-ios-blue font-semibold">@findgpt</span> can you find this hat for me?
                                  </p>
                               </div>
                            </div>
                         </div>
                      </motion.div>

                      {/* 2. Dynamic Island Live Activity */}
                      <div className="relative z-30 mb-8 w-full flex justify-center">
                         <motion.div
                            className="bg-black overflow-hidden flex flex-col origin-top"
                            initial={{ width: 120, height: 36, borderRadius: 20 }}
                            animate={{ 
                              width: [120, 120, 320, 320, 120], 
                              height: [36, 36, 84, 84, 36],
                              borderRadius: [20, 20, 42, 42, 20]
                            }}
                            transition={{ 
                              duration: 8,
                              times: [0, 0.15, 0.2, 0.8, 0.85],
                              ease: "easeInOut",
                              repeat: Infinity
                            }}
                         >
                            {/* Content Container */}
                            <div className="w-[320px] h-full relative">
                               
                               {/* Phase 1: Searching (1.5s - 4.5s) */}
                               <motion.div 
                                 className="absolute inset-0 p-4 flex flex-col justify-center"
                                 animate={{ opacity: [0, 0, 1, 0, 0] }}
                                 transition={{ duration: 8, times: [0, 0.2, 0.25, 0.6, 0.65], repeat: Infinity }}
                               >
                                  <div className="flex items-center justify-between mb-3">
                                     <div className="flex items-center gap-3">
                                        <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                                           <Search size={12} className="text-white" />
                                        </div>
                                        <span className="text-white text-[13px] font-medium">Searching for hats...</span>
                                     </div>
                                     <span className="text-white/50 text-[10px] font-medium tracking-wider">FINDGPT</span>
                                  </div>
                                  {/* Progress Bar */}
                                  <div className="h-1.5 w-full bg-white/20 rounded-full overflow-hidden">
                                     <motion.div 
                                       className="h-full bg-ios-blue rounded-full"
                                       animate={{ width: ["0%", "100%"] }}
                                       transition={{ duration: 3, delay: 1.6, repeat: Infinity, repeatDelay: 5 }} 
                                     />
                                  </div>
                               </motion.div>

                               {/* Phase 2: Success (4.5s - 6.5s) */}
                               <motion.div 
                                  className="absolute inset-0 flex items-center px-4 gap-3"
                                  animate={{ opacity: [0, 0, 0, 1, 0] }}
                                  transition={{ duration: 8, times: [0, 0.6, 0.65, 0.8, 0.85], repeat: Infinity }}
                               >
                                  <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                                     <Check size={16} className="text-white" strokeWidth={3} />
                                  </div>
                                  <div className="flex-1">
                                     <p className="text-white text-[13px] font-bold leading-tight">Found it!</p>
                                     <p className="text-white/70 text-[11px] leading-tight">View matches</p>
                                  </div>
                                  <div className="h-8 w-12 bg-white/10 rounded-lg" />
                               </motion.div>

                            </div>
                         </motion.div>
                      </div>

                      {/* 3. Notification Banner REMOVED as requested - keeping only Dynamic Island */}
                      <div className="h-24" />{/* Spacer in place of banner */}

                      {/* Bottom Controls */}
                      <motion.div 
                        className="w-full flex flex-col items-center gap-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                         <div className="text-center mb-4">
                            <h2 className="text-2xl font-bold text-black mb-1">Don’t miss a find</h2>
                            <p className="text-sm text-gray-500 px-4">Get notified when we find the products you share with us</p>
                         </div>

                         <button
                           onClick={handleNext}
                           className="w-full py-4 bg-black text-white rounded-full font-bold text-lg shadow-xl hover:scale-[1.02] active:scale-95 transition-all"
                         >
                           Turn on Notifications
                         </button>
                         
                         <button 
                           onClick={() => setShowModal(true)}
                           className="text-sm text-gray-400 font-medium hover:text-black transition-colors py-2"
                         >
                           Maybe later
                         </button>
                      </motion.div>
                   </div>
                </div>
              )}

              {currentContent.visual === 'connect' && (
                <div className="relative w-full flex items-center justify-center">
                   <motion.div 
                     className="w-full max-w-[320px] bg-white rounded-[32px] p-6 flex flex-col items-center shadow-2xl relative overflow-hidden border border-black/5"
                     initial={{ scale: 0.9, opacity: 0 }}
                     animate={{ scale: 1, opacity: 1 }}
                     transition={{ duration: 0.5 }}
                   >
                      {/* Content */}
                      <div className="relative z-10 w-full flex flex-col items-center">
                         <div className="w-16 h-16 rounded-2xl bg-gradient-to-bl from-[#405DE6] via-[#E1306C] to-[#FFDC80] flex items-center justify-center mb-4 shadow-lg p-1">
                            <div className="bg-white w-full h-full rounded-xl flex items-center justify-center">
                               <Instagram className="text-[#E1306C]" size={32} strokeWidth={2} />
                            </div>
                         </div>
                         
                         <h3 className="text-black font-bold text-xl text-center mb-2">Verify Your Account</h3>
                         
                         {/* Enhanced Context Steps */}
                         <div className="w-full bg-gray-50 rounded-xl p-3 mb-5 border border-gray-100">
                            <div className="flex items-start gap-3 mb-2.5">
                               <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">1</div>
                               <p className="text-xs text-gray-600 leading-tight">Copy the unique code below.</p>
                            </div>
                            <div className="flex items-start gap-3">
                               <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">2</div>
                               <p className="text-xs text-gray-600 leading-tight">Paste it in our Instagram DM to link your account instantly.</p>
                            </div>
                         </div>
                         
                         {/* Code Display */}
                         <div className="w-full flex justify-center gap-2 mb-6">
                            {['F', 'N', 'D', '-', '8', '2'].map((char, i) => (
                               <motion.div 
                                 key={i}
                                 initial={{ opacity: 0, y: 10 }}
                                 animate={{ opacity: 1, y: 0 }}
                                 transition={{ delay: 0.2 + (i * 0.05) }}
                                 className="w-9 h-12 bg-white rounded-lg flex items-center justify-center border border-gray-200 shadow-sm"
                               >
                                  <span className="text-lg font-bold text-black font-mono">{char}</span>
                               </motion.div>
                            ))}
                         </div>

                         <div className="w-full space-y-3">
                             {/* Action Button */}
                             <button 
                                onClick={() => {
                                  navigator.clipboard.writeText("FND-82");
                                  handleNext();
                                }}
                                className="w-full py-4 bg-black hover:bg-gray-900 active:scale-95 transition-all rounded-xl flex items-center justify-center gap-2 shadow-lg text-white text-sm font-bold"
                             >
                                <Instagram size={18} />
                                Copy Code & Open Instagram
                             </button>
                             <p className="text-[10px] text-gray-400 text-center">
                                You'll be redirected to our DM. Paste the code to verify.
                             </p>
                         </div>

                         {/* Maybe Later */}
                         <button 
                           onClick={handleNext}
                           className="mt-4 text-xs font-medium text-gray-400 hover:text-black transition-colors"
                         >
                           I'll do this later
                         </button>
                      </div>
                   </motion.div>
                </div>
              )}
            </div>

            {/* Text Content - Hide for steps that have their own text layout */}
            {!['login', 'notifications', 'connect'].includes(currentContent.visual) && (
              <>
                <h2 className="text-3xl md:text-4xl font-medium text-black mb-4 tracking-tight leading-tight">
                  {currentContent.title}
                </h2>
                {currentContent.desc && (
                  <p className="text-lg text-black max-w-xs font-normal leading-relaxed">
                    {currentContent.desc}
                  </p>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Navigation */}
      {!['login', 'notifications', 'connect'].includes(currentContent.id) && (
        <div className="absolute bottom-12 left-0 right-0 px-8 z-50 flex flex-col items-center gap-8">
          
          {/* Next/Get Started Button */}
          <motion.button
            onClick={handleNext}
            whileTap={{ scale: 0.96 }}
            className="w-full py-4 bg-black text-white rounded-full font-semibold text-lg shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2 group"
          >
            <span>Continue</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </div>
      )}

      {/* MODAL OVERLAY */}
      <AnimatePresence>
        {showModal && (
          <div className="absolute inset-0 z-[200] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setShowModal(false)}
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white/90 backdrop-blur-xl rounded-[32px] p-8 w-full max-w-[320px] shadow-2xl border border-black/5 relative z-20 text-center"
            >
              <h3 className="text-xl font-bold text-black mb-3">Are you sure?</h3>
              <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                Our social media features don’t really work without notifications turned on.
              </p>
              <div className="flex flex-col gap-3">
                <button 
                  onClick={() => { setShowModal(false); handleNext(); }} 
                  className="w-full py-4 bg-black text-white rounded-2xl font-bold text-base shadow-lg"
                >
                  Enable Notifications
                </button>
                <button 
                  onClick={() => { setShowModal(false); handleNext(); }} 
                  className="w-full py-3 bg-transparent text-red-500 rounded-2xl font-medium text-sm hover:bg-red-50 transition-colors"
                >
                  Continue without notifications
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-4">
    <div className="relative w-8 h-8">
      {[...Array(8)].map((_, i) => (
        <div
          key={i}
          className="absolute w-full h-full left-0 top-0"
          style={{ transform: `rotate(${i * 45}deg)` }}
        >
          <div 
            className="w-1 h-2.5 bg-white rounded-full mx-auto animate-pulse"
            style={{ animationDelay: `${i * 0.125}s`, opacity: 0.3 }} 
          />
        </div>
      ))}
    </div>
  </div>
);

const Skeleton = ({ className }: { className?: string }) => (
  <div className={cn("animate-pulse bg-black/5 rounded-lg", className)} />
);

const ProductCard = ({ product, onClick }: { product: any, onClick: () => void }) => (
  <motion.div 
    layoutId={`product-${product.id}`}
    className="relative group rounded-[20px] overflow-hidden bg-ios-card aspect-[3/4] cursor-pointer shadow-sm"
    onClick={onClick}
    whileTap={{ scale: 0.98 }}
  >
    <img 
      src={product.image} 
      alt={product.name}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60" />
    <div className="absolute bottom-3 left-3 right-3">
      <p className="text-[10px] font-bold text-white/80 uppercase tracking-wider mb-1">{product.brand}</p>
      <p className="text-sm font-medium text-white line-clamp-1 leading-tight">{product.name}</p>
      <div className="flex items-center justify-between mt-2">
        <span className="text-sm font-bold text-white">${product.price}</span>
        <button className="w-7 h-7 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center hover:bg-white/40 transition-colors">
          <Heart size={14} className="text-white" />
        </button>
      </div>
    </div>
  </motion.div>
);

const TabBar = ({ currentTab, onTabChange, onCartClick }: { currentTab: string, onTabChange: (tab: string) => void, onCartClick: () => void }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-black/40 backdrop-blur-xl pb-[env(safe-area-inset-bottom,20px)] pt-3 px-8 flex justify-between items-center mx-6 mb-6 rounded-[32px] shadow-2xl border border-white/10">
        <button 
           onClick={() => onTabChange('home')}
           className={cn("flex flex-col items-center gap-1 transition-colors", currentTab === 'home' ? "text-white" : "text-white/40")}
        >
           <Home size={24} strokeWidth={currentTab === 'home' ? 2.5 : 2} />
        </button>

        <button 
           onClick={() => onTabChange('shop-look')}
           className="relative -top-6 bg-white text-black w-14 h-14 rounded-full shadow-xl flex items-center justify-center hover:scale-105 transition-transform active:scale-95"
        >
           <Sparkles size={24} />
        </button>

        <button 
           onClick={onCartClick}
           className={cn("flex flex-col items-center gap-1 transition-colors", currentTab === 'cart' ? "text-white" : "text-white/40")}
        >
           <ShoppingBag size={24} strokeWidth={currentTab === 'cart' ? 2.5 : 2} />
        </button>
      </div>
    </div>
  );
};

const Sheet = ({ isOpen, onClose, children, title, detent = 'large' }: { isOpen: boolean, onClose: () => void, children: React.ReactNode, title?: string, detent?: 'medium' | 'large' }) => {
  const height = detent === 'medium' ? 'h-[50vh]' : 'h-[85vh]';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className={cn(
              "fixed bottom-0 left-0 right-0 z-[70] rounded-t-[32px] bg-[#111111] overflow-hidden flex flex-col transition-all duration-500 border-t border-white/10",
              height
            )}
          >
            <div className="h-1.5 w-12 bg-white/20 rounded-full mx-auto mt-3 mb-4 flex-shrink-0 cursor-grab active:cursor-grabbing" />
            {title && (
              <div className="px-6 pb-4 border-b border-white/5 flex justify-between items-center">
                <h2 className="text-lg font-semibold text-white">{title}</h2>
                <button onClick={onClose} className="p-2 bg-white/10 rounded-full text-white">
                  <X size={16} />
                </button>
              </div>
            )}
            <div className="flex-1 overflow-y-auto no-scrollbar p-0">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const ShopTheLookScreen = ({ onBack }: { onBack: () => void }) => {
  const [selectedHotspot, setSelectedHotspot] = useState<string | null>(null);
  
  // Mock Image and Hotspots
  const LOOK_IMG = "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop";
  const HOTSPOTS = [
     { id: 'h1', x: 45, y: 35, product: PRODUCTS[0] },
     { id: 'h2', x: 55, y: 65, product: PRODUCTS[5] }
  ];

  return (
    <motion.div 
      className="fixed inset-0 z-40 bg-black text-white"
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0, bottom: 0.3 }}
      onDragEnd={(e, { offset, velocity }) => {
        if (offset.y > 150 || velocity.y > 200) {
          onBack();
        }
      }}
    >
       {/* Full Screen Image */}
       <div className="relative w-full h-[65vh]">
          <img src={LOOK_IMG} className="w-full h-full object-cover opacity-90" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
          
          {/* Hotspots */}
          {HOTSPOTS.map(spot => (
             <motion.button
                key={spot.id}
                style={{ top: `${spot.y}%`, left: `${spot.x}%` }}
                className="absolute w-8 h-8 -ml-4 -mt-4 rounded-full bg-white/20 backdrop-blur-md border border-white/50 flex items-center justify-center z-20"
                whileTap={{ scale: 0.9 }}
                onClick={() => setSelectedHotspot(selectedHotspot === spot.id ? null : spot.id)}
             >
                <div className={`w-2.5 h-2.5 rounded-full shadow-glow transition-colors ${selectedHotspot === spot.id ? 'bg-white' : 'bg-white/60'}`} />
             </motion.button>
          ))}

          {/* Hotspot Popover Removed as requested */}
       </div>

       {/* Navigation */}
       <div className="absolute top-14 left-6 z-50">
          <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white">
             <ChevronLeft size={24} />
          </button>
       </div>

       {/* Filter Button */}
       <div className="absolute top-14 right-6 z-50">
          <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white/30 transition-colors">
             <SlidersHorizontal size={20} />
          </button>
       </div>

       {/* Bottom Sheet Content - Expanded Height */}
       <div className="absolute bottom-0 left-0 right-0 h-[45vh] bg-black rounded-t-[32px] p-6 flex flex-col shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
          <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-6" />
          <h2 className="text-white text-xl font-bold mb-6">Shop items from this look</h2>
          
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-8 flex-1 items-start snap-x snap-mandatory">
             {PRODUCTS.slice(0, 4).map(p => (
                <div key={p.id} className="w-[160px] flex-shrink-0 flex flex-col gap-3 snap-center">
                   <div className="aspect-[3/4] bg-white/10 rounded-2xl overflow-hidden relative">
                      <img src={p.image} className="w-full h-full object-cover" />
                   </div>
                   
                   <div className="px-1">
                      <p className="text-white/60 text-[10px] font-bold uppercase tracking-wider mb-1">{p.brand}</p>
                      <h3 className="text-white text-sm font-medium truncate mb-1">{p.name}</h3>
                      <p className="text-white font-bold text-sm mb-3">${p.price}</p>
                      
                      <div className="flex gap-2">
                         <button className="flex-1 h-8 bg-white text-black rounded-full text-[10px] font-bold flex items-center justify-center hover:bg-gray-200 active:scale-95 transition-all">
                            Add
                         </button>
                         <button className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-white/20 active:scale-90 transition-all">
                            <Heart size={14} />
                         </button>
                      </div>
                   </div>
                </div>
             ))}
          </div>
       </div>
    </motion.div>
  );
};

const HomeScreen = ({ onProductClick, onUploadClick, onCartClick }: { onProductClick: (p: any) => void, onUploadClick: () => void, onCartClick: () => void }) => {
  return (
    <div className="min-h-screen bg-[#111111] text-white pb-32 pt-14 px-6">
       {/* Header */}
       <div className="flex justify-between items-start mb-8">
          <h1 className="text-3xl font-medium tracking-tighter text-white" style={{ fontFamily: '"Times New Roman", serif' }}>aesthetic</h1>
          
          <div className="relative">
             <div className="w-10 h-10 rounded-full bg-[#FF2D55] flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-pink-500/20">L</div>
          </div>
       </div>

       {/* Profile Section */}
       <div className="flex flex-col items-center mb-10">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/10 mb-3 shadow-xl">
             <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover" />
          </div>
          <p className="text-white/60 font-medium text-sm">@johndoe23</p>
       </div>

       {/* Recents */}
       <section className="mb-8">
          <div className="flex justify-between items-baseline mb-4">
             <h2 className="text-lg font-bold text-white">Recents</h2>
             <button className="text-xs font-medium text-white/60 hover:text-white transition-colors">View All</button>
          </div>
          <div className="flex gap-3 overflow-x-auto no-scrollbar -mx-6 px-6 pb-4">
             {[
               'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=300',
               'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=300',
               'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=300',
               'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=300'
             ].map((img, i) => (
                <motion.div 
                  key={i} 
                  className="w-20 h-20 flex-shrink-0 rounded-2xl overflow-hidden bg-white/5 border border-white/10 relative"
                  whileTap={{ scale: 0.95 }}
                  onClick={onUploadClick} // Link to Shop The Look for demo
                >
                   <img src={img} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                </motion.div>
             ))}
          </div>
       </section>

       {/* Favorites Card */}
       <motion.div 
         className="w-full bg-[#1C1C1E] rounded-[32px] p-6 relative overflow-hidden mb-4 h-48 border border-white/5"
         whileTap={{ scale: 0.98 }}
       >
          <div className="relative z-10 h-full flex flex-col justify-center">
             <p className="text-4xl font-bold text-white mb-1">201</p>
             <p className="text-white/60 font-bold text-lg">Favorites</p>
          </div>
          
          {/* Stacked Product Images */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-12 flex">
             {[0, 1, 2].map((offset) => (
               <div 
                 key={offset}
                 className="w-28 h-36 rounded-xl bg-white shadow-2xl overflow-hidden border-4 border-[#1C1C1E] transform -rotate-6 origin-bottom-left"
                 style={{ 
                   marginLeft: offset === 0 ? 0 : -60, 
                   zIndex: 3 - offset,
                   transform: `rotate(${offset * 5 - 10}deg) translateY(${offset * 10}px)`
                 }}
               >
                  <img src={PRODUCTS[offset % PRODUCTS.length].image} className="w-full h-full object-cover" />
               </div>
             ))}
          </div>
       </motion.div>

       {/* Grid Actions */}
       <div className="grid grid-cols-2 gap-4 mb-8">
          <motion.div 
            className="bg-[#1C1C1E] rounded-[32px] p-5 h-28 flex flex-col justify-between border border-white/5"
            whileTap={{ scale: 0.98 }}
          >
             <ShoppingBag size={20} className="text-white" />
             <span className="text-white font-bold text-sm">Order History</span>
          </motion.div>
          <motion.div 
            className="bg-[#1C1C1E] rounded-[32px] p-5 h-28 flex flex-col justify-between border border-white/5"
            whileTap={{ scale: 0.98 }}
          >
             <SlidersHorizontal size={20} className="text-white" />
             <span className="text-white font-bold text-sm">Preferences</span>
          </motion.div>
       </div>

       {/* Cart Checkout Button */}
       <motion.button 
         className="w-full py-5 bg-[#1C1C1E] rounded-[32px] border border-white/10 relative overflow-hidden group"
         whileTap={{ scale: 0.98 }}
         onClick={onCartClick}
       >
          <div className="relative z-10 flex flex-col items-center">
             <span className="text-2xl font-bold text-white mb-1">3 Items In Cart</span>
             <span className="text-white/60 text-xs font-medium">click to checkout</span>
          </div>
          <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
       </motion.button>
    </div>
  );
};

const ProductDetailSheet = ({ product, isOpen, onClose }: { product: any, isOpen: boolean, onClose: () => void }) => {
  if (!product) return null;
  
  // Mock multiple images for carousel
  const images = [product.image, product.image, product.image];

  return (
    <Sheet isOpen={isOpen} onClose={onClose} detent="large">
      <div className="flex flex-col h-full bg-[#111111]">
        <div className="relative h-[50vh] w-full bg-[#111111]">
           {/* Image Carousel */}
           <div className="absolute inset-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar">
              {images.map((img, i) => (
                 <div key={i} className="w-full h-full flex-shrink-0 snap-center relative">
                    <img src={img} className="w-full h-full object-cover" alt={product.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1E] to-transparent pointer-events-none" />
                 </div>
              ))}
           </div>
           
           {/* Pagination Dots */}
           <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-1.5 z-10">
              <div className="w-1.5 h-1.5 rounded-full bg-white shadow-sm" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/30 shadow-sm" />
              <div className="w-1.5 h-1.5 rounded-full bg-white/30 shadow-sm" />
           </div>

           <div className="absolute top-4 right-4 z-10">
              <button className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white shadow-lg border border-white/10">
                 <Heart size={20} />
              </button>
           </div>
        </div>
        
        <div className="p-6 flex-1 bg-[#1C1C1E] relative -mt-6 rounded-t-[32px] z-20 shadow-[0_-8px_40px_rgba(0,0,0,0.5)] border-t border-white/5">
           <div className="flex justify-between items-start mb-2">
              <div>
                 <p className="text-xs font-bold text-white/50 uppercase tracking-wider mb-1">{product.brand}</p>
                 <h2 className="text-2xl font-bold text-white">{product.name}</h2>
              </div>
              <span className="text-2xl font-bold text-white">${product.price}</span>
           </div>

           <div className="flex gap-2 mb-6">
              {['XS', 'S', 'M', 'L', 'XL'].map(size => (
                 <button key={size} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-sm font-medium text-white hover:border-white hover:bg-white hover:text-black transition-all">
                    {size}
                 </button>
              ))}
           </div>

           <div className="space-y-3 mt-auto">
              <button className="w-full py-4 bg-white text-black rounded-full font-bold text-lg shadow-lg active:scale-95 transition-transform">
                 Purchase
              </button>
              <button className="w-full py-4 bg-[#2C2C2E] text-white rounded-full font-bold text-lg hover:bg-[#3A3A3C] active:scale-95 transition-transform">
                 Add to Cart
              </button>
           </div>
           
           <div className="mt-6 flex justify-center">
              <button className="text-sm font-medium text-white/50 hover:text-white transition-colors flex items-center gap-1">
                 More Information <ChevronLeft size={14} className="-rotate-90" />
              </button>
           </div>
        </div>
      </div>
    </Sheet>
  );
};

const CartSheet = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const cartItems = [
    { product: PRODUCTS[0], quantity: 1, size: 'M', color: 'Black' },
    { product: PRODUCTS[2], quantity: 2, size: '500ml', color: 'Default' }
  ];
  
  const total = cartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <Sheet isOpen={isOpen} onClose={onClose} title="Your Cart" detent="large">
       <div className="p-6 pb-32 bg-[#111111] min-h-full">
          {/* Group by Brand - Mocked Logic */}
          <div className="space-y-8">
             <div>
                <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-4">Acne Studios</h3>
                <div className="bg-[#1C1C1E] rounded-2xl p-4 flex gap-4 shadow-sm border border-white/5 relative overflow-hidden group">
                   <div className="w-20 h-24 bg-[#2C2C2E] rounded-xl overflow-hidden flex-shrink-0">
                      <img src={PRODUCTS[0].image} className="w-full h-full object-cover opacity-90" />
                   </div>
                   <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                         <div className="flex justify-between items-start">
                            <h4 className="font-bold text-white text-sm">{PRODUCTS[0].name}</h4>
                            <button className="text-white/40 hover:text-white"><X size={16}/></button>
                         </div>
                         <p className="text-xs text-white/50 mt-1">Black / M</p>
                      </div>
                      <div className="flex justify-between items-center">
                         <div className="flex items-center gap-3 bg-[#2C2C2E] rounded-full px-3 py-1 border border-white/5">
                            <button className="w-5 h-5 flex items-center justify-center text-sm text-white/60 hover:text-white">-</button>
                            <span className="text-xs font-bold w-3 text-center text-white">1</span>
                            <button className="w-5 h-5 flex items-center justify-center text-sm text-white/60 hover:text-white">+</button>
                         </div>
                         <span className="font-bold text-sm text-white">${PRODUCTS[0].price}</span>
                      </div>
                   </div>
                </div>
             </div>

             <div>
                <h3 className="text-xs font-bold text-white/50 uppercase tracking-wider mb-4">Aesop</h3>
                <div className="bg-[#1C1C1E] rounded-2xl p-4 flex gap-4 shadow-sm border border-white/5 relative overflow-hidden group">
                   <div className="w-20 h-24 bg-[#2C2C2E] rounded-xl overflow-hidden flex-shrink-0">
                      <img src={PRODUCTS[2].image} className="w-full h-full object-cover opacity-90" />
                   </div>
                   <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                         <div className="flex justify-between items-start">
                            <h4 className="font-bold text-white text-sm">{PRODUCTS[2].name}</h4>
                            <button className="text-white/40 hover:text-white"><X size={16}/></button>
                         </div>
                         <p className="text-xs text-white/50 mt-1">500ml</p>
                      </div>
                      <div className="flex justify-between items-center">
                         <div className="flex items-center gap-3 bg-[#2C2C2E] rounded-full px-3 py-1 border border-white/5">
                            <button className="w-5 h-5 flex items-center justify-center text-sm text-white/60 hover:text-white">-</button>
                            <span className="text-xs font-bold w-3 text-center text-white">2</span>
                            <button className="w-5 h-5 flex items-center justify-center text-sm text-white/60 hover:text-white">+</button>
                         </div>
                         <span className="font-bold text-sm text-white">${PRODUCTS[2].price * 2}</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>

          <div className="mt-8 p-6 bg-[#1C1C1E] rounded-[24px] border border-white/5">
             <div className="space-y-2 mb-6">
                <div className="flex justify-between text-white/60 text-sm">
                   <span>Subtotal</span>
                   <span>${total}</span>
                </div>
                <div className="flex justify-between text-white/60 text-sm">
                   <span>Shipping</span>
                   <span>Free</span>
                </div>
             </div>
             <div className="flex justify-between text-white font-bold text-xl mb-6 pt-4 border-t border-white/5">
                <span>Total</span>
                <span>${total}</span>
             </div>
             <button className="w-full py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-gray-200 active:scale-95 transition-all flex items-center justify-center gap-2">
                Continue to Checkout
             </button>
          </div>
       </div>
    </Sheet>
  );
};

// --- Main App Layout ---

const AppLayout = ({ children, currentTab, onTabChange, onCartClick }: { children: React.ReactNode, currentTab: string, onTabChange: (t: string) => void, onCartClick: () => void }) => {
  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans selection:bg-ios-blue/30">
      <div className="max-w-md mx-auto min-h-screen relative shadow-2xl bg-[#111111] overflow-hidden border-x border-white/5">
        {/* Dynamic Background Gradients with Parallax-like movement */}
        <motion.div 
          animate={{ 
            x: [0, 20, 0], 
            y: [0, 30, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="fixed top-[-10%] left-[-10%] w-[70%] h-[50vh] bg-ios-blue/5 blur-[120px] pointer-events-none rounded-full" 
        />
        <motion.div 
          animate={{ 
            x: [0, -30, 0], 
            y: [0, -20, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 25, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="fixed bottom-[-10%] right-[-10%] w-[70%] h-[40vh] bg-ios-purple/5 blur-[120px] pointer-events-none rounded-full" 
        />

        {children}
        
        {/* Only show TabBar on Home */}
        {currentTab === 'home' && <TabBar currentTab={currentTab} onTabChange={onTabChange} onCartClick={onCartClick} />}
      </div>
    </div>
  );
};

// --- App Entry ---

export default function App() {
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [currentTab, setCurrentTab] = useState('home'); // 'home' | 'shop-look'
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<any>(null);

  return (
    <HashRouter>
      <div className="relative min-h-screen w-full bg-white text-black">
        <AnimatePresence mode="wait">
          {!hasOnboarded ? (
            <motion.div 
              key="onboarding"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, filter: "blur(20px)", scale: 1.05 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="fixed inset-0 z-[100]"
            >
              <OnboardingScreen onComplete={() => setHasOnboarded(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="app-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="relative w-full min-h-screen"
            >
              <AppLayout 
                 currentTab={currentTab} 
                 onTabChange={setCurrentTab} 
                 onCartClick={() => setIsCartOpen(true)}
              >
                 {currentTab === 'home' && (
                    <motion.div 
                      key="home-tab"
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      exit={{ opacity: 0 }}
                      className="min-h-screen"
                    >
                       <HomeScreen 
                          onProductClick={setSelectedProduct} 
                          onUploadClick={() => setCurrentTab('shop-look')}
                          onCartClick={() => setIsCartOpen(true)}
                       />
                    </motion.div>
                 )}
                 
                 {currentTab === 'shop-look' && (
                    <motion.div 
                      key="shop-look-tab"
                      initial={{ opacity: 0, y: 20 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: 20 }}
                      className="absolute inset-0 z-30 bg-black"
                    >
                       <ShopTheLookScreen onBack={() => setCurrentTab('home')} />
                    </motion.div>
                 )}

                 {/* Modals */}
                 <CartSheet isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
                 <ProductDetailSheet 
                    product={selectedProduct} 
                    isOpen={!!selectedProduct} 
                    onClose={() => setSelectedProduct(null)} 
                 />
              </AppLayout>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </HashRouter>
  );
}