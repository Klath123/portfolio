import { BrowserRouter as Routerz_Hehe, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Terminal from './pages/Terminal';
import Landing from './pages/Landing';
import './App.css'
import VSCodePortfolio from './pages/VSCodePortfolio';
import Hehe from './pages/Hehe';
import Resume from './pages/Resume';
import Login from './pages/Login';
import UploadResume from './pages/UploadResume';
import { useVisitorTracking } from './hooks/useVisitorTracking'; 
import { useEffect } from 'react';
// import { initAnalytics } from '@/firebase/analytics'; 
// import { getAnalytics } from 'firebase/analytics';
import AdminAnalytics from './components/AdminAnalytics';

function App() {
  const { trackVisit } = useVisitorTracking();

  useEffect(() => {
    // Track initial visit
    trackVisit();
    
    // Track route changes
    const handleRouteChange = () => {
      setTimeout(trackVisit, 100);
    };
    
    window.addEventListener('popstate', handleRouteChange);
    
    return () => {
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, [trackVisit]);

  return (
    <>
      <Routerz_Hehe >
        <Routes>
          <Route path='/hehe' element={<Hehe />} />
          <Route path='/home' element={<Home />} />
          <Route path='/terminal' element={<Terminal />} />
          <Route path='/' element={<Landing />} />
          <Route path='/vscode' element={<VSCodePortfolio />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/login" element={<Login />} />
          <Route path="/upload-resume" element={<UploadResume />} />
          <Route path='*' element={<div className='flex justify-center items-center h-screen text-gray-600'>404 - kuch ni hai yaha</div>} />
          <Route path="/admin" element={<AdminAnalytics />} />
        </Routes>
      </Routerz_Hehe>
    </>
  )
}

export default App
