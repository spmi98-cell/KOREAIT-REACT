import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <p>카운트: {count}</p>
      <div>
        <button onClick={() => setCount(count + 1)}>증가</button>
      </div>
    </>
  )
}

export default App
