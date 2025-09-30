import React, { Component } from "react";

class Coin extends React.Component{
    render() {
        return (
            <div className="Coin">
                <img src={this.props.info.imgSrc} style={{width:'200px', height:'200px'}} />
            </div>
        );
    }
}
export default Coin;