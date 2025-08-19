import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css'
import HomePage from './pages/HomePage'

const routes = [
  {
    path: '/',
    element: <HomePage />
  }
];

const router = createBrowserRouter(routes);

const App = () => {

  return (
    <RouterProvider router={router} />
  )
}

 export default App
