import React, { Component } from "react";

class Login extends Component {
  render() {
    return (
      <div>
        <input type="text" placeholder="Enter Name" />
        <br />
        <input type="password" placeholder="Enter Password" />
        <br />
        <button>Submit</button>
      </div>
    );
  }
}

export default Login;
