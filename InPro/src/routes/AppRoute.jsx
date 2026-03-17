import React from 'react'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import NavBar from '../LayOut/NavBar'
import Home from '../pages/Home';
import Cart from '../pages/Cart';
import Main from '../pages/Main';
import Login from '../pages/Login';
import Register from '../pages/Register';
const AppRoute = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <NavBar />,
      children: [
        {
          index: true,
          element: <Main />,
        },
        {
          path: "home",
          element: <Home />,
        },
        {
          path: "cart",
          element: <Cart />,
        }
      ]
    },
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/register",
      element: <Register />,
    }
  ])
  return <RouterProvider router={router} />
}

export default AppRoute;