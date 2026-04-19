import GlowingButton from "./components/Snippets/GlowingButton";
import GlassCard from "./components/Snippets/GlassCard";
import FeatureCard from "./components/Snippets/FeatureCard";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      
      <header className="mb-16 text-center">
        <div className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest text-indigo-600 uppercase bg-indigo-50 rounded-full">
          Component Gallery
        </div>
        <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight">
          Modern UI Snippets
        </h1>
        
      </header>

      <main className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          
          {/* Snippet 1: Glowing Button (Dark Theme) */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-400 ml-1 italic">01. Interactive Glow</p>
            <GlowingButton />
          </div>


          {/* Snippet 2: Glassmorphism Card (Gradient Theme) */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-400 ml-1 italic">02. Glassmorphism</p>
            <GlassCard />
          </div>

          {/* Snippet 3: Bento-style Feature Card (Light Theme) */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-400 ml-1 italic">03. Feature Bento</p>
            <FeatureCard />
          </div>
          
        </div>
      </main>

      <footer className="mt-24 py-8 border-t border-gray-200 text-center">
        <p className="text-gray-400 text-sm font-medium">
           UI Collection • 2026
        </p>
      </footer>
    </div>
  );
}

export default App;