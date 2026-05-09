import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import HeroSection from '../sections/HeroSection';

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <PageTransition className="relative z-10">
      <HeroSection onOpenLove={() => navigate('/love')} onOpenMemories={() => navigate('/memories')} />
    </PageTransition>
  );
}