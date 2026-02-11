import { createBrowserRouter } from 'react-router';
import { Home } from './pages/Home';
import { Properties } from './pages/Properties';
import { PropertyDetail } from './pages/PropertyDetail';
import { Agents } from './pages/Agents';
import { About } from './pages/About';
import { Saved } from './pages/Saved';
import { Sell } from './pages/Sell';
import { NotFound } from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Home,
  },
  {
    path: '/properties',
    Component: Properties,
  },
  {
    path: '/property/:id',
    Component: PropertyDetail,
  },
  {
    path: '/agents',
    Component: Agents,
  },
  {
    path: '/about',
    Component: About,
  },
  {
    path: '/sell',
    Component: Sell,
  },
  {
    path: '/saved',
    Component: Saved,
  },
  {
    path: '*',
    Component: NotFound,
  },
]);