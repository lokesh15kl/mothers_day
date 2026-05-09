import PageTransition from '../components/PageTransition';
import MemoriesGallerySection from '../sections/MemoriesGallerySection';

export default function MemoriesPage() {
  return (
    <PageTransition className="relative z-10 px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <MemoriesGallerySection />
      </div>
    </PageTransition>
  );
}