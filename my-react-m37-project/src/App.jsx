import Counter from './counter';
import Batsman from './Batsman';
import './App.css'
     
function App() {
 // way 1
function handleClick() {
  alert(" i am clicked");
}
// way 2 : arrow function
const handleClick3 = () => {
  alert("i am also clicked 3 by array function")
}

const handleAdd5 = (num) =>{
  const newNm = num + 5;
  alert(newNm);
} 


  return ( 

    <>
    
      <h3>Vite + React</h3>
         <Batsman></Batsman>
        <Counter></Counter>

      <button onClick={handleClick} > Click Me 1 </button>
      <button onClick={function handleClicked2(){ alert("i am cliked 2")}} > Click Me 2 </button>
      <button onClick={handleClick3}>Clicked Me 3</button>
      <button onClick={() =>{alert("i am clicked too by button 4")}}>Clicked Me 4</button>
      <button onClick={ () =>handleAdd5(10)}>Add 5 </button>
     
    </>
  )
}

export default App
