import { Dashboard } from "./pages/Dashboard";
import { Signup } from "./pages/Signup";
import { Signin } from "./pages/Signin";
import { BrowserRouter,Routes,Route } from "react-router-dom";

export default function App(){
  return <BrowserRouter>
  <Routes>
    <Route path="/signup" element={<Signup></Signup>}></Route>
    <Route path="/signin" element={<Signin></Signin>}></Route>
    <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
  </Routes>
  </BrowserRouter>
}