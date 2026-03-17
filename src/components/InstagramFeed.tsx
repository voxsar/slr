import { Instagram } from 'lucide-react';

export default function InstagramFeed() {
  const posts = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Community dialogue session in Colombo'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Youth leaders gathering for peace'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/3184338/pexels-photo-3184338.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Interfaith unity celebration'
    },
    {
      id: 4,
      image: 'https://images.pexels.com/photos/3184287/pexels-photo-3184287.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Women empowerment workshop'
    },
    {
      id: 5,
      image: 'https://images.pexels.com/photos/1157557/pexels-photo-1157557.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Cultural exchange festival'
    },
    {
      id: 6,
      image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400',
      caption: 'Community building activities'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center space-x-2 mb-4">
            <Instagram className="text-amber-700" size={32} />
            <span className="text-amber-700 font-semibold text-sm uppercase tracking-wide">Gallery</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Gallery From the Community
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            A visual look at the people, programmes, and community moments behind the movement.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {posts.map((post) => (
            <div
              key={post.id}
              className="relative aspect-square group cursor-pointer overflow-hidden rounded-lg"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm">{post.caption}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-amber-600 via-orange-600 to-red-600 hover:from-amber-700 hover:via-orange-700 hover:to-red-700 text-white px-8 py-4 rounded-full font-semibold transition-all shadow-lg hover:shadow-xl"
          >
            <Instagram size={20} />
            <span>Follow @SLReconciliation</span>
          </a>
        </div>
      </div>
    </section>
  );
}
