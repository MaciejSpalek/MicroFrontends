import Button from 'remoteApp/Button';
import {useCount} from 'remoteApp/useCount';

import './App.css'

function App() {
  const [count, setCount] = useCount(0)

  return (
    <>
        <h1>HOST</h1>
        <Button />
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>
    </>
  )
}

export default App
