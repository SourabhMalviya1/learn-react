import React from "react";

class UserClass extends React.Component {

    constructor(props){
        super(props);
        this.state={
            userInfo: {
                name: "Dummy Name",
                location: "Dummy Location",
                avatar_url: "https://avatars.githubusercontent.com/u/9919?s=280&v=4"
            }
        }
    }
   async componentDidMount(){
        const data = await fetch("https://api.github.com/users/sourabhmalviya1");
        const json = await data.json();
        this.setState({
            userInfo: json
        });
        console.log(json);
    }

    render(){
     return  (
        <div className="user-cart">
            <h1>Name : {this.state.userInfo.name}</h1>
            <h2>Location : {this.state.userInfo.location}</h2>
            <img src={this.state.userInfo.avatar_url} alt="avatar" width="100px"/>
        </div>
    )
    }
}

export default UserClass;