import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-orange-100 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-3">
            <img
              src="/icon(1).png"
              alt="Logo"
              className="h-12 w-12 object-contain"
            />
            <div>
              <h1 className="text-lg font-bold bg-gradient-to-r from-amber-700 via-orange-500 to-emerald-700 bg-clip-text text-transparent">Sri Lanka Reconciliation</h1>
              <p className="text-xs text-gray-600 font-medium">United in Peace</p>
            </div>
          </div>

          <div className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-amber-700 transition-colors font-medium">Home</button>
            <button onClick={() => scrollToSection('featured')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Featured</button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Gallery</button>
            <button onClick={() => scrollToSection('projects')} className="text-gray-700 hover:text-emerald-700 transition-colors font-medium">Projects</button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-amber-700 transition-colors font-medium">About</button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-orange-600 transition-colors font-medium">Contact</button>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-gray-700">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-orange-100">
          <div className="px-4 py-4 space-y-2">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors font-medium">Home</button>
            <button onClick={() => scrollToSection('featured')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg transition-colors font-medium">Featured</button>
            <button onClick={() => scrollToSection('gallery')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors font-medium">Gallery</button>
            <button onClick={() => scrollToSection('projects')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-green-50 rounded-lg transition-colors font-medium">Projects</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-amber-50 rounded-lg transition-colors font-medium">About</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-3 text-gray-700 hover:bg-orange-50 rounded-lg transition-colors font-medium">Contact</button>
          </div>
        </div>
      )}
    </nav>
  );
}
