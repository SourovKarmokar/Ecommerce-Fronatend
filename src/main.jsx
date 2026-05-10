import { createRoot } from 'react-dom/client'
import './index.css'


import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Dashboard from './components/Dashboard/Dashboard';
import CreateProducts from './components/Product/CreateProducts';
import AllProduct from './components/Product/AllProduct';
import CreateCategory from './components/Category/CreateCategory';
import AllCategories from './components/Category/AllCategories';
import { ToastContainer } from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
import UpdateCategory from './components/Category/UpdateCategory';


const router = createBrowserRouter([
  {
    path: "/",
    Component: Dashboard,
    children: [    
      { path: '/create-product', Component: CreateProducts },    
      { path: '/all-product', Component: AllProduct },    
      { path: '/create-category', Component: CreateCategory },    
      { path: '/all-categories', Component: AllCategories },    
      { path: '/update-category/:id', Component: UpdateCategory },    
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <>
      <ToastContainer />
      <RouterProvider router={router} />
   </>
)
