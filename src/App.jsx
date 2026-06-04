import { useState } from 'react'
import StepperForm from "./components/StepperForm";
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
           <StepperForm/>    
    </>
  )
}

export default App
