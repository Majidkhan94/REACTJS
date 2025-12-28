import { createContext, useState } from "react";

export const LoginContext = createContext();

export default function LoginFormProvider({ children }) {
  const [logindata, setlogindata] = useState(null);

  return (
    <LoginContext.Provider value={{ logindata, setlogindata }}>
      {children}
    </LoginContext.Provider>
  );
}
