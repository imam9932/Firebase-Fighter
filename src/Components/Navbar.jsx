import { Link, NavLink } from "react-router";
import logo from '../assets/firebase-logo.png'
import { useContext } from "react";
import { AuthContext } from "../Provider/AuthContext";


// import MyContainer from "./MyContainer";
// import MyLink from "./MyLink";
// import MyLink from "./MyLink";

const Navbar = () => {
  const result=useContext(AuthContext)
  console.log(result);
  return (
    <div className="bg-slate-100f py-2 border-b border-b-slate-300 ">
      {/* <MyContainer className="flex items-center justify-between"> */}
       <div className="container mx-auto flex justify-between">
        <figure>
          <img src={logo} className="w-[55px]" />
        </figure>
        <ul className="flex items-center gap-4">
          <li>
            <NavLink to={"/"} className={({isActive})=> (isActive ? "text-purple-500 underline" : "")}>Home</NavLink>
          </li>
          <li>
            <NavLink to={"/about"} className={({isActive})=> (isActive ? "text-purple-500 underline" : "")}>About</NavLink>
          </li>
          <li>
            <NavLink to={"/profile"} className={({isActive})=> (isActive ? "text-purple-500 underline" : "") }>Profile</NavLink>
          </li>
        </ul>

        <button className="bg-purple-500 text-white px-4 py-2 rounded-md font-semibold cursor-pointer">
          <Link to={"/signup"}>Sign Up</Link>
        </button>
      </div>
    </div>
  );
};

export default Navbar;