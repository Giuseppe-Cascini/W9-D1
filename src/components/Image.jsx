import { Component } from 'react'
class Image extends Component {
    render() {
        return (
            <div>
                <img className='image' src={this.props.src} alt={this.props.alt} />
                <button>Sono un button collegato alle immagini</button>
            </div>
        )
    }
}
export default Image