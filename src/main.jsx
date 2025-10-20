import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from './Layout/MainLayout.jsx';
import Homepage from './Components/Home.jsx';
import AboutUs from './Components/About.jsx';
import Profile from './Components/Profile.jsx';
import Signup from './Components/SignUp.jsx';
import SignIn from './Components/SignIn.jsx';
import { ToastContainer } from 'react-toastify';
import AuthProvider from './Provider/AuthProvider.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayout,
    children:[
      {
        index:true,
        path:'/',
        Component:Homepage,
      },
      {
        path:'/about',
        Component:AboutUs,
      },
      {
        path:'/profile',
        Component:Profile,
      },
      {
        path:'/signup',
        Component:Signup,
      },
      {
        path:'/signin',
        Component:SignIn,
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>

     <RouterProvider router={router}></RouterProvider>
     <ToastContainer></ToastContainer>
    </AuthProvider>
  </StrictMode>,
)
