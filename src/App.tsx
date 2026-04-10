import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Portfolio from './pages/Portfolio';
import ArtistryHub from './pages/ArtistryHub';
import HealthTrackPro from './pages/HealthTrackPro';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/artistryhub" element={<ArtistryHub />} />
        <Route path="/healthtrack" element={<HealthTrackPro />} />
      </Routes>
    </Router>
  );
}

export default App;
