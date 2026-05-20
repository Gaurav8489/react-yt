import React,{Component} from "react";
class Count extends Component
{
    state={
        count:0

    };
    increase=()=>
    {
        this.setState({
            count:this.state.count+1
        });
    };
    render()
    {
        return(<>
        
        <h1>{this.state.count}</h1>
        <button onClick={this.increase}>Click</button>
        </>
        );
    }
}