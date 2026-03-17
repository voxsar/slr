import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  fallbackSlides,
  isSupabaseConfigured,
  supabase,
  SliderImage,
} from '../lib/supabase';

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slides, setSlides] = useState<SliderImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setSlides(fallbackSlides);
      setIsLoading(false);
      return;
    }

    fetchSlides();
  }, []);

  const fetchSlides = async () => {
    if (!supabase) {
      setSlides(fallbackSlides);
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('slider_images')
      .select('*')
      .order('order_index', { ascending: true });

    if (data && !error) {
      setSlides(data);
    } else {
      setSlides(fallbackSlides);
    }
    setIsLoading(false);
  };

  useEffect(() => {
    if (slides.length === 0) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  if (isLoading) {
    return (
      <div className="relative h-[600px] bg-gray-100 flex items-center justify-center">
        <div className="animate-pulse text-gray-400">Loading...</div>
      </div>
    );
  }

  if (slides.length === 0) {
    return null;
  }

  return (
    <div id="home" className="relative h-[500px] overflow-hidden bg-white">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={slide.image_url}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/40 to-transparent" />

          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-2xl pr-14 sm:pr-0">
                <h2 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
                  {slide.title}
                </h2>
                {slide.subtitle && (
                  <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
                    {slide.subtitle}
                  </p>
                )}
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white px-8 py-3 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl"
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        onClick={prevSlide}
        aria-label="Show previous slide"
        className="absolute left-2 sm:left-4 top-1/2 z-10 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
      >
        <ChevronLeft className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.75} />
      </button>

      <button
        onClick={nextSlide}
        aria-label="Show next slide"
        className="absolute right-2 sm:right-4 top-1/2 z-10 -translate-y-1/2 text-white/30 hover:text-white/70 transition-colors"
      >
        <ChevronRight className="h-8 w-8 sm:h-10 sm:w-10" strokeWidth={1.75} />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? 'bg-orange-600 w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
