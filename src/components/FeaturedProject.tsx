import { useState, useEffect } from 'react';
import { MapPin, Calendar } from 'lucide-react';
import {
  fallbackFeaturedProject,
  isSupabaseConfigured,
  Project,
  supabase,
} from '../lib/supabase';

export default function FeaturedProject() {
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setProject(fallbackFeaturedProject);
      setIsLoading(false);
      return;
    }

    fetchFeaturedProject();
  }, []);

  const fetchFeaturedProject = async () => {
    if (!supabase) {
      setProject(fallbackFeaturedProject);
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('is_featured', true)
      .maybeSingle();

    if (data && !error) {
      setProject(data);
    } else {
      setProject(fallbackFeaturedProject);
    }
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <section id="featured" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-12"></div>
            <div className="h-96 bg-gray-200 rounded"></div>
          </div>
        </div>
      </section>
    );
  }

  if (!project) {
    return null;
  }

  return (
    <section id="featured" className="py-20 bg-gradient-to-b from-amber-50 via-white to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-amber-700 font-semibold text-sm uppercase tracking-wide">Featured Initiative</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Spotlight on Our Impact</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">Discover the inspiring work we're doing to build bridges across communities</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-br from-amber-300/30 via-orange-300/30 to-emerald-300/30 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300"></div>
            <img
              src={project.image_url}
              alt={project.title}
              className="relative rounded-2xl shadow-2xl w-full h-[450px] object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h3 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">{project.title}</h3>
              <p className="text-lg text-gray-700 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-6 pt-4">
              {project.location && (
                <div className="flex items-center text-sm">
                  <MapPin size={18} className="mr-3 text-amber-700 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{project.location}</span>
                </div>
              )}
              {project.date && (
                <div className="flex items-center text-sm">
                  <Calendar size={18} className="mr-3 text-emerald-700 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{project.date}</span>
                </div>
              )}
              {project.category && (
                <div>
                  <span className="inline-block bg-gradient-to-r from-amber-100 to-orange-100 text-amber-900 px-4 py-2 rounded-full text-sm font-semibold">
                    {project.category}
                  </span>
                </div>
              )}
            </div>

            <div className="pt-6">
              <button className="bg-gradient-to-r from-amber-600 via-orange-600 to-orange-600 hover:from-amber-700 hover:via-orange-700 hover:to-orange-700 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
