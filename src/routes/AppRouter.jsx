
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

import Home from '../pages/Home';
import Events from '../pages/Events';
import EventDetail from '../pages/EventDetail';
import Participants from '../pages/Participants';
import ParticipantManagement from '../pages/ParticipantManagement';
import AdminDashboard from '../pages/AdminDashboard';
import MyEnrollments from '../pages/MyEnrollments';

function AppRouter() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/eventos" element={<Events />} />

        <Route
          path="/eventos/:id"
          element={<EventDetail />}
        />

        <Route
          path="/participantes"
          element={<Participants />}
        />

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="*"
          element={
            <h2 className="container py-5">
              Página no encontrada
            </h2>
          }
        />
        <Route
            path="/admin/participantes"
            element={<ParticipantManagement />}
        />
        <Route path="/mis-inscripciones" element={<MyEnrollments />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default AppRouter;
