import { useState } from 'react'
import './App.css'
import Counter from './counter'
import Batsman from './batsman'
import Users from './users'
import { Suspense } from 'react'
import Friends from './Friends'
import Posts from './posts'
import Players from './players'



// const fetchUsers = fetch('https://jsonplaceholder.typicode.com/users')
//   .then(res => res.json())

// const fetchFriends = async () => {
//   const res = await fetch('https://jsonplaceholder.typicode.com/users');
//   return res.json()
// }

const loadPostData = async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/posts');
  return res.json()
}

function App() {

  const postPromise = loadPostData();

  // const friendsPromise = fetchFriends();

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

      <Players></Players>

      {/* <Suspense fallback={<h1>Load Post Data Is Loading......</h1>}>
        <Posts postPromise={postPromise}></Posts>
      </Suspense> */}


      {/* <Suspense fallback={<h1>Load Data............</h1>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}


      {/* <Suspense fallback={<h3>Loading....</h3>}>
        <Users fetchUsers={fetchUsers}></Users>
      </Suspense> */}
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
