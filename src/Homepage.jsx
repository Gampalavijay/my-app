// function Home({name="user", age="0"})  {
//     return (
//         <div>
//          <h1> </h1>
//         </div>
//     )
// }

// export default Home   


import { useState } from 'react'

export default function Homepage() {
   // const [count, setCount] = useState(0)
      const [input, setInput] = useState(' ')
   // const incCount = () => {
       //setCount((prev) => prev+1)
        //setCount((prev) => prev+1)
    //}

    return (
        <>
        {/* <h1>{count}</h1>
        <button onClick={incCount}>+</button> */}

       <input type="text" onChange={(e) => setInput(e.target.value)}/>
        <h1>{input}</h1>

        </>
    )
}