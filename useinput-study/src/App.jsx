import InputForm from "./components/InputForm";
import TimeDisplay from "./components/TimeDisplay";

const App = () => {
  return (
    <div className="bg-cyan-100 min-h-screen flex justify-center items-center">
      <TimeDisplay />
      <InputForm />
    </div>
  );
};
export default App;
