import './App.css'
import Button from './components/Button'
import Image from './components/Image'

function App() {

  return (
    <>
    <div className='container'>
     <Button text="Sono un button"/>
     <Image src= "/img/reactLogo.png" alt= "Logo React"/>

     <Image src= "/img/webDev.png" alt= "Logo Web Dev"/>
     <Button text="Sono un nuovo button, sto altrove"/>
     
    </div>
    </>
  )
}

export default App
