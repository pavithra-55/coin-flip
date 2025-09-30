import React, { Component } from "react";
import Coin from "./Coin";

class FlipCoin extends React.Component{

    static defaultProps = {
    coins: [
        {
            side: 'head',
            imgSrc:
'https://media.geeksforgeeks.org/wp-content/uploads/20200916123059/SHalfDollarObverse2016head-300x300.jpg'
            
        }, {
            side: 'tail',
            imgSrc:
'https://media.geeksforgeeks.org/wp-content/uploads/20200916123125/tails-200x200.jpg'
        }
    ]
    }

    constructor(props) {
        super(props);
        this.state = {
            currFace: null,
            totalFlips: 0,
            heads:0
        }
        this.handleClick = this.handleClick.bind(this);
    }

    choice(arr) {
        if (!arr || arr.length === 0) {
            return undefined; // or null, or a default value
        }
        const randomIdx = Math.floor(Math.random() * arr.length);
        return arr[randomIdx];
    }
    flipCoin() {
        const newFace = this.choice(this.props.coins);
        this.setState(curState => {
            const heads = curState.heads + (newFace.side === 'head' ? 1 : 0);
            return {
                currFace: newFace,
                totalFlips: curState.totalFlips + 1,
                heads:heads
            }
        })
    }

    handleClick() {
        this.flipCoin();
    }
    render() {
        const { currFace, totalFlips, heads } = this.state;

        return (
            <div>
                <h2>Let's flip a coin</h2>
                {currFace && <Coin info={currFace} />}
                <button onClick={this.handleClick}>Flip me!</button>
                <p>
                    out of {totalFlips} flips, there have been {heads} heads and {totalFlips-heads} tails.
                </p>
            </div>
        );
    }
}
export default FlipCoin;