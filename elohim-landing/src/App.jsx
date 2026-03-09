import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Opportunity from './components/Opportunity';
import WhyNow from './components/WhyNow';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import TargetAudience from './components/TargetAudience';
import Team from './components/Team';
import FAQ from './components/FAQ';
import Closing from './components/Closing';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#020617] text-[#F9FAFB] font-sans selection:bg-[#22D3EE]/30 selection:text-white">
      <Header />
      <main>
        <Hero />
        <Problem />
        <Opportunity />
        <WhyNow />
        <HowItWorks />
        <Benefits />
        <TargetAudience />
        <Team />
        <FAQ />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}

export default App;
