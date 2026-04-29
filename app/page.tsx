// app/page.tsx
import TopSection from '@/components/top-section/top-section';
import MiddleSection from '@/components/middle-section/middle-section';
import Footer from '@/components/footer/footer';
export default function Home() {
  return (
    <main>
      <TopSection />
      <MiddleSection />
      <Footer />
    </main>
  );
}