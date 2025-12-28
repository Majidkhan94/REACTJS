import { createContext, useEffect, useState } from "react";

export let TodoContext = createContext({

    TodoList:[],
    AddTodo:()=>{},
    UpdateTodo:()=>{},
    DeleteTodo:()=>{},


})

export let TodoContextProvider = ({children})=>{
    
    let [TodoList,SetTodoList] = useState([])
    
    let AddTodo = (Add)=>{
        SetTodoList([...TodoList, Add])}
    
    let UpdateTodo = (id, Update) =>{
        let Data = [...TodoList]
        Data[id] = Update
        SetTodoList(Data)
    }
    
    let DeleteTodo = (id)=>{
       let Data = TodoList.filter((_,item)=>{return item !== id})
        SetTodoList(Data)
    }

    useEffect(()=>{
        localStorage.setItem(TodoList, JSON.stringify(TodoList))
    },[TodoList])
    
    useEffect(()=>{
        let Data = JSON.parse(localStorage.getItem(TodoList))
        SetTodoList(Data)
    },[])
    
    return(<TodoContext.Provider value={{TodoList,AddTodo,UpdateTodo,DeleteTodo}}>
    
    {children}
    
    </TodoContext.Provider>)}