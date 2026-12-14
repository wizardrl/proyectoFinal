
import { useContext } from 'react';
import EnrollmentContext from './enrollmentContext';

export function useEnrollments() {
  const context = useContext(EnrollmentContext);

  if (context === null) {
    throw new Error(
      'useEnrollments debe utilizarse dentro de EnrollmentProvider'
    );
  }

  return context;
}
