import { useState } from "react"

const App = () => {
  const [heading,setHeading] = useState("")
  const [details,setDetails] = useState("")
  const [task,setTask] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    const copyTask =[...task]
    copyTask.push({heading,details})
    setTask(copyTask)
    setHeading("")
    setDetails("")
  }
  
  const deleteNote = (idx) => {
    const copyTask = [...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  
  
  
  return (
    <div className="flex  w-screen h-screen p-10 gap-2 bg-sky-700">
      <form
        className="flex flex-wrap flex-col gap-6 p-6 bg-red-500 w-1/2"
        onSubmit={handleSubmit}
      >
        <h1
          className="font-medium text-2xl text-gray-100"
        >Add Note</h1>
        {/* Form Heading */}
        <input
          type="text"
          placeholder="Heading...."
          onChange={(e)=>{setHeading(e.target.value)}}
          value={heading}
          className="p-3 border bg-gray-100"
        />

        {/* Form Details */}
        <textarea
          type="text"
          placeholder="write your note"
          onChange={(e)=>{setDetails(e.target.value)}}
          value={details}
          className="p-3 border h-50 bg-gray-100"
        ></textarea>

        {/* Submit Button */}
        <button
          type="submit"
          className="p-3 cursor-pointer active:scale-90 border bg-yellow-500 text-green-950 font-medium text-xl rounded-xl"
        >add Note</button>
      </form>
      <div
        className="flex flex-col  w-1/2"
      >
        <h1
          className="font-medium text-2xl text-gray-100"
        >Your Notes</h1>
        <div
          className="flex flex-row gap-2 h-full overflow-x-auto flex-wrap m-10"
        >
          {
            task.map(
              (e,idx) =>{
               
                return <div key={idx} className="flex flex-col rounded-xl gap-2 p-3 w-40 h-fit bg-yellow-100 flex-wrap">
                <h1 className="leading-snug font-medium">{e.heading}</h1>
                <p className="leading-snug">{e.details}</p>
                <button
                 onClick={(idx) => deleteNote(idx)}
                 className="p-1 bg-red-600 active:scale-95 text-gray-100 cursor-pointer">Delete</button>
              </div>

              }
            )
          }

        </div>
      </div>
    </div>
  )
}

export default App