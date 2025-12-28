import LoginFormProvider from "./Context/LoginForm";
import LoginForm from "./ComponentFeatures/LoginForm";

function App() {
  return (
    <LoginFormProvider>
      <LoginForm />
    </LoginFormProvider>
  );
}

export default App;
