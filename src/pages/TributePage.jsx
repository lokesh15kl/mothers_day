import PageTransition from '../components/PageTransition';
import InteractiveHeartSection from '../sections/InteractiveHeartSection';
import VideoTributeSection from '../sections/VideoTributeSection';

export default function TributePage() {
  return (
    <PageTransition className="relative z-10 px-4 pt-28 pb-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <VideoTributeSection />
        <InteractiveHeartSection />
      </div>
    </PageTransition>
  );
}