import React from "react"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
import AppLayout from "./Components/Layout/AppLayout"
import Home from "./Pages/Home"
import AllPastes from "./Pages/AllPastes"
import ViewPaste from "./Pages/ViewPaste"

function App() {

  const router = createBrowserRouter(
    [
      {
        path: "/",
        element: <AppLayout />,
        children: [
          {
            path: "/",
            element: <Home />
          },

          {
            path: "/:id",
            element: <Home />
          },

          {
            path: "/allpastes",
            element: <AllPastes />
          },

          {
            path: "/viewpaste/:id",
            element: <ViewPaste />
          },
        ]
      },
    ]
  )

  return <RouterProvider router={router}></RouterProvider>
}

export default App
