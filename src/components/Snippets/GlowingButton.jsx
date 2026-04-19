export default function GlowingButton() {
  return (
    <div className="flex items-center justify-center p-12 bg-white border border-gray-100 rounded-2xl">
      <button 
        className="
          group relative cursor-pointer px-8 py-3 
          bg-indigo-600 text-white font-semibold rounded-xl
          transition-all duration-200 ease-out
          hover:bg-indigo-500 hover:-translate-y-0.5
          active:scale-95 active:translate-y-0
          shadow-[0_1px_2px_rgba(0,0,0,0.05),0_4px_12px_rgba(79,70,229,0.3)]
          hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_8px_20px_rgba(79,70,229,0.4)]
        "
      >
        <span className="absolute inset-0 rounded-xl bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <span className="relative flex items-center gap-2">
          Get Started
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-4 w-4 transition-transform group-hover:translate-x-1" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </span>
      </button>
    </div>
  );
}