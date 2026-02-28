import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

import To from './to-do'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <To />
    </>
  )
}

export default App
