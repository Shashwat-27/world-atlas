
import {createBrowserRouter,RouterProvider} from "react-router-dom";

import "./App.css";

import Applayout from "./components/Layout/Applayout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Country from "./pages/Country";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";


const router = createBrowserRouter([

  {
    path:"/",
    element:<Applayout/>,
    errorElement:<ErrorPage/>,
    children:
    [
      {
    path:"",
    element:<Home/>
  },
  {
    path:"Country",
    element:<Country/>
  },
  {
    path:"Contact",
    element:<Contact/>
  },
  {
    path:"about",
    element:<About/>
  }
]
  },
  

])

const App =() =>{
  

  return (
    <RouterProvider router={router}>
      
    </RouterProvider>
  )
}

export default App
