import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { format } from 'date-fns'

function App() {
  const [count, setCount] = useState(0)

  return (
    <p className="clock">{format(new Date(), "PPpp" )}</p>
  )
}

export default App
