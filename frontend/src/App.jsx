import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Timetable from './pages/Timetable';
import AcademicPlanning from './pages/AcademicPlanning';

function Topbar() {
  const location = useLocation();
  const getPageName = () => {
    switch (location.pathname) {
      case '/dashboard': return 'Dashboard';
      case '/timetable': return 'Weekly Timetable';
      case '/planning': return 'Academic Planning';
      default: return 'College ERP';
    }
  };

  return (
    <header className="erp-topbar" style={{ height: '80px', paddingRight: '24px' }}>
      <button className="erp-topbar__btn" data-erp-sidebar-toggle>
        <i className="fa-solid fa-bars"></i>
      </button>
      <nav className="erp-topbar__breadcrumb" data-erp-breadcrumb style={{ whiteSpace: 'nowrap', zIndex: 2 }}>
        <span>{getPageName()}</span>
      </nav>
      <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', paddingLeft: '30px' }}>
        <img 
          src="https://www.pvgcoet.ac.in/wp-content/uploads/2025/07/pvgcoet-logo-v3.jpg" 
          alt="PVG's College of Engineering, Technology and Management, Pune" 
          style={{ width: '100%', height: '100%', maxHeight: '60px', objectFit: 'contain', objectPosition: 'center' }} 
        />
      </div>
    </header>
  );
}

function MainContent() {
  return (
    <main className="erp-main" style={{ overflowY: 'auto', flex: 1, padding: '24px' }}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/timetable" element={<Timetable />} />
        <Route path="/planning" element={<AcademicPlanning />} />
      </Routes>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* The erp-theme expects sidebar, topbar, and main to be placed at the root level side-by-side or wrapped in a container if needed.
          We will wrap them in a flex container that acts as the body replacement if erp-theme doesn't style body directly. */}
      <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'hidden', '--erp-topbar-h': '80px' }}>
          <Topbar />
          <MainContent />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
