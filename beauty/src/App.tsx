import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Home from './pages/home';
import Services from './pages/services';
import Projects from './pages/projects';
import About from './pages/about';
import ContactUs from './pages/contactUs';
import Teams from './pages/teams';
import NotFound from './pages/notFound';
import Footer from './components/footer';
import Header from './components/header';
import { HelmetProvider } from 'react-helmet-async'; 
import ScrollToTop from './components/scrollToTop'; 

function App() {
  // Explicitly typing state as boolean for TypeScript safety
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Only an explicit choice is saved; until then the site follows the device setting.
  const toggleTheme = () => {
    localStorage.setItem('theme', darkMode ? 'light' : 'dark');
    setDarkMode(!darkMode);
  };

  return (
    <HelmetProvider>
      <BrowserRouter>
        <ScrollToTop /> 
        
        <div className='min-h-screen flex flex-col bg-canvas text-ink'>
          
          <Header 
            darkMode={darkMode} 
            toggleTheme={toggleTheme}
          />

          
          <main className='flex-grow'>
            <Routes>
              <Route path="/" element={<Home/>}/>
              <Route path="/services" element={<Services/>}/>
              <Route path="/projects" element={<Projects/>}/>
              <Route path="/about" element={<About/>}/>
              <Route path='/teams' element={<Teams/>}/>
              <Route path='/contactUs' element={<ContactUs/>}/>
              <Route path="*" element={<NotFound/>}/>
            </Routes>
          </main>

          <Footer/>
        </div>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;