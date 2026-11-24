import { lazy } from 'react';
import { createBrowserRouter } from 'react-router';

import Loadable from 'components/Loadable';
import SimpleLayout from 'layout/Simple';
import AdminRoutes from './AdminRoutes';

const PagesLanding = Loadable(lazy(() => import('pages/landing')));
const MaintenanceError404 = Loadable(lazy(() => import('pages/maintenance/404')));

const router = createBrowserRouter(
  [
    {
      path: '/',
      element: <SimpleLayout />,
      children: [
        {
          index: true,
          element: <PagesLanding />
        },
        {
          path: '*',
          element: <MaintenanceError404 />
        }
      ]
    },
    AdminRoutes
  ],
  { basename: import.meta.env.VITE_APP_BASE_NAME }
);

export default router;
