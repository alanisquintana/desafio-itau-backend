import './App.css';
import Header from './components/Layout/HeaderComponent.tsx';
import Content from './components/Layout/ContentComponent.tsx';
import Footer from './components/Layout/FooterComponent.tsx';

function App() {
  return (
    <>
      <Header />
        <Content />
      <Footer />
    </>
  );
}

export default App;
