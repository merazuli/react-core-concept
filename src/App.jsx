import { useState } from 'react'
import './App.css'
import Counter from './counter'
import Batsman from './batsman'

function App() {
  const [count, setCount] = useState(0)

  function handleClick() {
    alert("I am clicked")
  }
  const handleAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum)
  }
  return (
    <>
      <h3>Vite + React</h3>

      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handleClick}>Click Me</button>
      <button onClick={() => handleAdd5(7)}>Click 5 Add</button>
      <button onClick={() => alert("click 4")}>Click Me4</button>
      <button onClick={function handleClick2() {
        alert("click2")
      }}>Click Me</button>
      {/* <button onClick="handleClick()">Click Me</button> */}
    </>
  )
}

export default App
