import { Route, Switch } from 'wouter';
import NotFound from '@/pages/not-found';
import { HeroSection } from './components/hero-section';
import { MenuSection } from './components/menu-section';
import { ReviewsSection } from './components/reviews-section';
import { SiteFooter } from './components/site-footer';
import { SiteHeader } from './components/site-header';
import { VisitSection } from './components/visit-section';
import { WelcomeSection } from './components/welcome-section';

function Home() {
  return (
    <div className="site-shell min-h-[100dvh]">
      <SiteHeader />
      <main>
        <HeroSection />
        <WelcomeSection />
        <MenuSection />
        <ReviewsSection />
        <VisitSection />
      </main>
      <SiteFooter />
    </div>
  );
}

function App() {
  return <Switch><Route path="/" component={Home} /><Route component={NotFound} /></Switch>;
}

export default App;
