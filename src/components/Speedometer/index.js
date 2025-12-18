// Write your code here

import { Component } from "react"
import "./index.css"

class Speedometer extends Component {
  state = { count: 0 }

  onIncrement = () => {
    this.setState(prevState => {
      if (prevState.count < 200) {
        return { count: prevState.count + 10 }
      }
      return null
    })
  }

  onDecrement = () => {
    this.setState(prevState => {
      if (prevState.count > 0) {
        return { count: prevState.count - 10 }
      }
      return null
    })
  }

  render() {
    const { count } = this.state
    return (
      <div className="container">
        <h1 className="heading">SPEEDOMETER</h1>
        <img
          src="https://assets.ccbp.in/frontend/react-js/speedometer-img.png"
          alt="speedometer"
        />
        <h2>Speed is {count}mph</h2>
        <p>Min Limit is 0mph, Max Limit is 200mph</p>
        <div>
          <button type="button" onClick={this.onIncrement}>Accelerate</button>
          <button type="button" onClick={this.onDecrement}>Apply Brake</button>
        </div>
      </div>
    )
  }


export default Speedometer