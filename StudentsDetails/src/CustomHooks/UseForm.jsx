import { useState, useCallback } from "react";

export default function useForm() {

  let details = {
    Name: "",
    Age: "",
    Email: "",
    Phone: "",
    Address: ""
  };

  let [value, setvalue] = useState(details);

  let Formhandle = useCallback((e) => {
    let { name, value  } = e.target;
    setvalue((prev) => ({
      ...prev, [name]: value 
    }));
  }, []);

  let Formreset = useCallback(() => {
    setvalue(details);
  }, []);

  return { value, Formhandle, Formreset };
}
