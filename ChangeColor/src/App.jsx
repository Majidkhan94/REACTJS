import { useState } from "react"

export default function App(){
let [color,Setcolor] = useState("Gray")
return(<>


<div className="h-screen flex justify-center items-end pb-10" style={{backgroundColor: color}}>
  
  <div className="flex gap-4">
    <button onClick={()=> Setcolor("red")} className="bg-red-700 text-white rounded px-4 py-2">Red</button>
    <button onClick={()=> Setcolor("blue")} className="bg-blue-700 text-white rounded px-4 py-2">Blue</button>
    <button onClick={()=> Setcolor("green")} className="bg-green-700 text-white rounded px-4 py-2">Green</button>
    <button onClick={()=> Setcolor("yellow")} className="bg-yellow-600 text-white rounded px-4 py-2">Yellow</button>
    <button onClick={()=> Setcolor("purple")} className="bg-purple-700 text-white rounded px-4 py-2">Purple</button>
  </div>
</div>



</>)}