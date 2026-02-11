import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { PropertyGrid } from '../components/PropertyGrid';

export function Properties() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-24">
        <div className="bg-[var(--color-obsidian)] text-white py-16">
          <div className="container-default text-center">
            <h1 className="text-5xl font-bold mb-4">Property Listings</h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              Discover your next home from our curated collection of premium properties
            </p>
          </div>
        </div>
        <PropertyGrid />
      </main>
      <Footer />
    </div>
  );
}
