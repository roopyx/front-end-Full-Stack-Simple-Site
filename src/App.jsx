import { 
  createBrowserRouter, 
  RouterProvider 
} from 'react-router-dom';
import './App.css'
import { 
  HomePage, 
  AboutPage, 
  ArticlesListPage, 
  ArticlePage,
  NotFoundPage
} from './pages/index.jsx';
import Layout from './components/Layout.jsx';

const routes = [{
  path: '/',
  element: <Layout />,
  errorElement: <NotFoundPage />,
  children: [{
    path: '/',
    element: <HomePage />
  },  
  {
    path: '/about',
    element: <AboutPage />
  },
  {
    path: '/articles',
    element: <ArticlesListPage />
  },
  {
    path: '/articles/:name',
    element: <ArticlePage />
  }]
}]

const router = createBrowserRouter(routes);

const App = () => {

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

 export default App
