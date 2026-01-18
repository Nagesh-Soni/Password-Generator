import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Pass from './components/Pass.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Pass/>
    </>
  )
}

export default App
