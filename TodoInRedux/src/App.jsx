import { Todos } from "./Components/Todos"
import { Provider } from "react-redux"
import { Store } from "./Store/Store"

export let App = ()=>{
    return(<Provider store={Store}>
    
    <Todos/>

    </Provider>)
}