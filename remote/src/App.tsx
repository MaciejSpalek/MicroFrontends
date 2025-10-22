import {useCount} from "./Store";
import Button from './Button';

import './App.css'

function App() {
  const [count, setCount] = useCount()

  return (
      <>
      <h1>REMOTE</h1>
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
