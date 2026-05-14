import { LOGO_URL } from "../utils/constants";
import { useState , useContext } from "react";   
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import Grocery from "./Grocery";
import UserContext from "../utils/UserContext";
const Header = () => {
    const [btnNameReact, setBtnNameReact] = useState("Login");
    const data = useContext(UserContext);
    const onlineStatus = useOnlineStatus();
    return (
        <div className="flex justify-between" >
            <div className="header-logo">
                <img src={LOGO_URL} alt="logo"/>     
                 </div>
            <div className="flex items-center">
              
                <ul className="flex  p-4 m-4">
                      <li className="px-4">Online : {onlineStatus ? "Yes" : "No"}</li>
                    <li className="px-4"><Link to="/">Home</Link></li>
                    <li className="px-4"><Link to="/about">About US</Link></li>
                    <li className="px-4"><Link to="/contact">Contact uS</Link></li>
                    <li className="px-4"><Link to="/grocery">Grocery</Link></li>
                    <li className="px-4">Cart</li>
                    <button id="login-btn" onClick={() => { 
                        if(btnNameReact === "Login"){
                            setBtnNameReact("Logout");
                        } else {
                            setBtnNameReact("Login");
                        }
                    }}>
                        {btnNameReact}
                    </button>
                    <li className="mx-4">{data.loggedInUser}</li>
                </ul>
            </div>
        </div>
    );
}  

export default Header;