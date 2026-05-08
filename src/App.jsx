import { useState, useEffect } from 'react'
import './App.css'

function App() {

  const [data,setdata]=useState("");

//   const [task, settask] = useState(() => {

//   const savedTask = localStorage.getItem("task");

//   return savedTask ? JSON.parse(savedTask) : [];

// });
const [task, settask] = useState([]);

 const handleSubmit=()=>{
   if(data===""){
    alert("Please enter task");
  }

  const isDuplicate=task.some(
    item=>item.toLowerCase()===data.toLowerCase()
  )

  if(isDuplicate){
    alert("Task already exists");
    setdata("");
    return;
  }

  settask([...task,data])
  setdata("");
 }

  useEffect(() => {
    localStorage.setItem("task", JSON.stringify(task));
  }, [task]);

  const clear=()=>{
    localStorage.removeItem("task");
  }

  return (
    <>
    <div className=' border'>
        <div className='border w-full lg:w-1/2'>
              <input 
              type="text" 
              placeholder='Enter Task' 
              value={data}
              name="data"
              onChange={(e)=>setdata(e.target.value)}
              />

              <button className="bg-blue-500 text-white" onClick={handleSubmit}>ADD TASK</button>

              <button className="bg-blue-500 text-white" onClick={clear}>Clear TASK</button>


        </div>
    </div>

    <div className='border border-gray-200 my-2'>
      {
        task.map((item,index)=>(
          <div key={index} className='border w-full lg:w-1/2 my-2'>
            <p>{item}</p>
          </div>
        ))
      }
    </div>

    

    
     
    </>
  )
}

export default App
