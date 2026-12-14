
import AppRouter from './routes/AppRouter';
import { EventProvider } from './context/EventContext';
import { ParticipantProvider } from './context/ParticipantContext';
import { EnrollmentProvider } from './context/EnrollmentContext';

function App() {
  return (
    <EventProvider>
      <ParticipantProvider>
        <EnrollmentProvider>
          <AppRouter />
        </EnrollmentProvider>
      </ParticipantProvider>
    </EventProvider>
  );
}

export default App;