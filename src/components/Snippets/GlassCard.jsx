export default function GlassCard() {
  return (
    <div className="relative p-12 bg-gray-100/50 rounded-2xl flex items-center justify-center overflow-hidden border border-gray-100">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-200/50 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-pink-100/60 rounded-full blur-3xl" />
      <div className="
        relative z-10 w-full max-w-sm p-7 
        backdrop-blur-xl bg-white/30 
        rounded-2xl 
        shadow-[0_12px_40px_rgba(0,0,0,0.1)]
        border border-white/40
      "
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent" />
        
        <h3 className="text-xl font-extrabold text-gray-950 tracking-tight mb-2">
          Minimalist Frost
        </h3>
        <p className="text-gray-700 text-base leading-relaxed">
          A soft, production-ready glassmorphism effect that prioritizes legibility over the flash.
        </p>
      </div>
    </div>
  );
}