import React from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Register from "./pages/Register/Register";
import Login from "./pages/Login/Login";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";

const LayoutWithNav = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

const LayoutWithoutNav = () => {
  return (
    <div>
      <Outlet />
    </div>
  );
};

const App = () => {
  const endpoints = createBrowserRouter([
    {
      element: <LayoutWithNav />,
      children: [
        {
          path: "/",
          element: <></>,
        },
      ],
    },
    {
      element: <LayoutWithoutNav />,
      children: [
        {
          path: "/register",
          element: <Register />,
        },
        {
          path: "/login",
          element: <Login />,
        },
      ],
    },
  ]);

  return (
    <main className="h-screen">
      <RouterProvider router={endpoints} />
    </main>
  );
};

export default App;
