import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import Home from './pages/Home';
import MedicineScanner from './pages/MedicineScanner';
import MoodTracker from './pages/MoodTracker';
import MyMedicines from './pages/MyMedicines';
import Emergency from './pages/Emergency';
import Profile from './pages/Profile';
import MedicalReports from './pages/MedicalReports';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
  },
  {
    path: '/scan',
    element: <MedicineScanner />,
  },
  {
    path: '/medicines',
    element: <MyMedicines />,
  },
  {
    path: '/mood',
    element: <MoodTracker />,
  },
  {
    path: '/emergency',
    element: <Emergency />,
  },
  {
    path: '/profile',
    element: <Profile />,
  },
  {
    path: '/reports',
    element: <MedicalReports />,
  },
]);
