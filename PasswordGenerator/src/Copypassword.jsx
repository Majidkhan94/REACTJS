import { useCallback, useEffect, useRef, useState } from "react"

export default function Copypassword(){
    
    let [password,setpassword] = useState("")
    let [length,setlength] = useState(15)
    let [uppercase,setuppercase] = useState(false)
    let [lowercase,setlowercase] = useState(false)
    let [number,setnumber] = useState(false)
    let [specialcharacter,setspecialcharacter] = useState(false)
   

    let passwordgenerator = useCallback(()=>{

        let string = ""
        if(uppercase) string += "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
        if(lowercase) string += "abcdefghijklmnopqrstuvwxyz"
        if(number) string += "0123456789"
        if(specialcharacter) string += "!@#$%^&*()_+-={}[]|\\:;'<>,.?/~`"
       
        if(!uppercase && !lowercase && !number && !specialcharacter) 
        {
            string = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+-={}[]|\\:;'<>,.?/~`"
        }
       
       
        let pass = ""
       
        for(let i=0; i<length; i++) 
       {
            let char = Math.floor(Math.random() * string.length)
            pass += string[char]
       }
        setpassword(pass)
    },[length,uppercase,lowercase,number,specialcharacter,setpassword])

    useEffect(()=>{
    passwordgenerator()
    },[length,uppercase,lowercase,number,specialcharacter,passwordgenerator])

    let passref = useRef(null)



    let passwordcopy = useCallback(()=>{
    passref.current?.select()
    window.navigator.clipboard.writeText(password)
    },[password])
    return(<>
    
   <div className="max-w-lg mx-auto mt-20 p-15 bg-gray-100 rounded shadow-lg flex flex-col gap-4">

      {/* Password Input */}
      <input
        type="text"
        value={password}
        ref={passref}
        placeholder="Your Password"
        className="p-2 rounded border border-gray-300 w-full text-center"
      />

      {/* Range Slider */}
      <div className="flex items-center gap-4">
        <label>Length: {length}</label>
        <input
          type="range"
          value={length}
          onChange={(e)=> setlength(e.target.value)}
          min={1}
          max={15}
          className="flex-1"
        />
      </div>

      {/* Checkboxes */}
      <div className="flex gap-4">
        <label className="flex items-center gap-1">
          <input type="checkbox"
          checked={uppercase}
          onChange={()=>setuppercase(!uppercase)}
          />
          Uppercase
        </label>

        <label className="flex items-center gap-1">
          <input type="checkbox" 
          checked={lowercase}
          onChange={()=>setlowercase(!lowercase)}
          />
          
          Lowercase
        </label>

          <label className="flex items-center gap-1">
          <input type="checkbox"
          checked={number}
          onChange={()=>setnumber(!number)} 
          />
          Number
        </label>

                <label className="flex items-center gap-1">
          <input type="checkbox"
          checked={specialcharacter}
          onChange={()=>setspecialcharacter(!specialcharacter)} 
           />
          SpecialCharacter
        </label>
      </div>

      {/* Generate Button */}
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"

        onClick={passwordcopy}
      >
        Copy Password
      </button>
    </div>
    
    </>)}