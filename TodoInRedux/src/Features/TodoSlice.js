import { createSlice,nanoid } from "@reduxjs/toolkit";


export let initialState = {
    TodoList:[]
}

let AddTodoReducer = (State,Action)=>{
    let todo ={
        id:nanoid(),
        text: Action.payload
    }
    State.TodoList.push(todo)
}
    
let UpdateTodoReducer = (State,Action)=>{
        let {id, UpdateText} = Action.payload
        let todo = State.TodoList.find(todo => todo.id == id)
        if(todo)
        {
            todo.text = UpdateText
        }
}


let DeleteTodoReducer = (State,Action)=>{
    State.TodoList = State.TodoList.filter((todo)=>{return todo.id !== Action.payload})
}


export let TodoSlice = createSlice({
    name: "Todo",
    initialState,
    reducers:{
        AddTodo:AddTodoReducer,
        UpdateTodo:UpdateTodoReducer,
        DeleteTodo:DeleteTodoReducer
    }
})


export let {TodoList,AddTodo,UpdateTodo,DeleteTodo} = TodoSlice.actions

export default TodoSlice.reducer