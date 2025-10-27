import {useState} from 'react'
import "./counter.css"
const Counter = () => {
    const [count, setCount] = useState(0)

    function decreaseCount(){
        if (count > 0){
            setCount(count => count-1)
        }
    }
    function increaseCount(){
        
            setCount(count => count+1)
        
    }
    function resetCount(){
       
            setCount(0)
        
    }
  return (
    <div className='container'>
      <h2>Counter App</h2>
      <p><span>Currrent count:</span> {count}</p>
      <div>
        <button className='decrease' onClick={decreaseCount}>Decrease</button>
        <button className='reset' onClick={resetCount}>Reset</button>
        <button className='increase' onClick={increaseCount}>Increase</button>
      </div>
    </div>
  )
}

export default Counter
