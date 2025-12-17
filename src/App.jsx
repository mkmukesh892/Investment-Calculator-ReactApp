import Header from "./components/Header.jsx";
import UserInput from "./components/UserInput.jsx";
import {useState} from "react";
import Results from "./components/Results.jsx";

function App() {
    const [userInput, setUserInput] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 6,
        duration: 10
    });
    // generic function to handle all inputs control
    function handleChange(investmentIdentifier, newValue){
        setUserInput(prevState => ({ ...prevState, [investmentIdentifier]: +newValue }));
    }
    const isValidDuration = userInput.duration > 0;
    console.log('App Render...');
  return (
      <>
        <Header/>
        <UserInput userInputs ={userInput} onInputChange={handleChange}/>
          {!isValidDuration && <p className={'center'}>Please enter a duration greater than zero.</p>}
          {isValidDuration && <Results inputs={userInput} />}
      </>

  )
}

export default App
