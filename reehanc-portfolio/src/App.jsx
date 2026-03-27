import Header from './components/layout/Header';
import Hero from './components/hero/Hero';
import BentoGrid from './components/bento/BentoGrid';
import WritingList from './components/writing/WritingList';
import Footer from './components/layout/Footer';

function App() {
  return (
    <>
      <Header />
      <Hero />
      <BentoGrid />
      <WritingList />
      <Footer />
    </>
  );
}

export default App;