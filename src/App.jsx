import { CounterDisplay } from "./components/CounterDisplay";
import { CounterInput } from "./components/CounterInput";
import { Interrupteur } from "./components/Interrupteur";
import SystemOptions from "./components/SystemOptions";
import ExpenseTracker from "./components/ExpenseTracker";

 function App() {
   return (
     <>
     <center>
      <h1>Compteur avec Redux</h1>
      <CounterDisplay />
      <CounterInput />
      <br />
      <Interrupteur />
      <br />
      <SystemOptions />
      <br />
      <ExpenseTracker />
      </center>
     </>
  );
 }

 export default App;









// import { CounterDisplay } from "./components/CounterDisplay";
// import { CounterInput } from "./components/CounterInput";
// import { Interrupteur } from "./components/Interrupteur";
// import SystemOptions from "./components/SystemOptions";

// function App() {
//   return (
//     <div style={{ textAlign: "center" }}>
//       <h1>Compteur avec Redux</h1>
//       <CounterDisplay />
//       <CounterInput />
//       <br />
//       <Interrupteur />
//       <br />
//       <SystemOptions />

//     </div>
//   );
// }

// export default App;