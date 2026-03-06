import { useReveal, useActiveSection } from './hooks';
import { Nav, Footer } from './components/layout';
import { 
  Hero, 
  VisualStrip, 
  Snapshot, 
  Products, 
  Quality, 
  Approvals, 
  Export, 
  Team, 
  Inquiry 
} from './components/sections';

export default function App() {
  useReveal();
  const active = useActiveSection();
  
  return (
    <>
      <Nav active={active} />
      <main>
        <Hero />
        <VisualStrip />
        <Snapshot />
        <Products />
        <Quality />
        <Approvals />
        <Export />
        <Team />
        <Inquiry />
      </main>
      <Footer />
    </>
  );
}
