import Navigation from './components/Navigation';
import HeroSlider from './components/HeroSlider';
import FeaturedProject from './components/FeaturedProject';
import ProjectsGrid from './components/ProjectsGrid';
import WhoWeAre from './components/WhoWeAre';
import InstagramFeed from './components/InstagramFeed';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <main className="pt-20">
        <HeroSlider />
        <FeaturedProject />
        <ProjectsGrid />
        <WhoWeAre />
        <InstagramFeed />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
