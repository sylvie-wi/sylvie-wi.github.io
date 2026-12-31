import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import GamesPage from './pages/GamesPage';
import ElectronicsPage from './pages/ElectronicsPage';
import SideQuestsPage from './pages/SideQuestsPage';
import ContactPage from './pages/ContactPage';

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games.html" element={<Navigate to="/games" replace />} />
        <Route path="/electronics" element={<ElectronicsPage />} />
        <Route path="/electronics.html" element={<Navigate to="/electronics" replace />} />
        <Route path="/sidequests" element={<SideQuestsPage />} />
        <Route path="/sidequests.html" element={<Navigate to="/sidequests" replace />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}
