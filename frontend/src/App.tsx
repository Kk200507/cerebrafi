import { useEffect } from 'react'

import './App.css'

function App() {

  useEffect(() => {
    fetch('http://localhost:8000/')
      .then(res => res.json())
      .then(data => console.log(data))
      .catch(err => console.error(err))
  }, []);

  return (
    <>
      
    </>
  )
}

export default App
