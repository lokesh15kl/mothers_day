import PageTransition from '../components/PageTransition';
import Footer from '../sections/Footer';
import FinalThankYouSection from '../sections/FinalThankYouSection';

export default function ThanksPage() {
  return (
    <PageTransition className="relative z-10">
      <FinalThankYouSection />
      <Footer />
    </PageTransition>
  );
}