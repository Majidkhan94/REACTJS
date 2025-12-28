import {Todos} from "./Components/Todos"
import {TodoContextProvider} from "./ContextProvider/TodoContextProvider"

export let App = () =>{
  return(<TodoContextProvider>
  
    <Todos />
  
  </TodoContextProvider>)
}