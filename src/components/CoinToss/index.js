import {Component} from 'react'

import './index.css'

const headImg = 'https://assets.ccbp.in/frontend/react-js/heads-img.png'
const tailImg = 'https://assets.ccbp.in/frontend/react-js/tails-img.png'

class CoinToss extends Component {
  state = {
    totalImageRes: headImg,
    headCount: 0,
    tailCount: 0,
  }

  onTossCoin = () => {
    const {headCount, tailCount} = this.state
    let imageRes = ''
    const toss = Math.floor(Math.random() * 2)
    let latestHeadCount = headCount
    let latestTailCount = tailCount
    if (toss === 0) {
      latestHeadCount += 1
      imageRes = headImg
    } else {
      latestTailCount += 1
      imageRes = tailImg
    }

    this.setState({
      headCount: latestHeadCount,
      tailCount: latestTailCount,
      totalImageRes: imageRes,
    })
  }

  render() {
    const {headCount, tailCount, totalImageRes} = this.state
    const total = headCount + tailCount

    return (
      <div className="bg-container">
        <div className="card">
          <h1 className="heading">Coin Toss Game</h1>
          <p className="para">Heads (or) Tails</p>
          <img src={totalImageRes} className="image" alt="toss result" />
          <button className="button" type="button" onClick={this.onTossCoin}>
            Toss Coin
          </button>
          <div className="last">
            <p className="total">Total: {total} </p>
            <p className="head">Heads: {headCount} </p>
            <p className="tail">Tails: {tailCount} </p>
          </div>
        </div>
      </div>
    )
  }
}

export default CoinToss
