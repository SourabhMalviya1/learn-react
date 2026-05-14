
import User from "./User.js";
import UserClass from "./UserClass.js";
import UserContext from "../utils/UserContext.js";
const About = () => {
    return (
        <div>
            <div>
                Logged in User Context : 
                <UserContext.Consumer>
                    {(user) => <span>{user.loggedInUser}</span>}
                </UserContext.Consumer>
            </div>
            <h1>About US Page</h1>
                  <UserClass name={"Sourabh"}/>
        </div>
    );
}

export default About;