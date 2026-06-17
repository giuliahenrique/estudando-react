import { useState } from 'react'
import './App.css'

function App() {
  const [like, setLike] = useState(0)

  function DaroLike(){
    setLike (prevLike => prevLike+1)
    console.log(like)
  }

  return (
    <div>
    <p>Quantidade de Likes: {like} </p>

     <button onClick={DaroLike}>Like</button>
    </div>
  )
}

export default App
