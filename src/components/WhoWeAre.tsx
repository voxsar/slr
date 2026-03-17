import { Heart, Users, Target, Globe } from 'lucide-react';

export default function WhoWeAre() {
  const values = [
    {
      icon: Heart,
      title: 'Compassion',
      description: 'We approach reconciliation with empathy and understanding for all communities.',
      color: 'text-red-700',
      bgColor: 'bg-red-50'
    },
    {
      icon: Users,
      title: 'Inclusion',
      description: 'Every voice matters in building a harmonious and united Sri Lanka.',
      color: 'text-emerald-700',
      bgColor: 'bg-emerald-50'
    },
    {
      icon: Target,
      title: 'Action',
      description: 'We transform dialogue into concrete initiatives that create lasting change.',
      color: 'text-amber-700',
      bgColor: 'bg-amber-50'
    },
    {
      icon: Globe,
      title: 'Unity',
      description: 'We celebrate our diversity while fostering a shared vision for the future.',
      color: 'text-orange-700',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-emerald-700 font-semibold text-sm uppercase tracking-wide">About Us</span>
            <h2 className="text-4xl font-bold text-gray-900 mt-2 mb-6 leading-tight">
              Building Bridges Across Communities
            </h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                The Sri Lanka Reconciliation Movement is a grassroots initiative dedicated to fostering peace, understanding, and unity among all communities in Sri Lanka. We believe that true reconciliation comes from genuine dialogue, mutual respect, and collective action.
              </p>
              <p>
                Founded by community leaders, activists, and peace advocates, our movement brings together people from diverse backgrounds to address historical grievances, build trust, and create a shared vision for our nation's future.
              </p>
              <p>
                Through community dialogues, educational programs, cultural exchanges, and collaborative projects, we work to heal divisions and strengthen the social fabric of our beautiful island nation.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">500+</div>
                <div className="text-sm text-gray-600 font-medium">Participants</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">50+</div>
                <div className="text-sm text-gray-600 font-medium">Communities</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-red-600 to-amber-600 bg-clip-text text-transparent">25+</div>
                <div className="text-sm text-gray-600 font-medium">Projects</div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all border border-gray-100 hover:border-gray-200 hover:bg-gradient-to-br hover:from-white hover:to-gray-50"
                >
                  <div className={`w-14 h-14 ${value.bgColor} rounded-full flex items-center justify-center mb-4`}>
                    <Icon className={`${value.color}`} size={26} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
