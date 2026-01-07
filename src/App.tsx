import { use, useState } from "react";
import Alert from "./components/Alert";
import ListGroup from "./components/ListGroup"; 
function App() {
    let items=[
        'New York',
        'Beijing',
        'Tokyo',
        'Singapore',
        'London'
    ];
    const[alertVis, setalertVis]= useState(false);
    const handleSelectItem =(item:string)=>{
        console.log(item);
    }
    const onClick=()=>{
        setalertVis(true)
    }
    return <div><ListGroup items={items} heading ={"Cities"} onSelect={handleSelectItem}/>
    {alertVis&&<Alert onClose={()=>setalertVis(false)}>
    Hello <span>World</span>
    </Alert>}
    <button onClick={onClick} color="btn btn-info">My button</button>
    </div>
}

export default App;