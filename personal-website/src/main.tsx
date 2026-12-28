import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider} from "react-router";
import HomePage from './pages/HomePage.tsx';
import App from './App.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />
  },
  {
    path: '/home',
    element: <HomePage />
  }
  
]);

createRoot(document.getElementById('root')!).render(
  <RouterProvider router={router} />,
)
