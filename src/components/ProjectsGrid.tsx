import { useState, useEffect } from 'react';
import { MapPin, Calendar } from 'lucide-react';
import {
  fallbackProjects,
  isSupabaseConfigured,
  Project,
  supabase,
} from '../lib/supabase';

export default function ProjectsGrid() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setProjects(fallbackProjects);
      setIsLoading(false);
      return;
    }

    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    if (!supabase) {
      setProjects(fallbackProjects);
      setIsLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .eq('is_featured', false)
      .order('created_at', { ascending: false });

    if (data && !error) {
      setProjects(data);
    } else {
      setProjects(fallbackProjects);
    }
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <section id="projects" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-1/3 mb-12"></div>
            <div className="grid md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-96 bg-gray-200 rounded-xl"></div>
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-emerald-700 font-semibold text-sm uppercase tracking-wide">Our Initiatives</span>
          <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-4">Projects Making Change</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Explore our community-led initiatives bringing people together across Sri Lanka
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-gray-100 hover:border-amber-200"
            >
              <div className="relative overflow-hidden h-56">
                <img
                  src={project.image_url}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {project.category && (
                  <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-600 to-orange-600 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
                    {project.category}
                  </div>
                )}
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {project.title}
                </h3>

                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  {project.location && (
                    <div className="flex items-center">
                      <MapPin size={14} className="mr-2 text-amber-700" />
                      {project.location}
                    </div>
                  )}
                  {project.date && (
                    <div className="flex items-center">
                      <Calendar size={14} className="mr-2 text-emerald-700" />
                      {project.date}
                    </div>
                  )}
                </div>

                <button className="text-amber-700 hover:text-amber-800 font-semibold text-sm flex items-center group/btn">
                  Learn More
                  <span className="ml-2 group-hover/btn:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
