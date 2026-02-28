import React, { useRef, useState } from "react";
import './to-do.css'

import Book from './assets/pinpng.com-notebook-png-497375.png' 
import Delete from './assets/icons8-delete-50.png';
import Tick from './assets/icons8-plus-50.png'
import _default from "eslint-plugin-react-refresh";
import open from "./assets/icons8-open-book-64.png"
import pen from "./assets/vecteezy_modern-pen-designs_46853969.png"
import note from "./assets/vecteezy_sticky-note-paper-transparent_22299318.png"
import cil from "./assets/vecteezy_set-of-pencil-with-eraser-and-sharpner-on-transparent_54044056.png"
function To() {
   const [tasks, setTasks] = useState(["go to doctor", "walk the dog"  ]);
   const [newTasks, newSetTasks] = useState("");
   function handleInputChange(event){
      newSetTasks(event.target.value)
   }
   function addTask(){
if (newTasks.trim() !==""){setTasks(t => [...t, newTasks])
newSetTasks("")}

   }
   function deleteTask(index){
const upDateTasks = tasks.filter((_, i) => i !== index);
setTasks(upDateTasks)

   }
return (
   <>

<img src={open} className="logo"/>
<header>To Do List</header>



<div className="to-do-section">

<img src={note} className="img-pinned-note" />

<img src={cil} className="img-pencils" />



<img className="book" src={Book} /><input className="an" onChange={handleInputChange} value={newTasks}/>
<img className="add" onClick={addTask} src={Tick} /><img src={pen} className="pen"/>
{tasks.map((tasks, index) =>
<ul key={index}  className="ka">


<img className="Del" src={Delete} onClick={() => deleteTask(index)} />
<span className="text">{tasks}<hr /></span>


</ul>)}
</div></> )}


export default To;