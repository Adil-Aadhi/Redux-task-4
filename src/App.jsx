import { useDispatch,useSelector } from "react-redux"



function App() {

  const count=useSelector(state=>state)
  const dispatch=useDispatch()

  return (
   <div>
      <div style={{textAlign:"center",color:"white",backgroundColor:"black",height:"100vh",padding:"10px"}}>
        <h2>Counter</h2>
        <div style={{display:"flex",justifyContent:"center",gap:"20px"}}>
          <button onClick={()=>dispatch({type:"INCREMENT"})}>Increament</button>
          <span>Count:{count}</span>
          <button onClick={()=>dispatch({type:"DECREMENT"})}>Decremnet</button>
        </div>
        <button onClick={()=>dispatch({type:"RESET"})} style={{marginTop:"5px"}}>Reset</button>
      </div>
   </div>
  )
}

export default App
