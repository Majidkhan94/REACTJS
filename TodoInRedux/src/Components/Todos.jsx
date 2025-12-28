import { useState } from "react"
import { Button } from "../Elements/Button"
import { Input } from "../Elements/Input"
import {useDispatch, useSelector} from "react-redux"
import { AddTodo, DeleteTodo, UpdateTodo } from "../Features/TodoSlice"

export let Todos = ()=>{

  let dispatch = useDispatch()
  let Selector = useSelector(item => item.TodoList)

 

  let [Add,SetAdd] = useState("")
  let [UpdateId,SetUpdateId] = useState(null)
  let [UpdateText,SetUpdateText] = useState("")
  let [DeleteId,SetDeleteId] = useState(null)


  let AddButton = (e)=>{
    e.preventDefault();
    if(Add.trim() !== "")
    {
      dispatch(AddTodo(Add))
      SetAdd("")
    }
  }

let UpdateButton = (e)=>{
  e.preventDefault();
  if(UpdateText.trim() !== "")
    {
      dispatch(UpdateTodo({id:UpdateId,UpdateText}))
      SetUpdateId(null)
      SetUpdateText("")
    }
}

let DeleteButton = (id)=>{
  dispatch(DeleteTodo(id))
}


    return(<>
    
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="bg-white p-12 rounded-lg shadow-md flex flex-col gap-6 w-full max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-gray-800">TodoApp(Redux)</h2>
          <div className="flex gap-2 justify-center">
            <Input type="text" placeholder={"WriteSomething"} value={Add} onChange={(e)=>SetAdd(e.target.value)}/>
            <Button text={"Add"} variation={"add"} onClick={AddButton} />
          </div>
          
          <div>
            {
                Selector.map((item)=>
                  {

                  if(UpdateId !== item.id && DeleteId !== item.id)
                  {
                    return( <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 border border-gray-200 rounded-md">
                            <span className="text-lg text-gray-700">{item.text}</span>
                            <div className="flex gap-2">
                              <Button text={"Update"} variation={"update"} onClick={()=>{SetUpdateId(item.id),SetUpdateText(item.text)}}/>
                              <Button text={"Delete"} variation={"delete"} onClick={()=>{SetDeleteId(item.id)}}/>
                            </div>
                          </div>)
                  }

                  else if (UpdateId === item.id)
                      {
                        return(
                          <div key={item.id} className="flex items-center justify-between p-4 bg-white border-l-4 border-yellow-400 shadow-sm rounded-r-md my-2">
                              <span className="text-lg font-medium text-gray-800">{item.text}</span>
                    
                    <div className="flex items-center gap-2">
                      <div className="flex-1">
                        <Input type="text" value={UpdateText} onChange={(e) => SetUpdateText(e.target.value)} />
                      </div>
                      <Button text={"Save"} variation={"add"} onClick={UpdateButton} />
                    </div>
                  </div>  
                  )}
                

                  else if (DeleteId === item.id)
                  {
                    return(
                      
                     <div key={item.id} className="flex flex-col p-4 bg-red-50 border border-red-200 rounded-md gap-3" >
                      <span className="text-lg font-semibold text-gray-800 text-center italic">
                      "{item.text}"
                    </span>
                    
                    <div className="flex flex-col items-center gap-2">
                      <p className="text-sm text-red-600 font-medium">Are you sure you want to delete?</p>
                      <div className="flex gap-4">
                        <Button text={"Yes"} variation={"add"} onClick={() => { DeleteButton(item.id) }} />
                        <Button text={"No"} variation={"delete"} onClick={() => { SetDeleteId("") }} />
                      </div>
                    </div>
                  </div>
                  )}
                  
                
                
                
                
                
                
                
                
                })
                    
            }
            
             
          </div>




















          </div>
          </div>

</>)}