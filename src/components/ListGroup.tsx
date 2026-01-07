import { Fragment, useState } from "react";
interface ListGroupProps{
    items: string[]
    heading:string;
    onSelect: (item: string)=>void;
}
function ListGroup(props: ListGroupProps) {

    const [selectedIndex, setSelectedIndex]=useState(-1);
    if (props.items.length===0)
        return <Fragment>
            <h1>List</h1><p>No Items Found</p>
        </Fragment>;
    return (<Fragment>
        <h1>{props.heading}</h1>
        <ul className="list-group">
            {props.items.map((item, index)=><li className= {selectedIndex=== index ?'list-group-item active' : 'list-group-item'} 
            onClick={()=>{setSelectedIndex(index);
                props.onSelect(item);
            }} 
            key={item}>{item}</li>)}
        </ul> 
    </Fragment>);
}
export default ListGroup