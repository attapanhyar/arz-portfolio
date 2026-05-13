import Header from '@/components/header';
import Hero from '@/components/hero';
import PracticeAreas from '@/components/practice-areas';
import CaseResults from '@/components/case-results';
import Authority from '@/components/authority';
import Footer from '@/components/footer';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-warmWhite text-charcoal">
      <Header />
      <Hero />
      <PracticeAreas />
      <CaseResults />
      <Authority />
      <Footer />
    </main>
  );
}
