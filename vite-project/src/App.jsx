import { useState } from 'react'
import './App.css'

function App() {
  const [firstnum, setFirstnum] = useState('')
  const [secondnum, setSecondnum] = useState('')
  const [operator, setOperator] = useState('+')
  const [result, setResult] = useState('')

  return (
    <nav className='p-10 hidden lg:block'>
      <input
        type="number"
        className='border-2 border-gray-300 rounded-md p-2 w-32'
        placeholder='Enter first number'
        onChange={(e) => setFirstnum(e.target.value)}
      />

      <select
        className='border-2 border-gray-300 rounded-md p-2 w-32 mx-4'
        onChange={(e) => setOperator(e.target.value)}
      >
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
      </select>

      <input
        type="number"
        className='border-2 border-gray-300 rounded-md p-2 w-32'
        placeholder='Enter second number'
        onChange={(e) => setSecondnum(e.target.value)}
      />

      <button
        className='ml-4 border px-4 py-2 rounded'
        onClick={() => {
          let res;
          switch(operator){
            case"+":
            res = firstnum + secondnum;
                break;
            case"-":
            res = firstnum - secondnum;
                break;
            case"*":
            res = firstnum * secondnum;
                break;
            case"/":
            res = firstnum / secondnum;
          }
          setResult(res);
        }}
      >
        Results
      </button>

      <span className='ml-4'>Result: {result}</span>
    </nav>
  )
}

export default App
