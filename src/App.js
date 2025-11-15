import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard/Dashboard";
import MyVideos from "./components/Dashboard/MyVideos";
import Home from "./components/Dashboard/Home";
import Upload from "./components/Dashboard/Upload";

function App() {
  const myRoutes = createBrowserRouter([
    { path: "/", element: <Signup /> },
    { path: "/signup", element: <Signup /> },
    { path: "/login", element: <Login /> },
    {
      path: "/dashboard",
      element: <Dashboard />,
      children: [
        { path: "home", Component: Home },
        { path: "upload", Component: Upload },
        { path: "my-videos", Component: MyVideos },
      ],
    },
  ]);

  return <RouterProvider router={myRoutes} />;
}

export default App;
