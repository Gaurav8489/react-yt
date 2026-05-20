import React, { Component } from "react";

class App extends Component {

  test = () => {
    alert("Good Morning");
  }

  render() {
    return (
      <>
        <input
          type="button"
          value="Clickme"
          name="s"
          style={{ width: "50%", height: "50px" }}
          onClick={this.test}
        />
      </>
    );
  }
}

export default App;