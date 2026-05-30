"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Box, Server, Zap, BrainCircuit } from "lucide-react";

const cards = [
  {
    title: "Create at the speed of thought",
    body: "Tell FlowState your idea, and watch it transform into a working app with all the building blocks already in place, from beautifully designed pages to user flows and one-click integrations.",
    action: "Start building",
    icon: Box,
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "A backend that builds with you",
    body: "While you shape the idea, FlowState automatically sets up the logic and infrastructure so your app works out of the box. User logins, authentication, data storage, and role-based permissions are generated behind the scenes.",
    action: "Start building",
    icon: Server,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "Ready to use, instantly",
    body: "Our platform comes with built-in hosting, analytics, and custom domains so when your app is ready to go live, all you have to do is press publish.",
    action: "Start building",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
  },
  {
    title: "One platform. Any agent.",
    body: "Get access to the latest AI models as they launch. FlowState automatically selects the best model for your project, or you can choose the one that fits your build, your style, and your workflow.",
    action: "Start building",
    icon: BrainCircuit,
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800",
  }
];

const CardItem = ({ card, index }: { card: typeof cards[0], index: number }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="flex flex-col lg:flex-row items-center justify-between gap-12 py-24 border-b border-white/10 last:border-0"
    >
      <div className={`flex-1 space-y-6 ${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
        <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/20">
          <card.icon className="text-white h-6 w-6" />
        </div>
        <h2 className="text-4xl font-bold tracking-tight text-white">{card.title}</h2>
        <p className="text-lg text-white/70 leading-relaxed">{card.body}</p>
        <button className="flex items-center gap-2 text-white font-medium bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full transition-colors border border-white/20">
          {card.action}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      <div className={`flex-1 w-full ${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
        <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black/50 shadow-2xl">
          <img src={card.image} alt={card.title} className="object-cover w-full h-full opacity-80 hover:opacity-100 transition-opacity duration-500" />
        </div>
      </div>
    </motion.div>
  );
};

export default function ScrollCards() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-24">
      {cards.map((card, idx) => (
        <CardItem key={idx} card={card} index={idx} />
      ))}
    </div>
  );
}
