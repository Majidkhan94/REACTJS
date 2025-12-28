import { useState, useContext } from "react";
import Input from "../ComponentElements/Input";
import Button from "../ComponentElements/Button";
import { LoginContext } from "../Context/LoginForm";

export default function LoginForm() {
  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");


  let { logindata, setlogindata } = useContext(LoginContext);

  let handler = (e) => {
    e.preventDefault();
    setlogindata({ username, password });
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-full max-w-sm bg-white p-6 rounded-xl shadow-lg">
          <h1 className="text-2xl font-bold text-center mb-6">
            Login Form
          </h1>

          <Input type="text" placeholder="Name" value={username}
            onChange={(e) => setusername(e.target.value)} />

          <Input type="password" placeholder="Password"  value={password}
            onChange={(e) => setpassword(e.target.value)} />

          <Button text="Submit" onClick={handler} />
        </div>
      
      
      
      <div className="mx-10 mt-5 text-sm">
  {!logindata ? (
    <p className="text-center text-gray-400">
      No user logged in
    </p>
  ) : (
    <div className="border rounded-md p-3 bg-gray-50">
      <p className="mb-1">
        <span className="font-semibold">Username:</span>{" "}
        {logindata.username}
      </p>
      <p>
        <span className="font-semibold">Password:</span>{" "}
        {logindata.password}
      </p>
    </div>
  )}
</div>

</div>
    </>
  );
}
