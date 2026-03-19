import { Dashboard } from "./pages/Dashboard";
import { Signup } from "./pages/Signup";
import { Signin } from "./pages/Signin";

export default function App(){
  return <div>
    <Signup></Signup>
    <Signin></Signin>
    <Dashboard></Dashboard>
  </div>
}