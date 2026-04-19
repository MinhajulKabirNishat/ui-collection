export default function FeatureCard() {
  return (
    <div className="group relative p-1 rounded-2xl bg-gradient-to-b from-gray-200 to-gray-50 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="bg-white p-6 rounded-[14px] h-full">
        
        <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center mb-4 text-white shadow-indigo-200 shadow-lg">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        
        <h3 className="text-lg font-bold text-gray-900 mb-1">Fast Performance</h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          Optimized for speed. Load your assets in milliseconds with our global edge network.
        </p>
        
      
        <div className="mt-4 flex items-center text-indigo-600 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
          Learn more <span className="ml-1">→</span>
        </div>
      </div>
    </div>
  );
}