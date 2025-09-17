import { useState } from "react";

 export default function Batsman() {
    const    [runs, setRuns] = useState(0);
const handleSingle = () => {
    const updatedRun = runs + 1;
    setRuns(updatedRun); 
}
const handleFore = () => {
    const updatedRun = runs + 4;
    setRuns(updatedRun); 
}
const handleSix = () => {
    const updatedRun = runs + 6;
    setRuns(updatedRun);  
}

return(
    <div>
        <h3>Bandladeshi Players run </h3>
        {
            runs >=50 && <p>Congratulation !  Half Century</p>
        }
        <h1>Score :{runs} </h1>
        <button  onClick={handleSingle}>Singles</button>
        <button onClick={handleFore}>Four</button>
        <button onClick={handleSix}>Six</button>
        
    </div>
)

 }