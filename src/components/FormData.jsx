import { useEffect, useState } from "react"


const FormData = ({closeNote,addNote,currentText,editData}) => {
    const [name,setName] = useState('')
    const [email,setEmail] = useState('')
    const [department,setDepartment] = useState('')

    useEffect(() => {
        if (currentText){
            setName(currentText.name)
            setEmail(currentText.email)
            setDepartment(currentText.department)
        }
    },[currentText])

   

    const onSubmitData = async (event) => {
        event.preventDefault()
        console.log(currentText)
        if (currentText){
            editData(currentText.id,name,email,department)

        }else{
           addNote(name,email,department)
        }
        
  
}
         
    

    return (
        <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex justify-center items-center">
            <div className="bg-white p-8 rounded">
            <h1 className="text-xl font-bold mb-4">{currentText ? "Edit Data" : "Add Data"}</h1>
            <form onSubmit={onSubmitData}>
                <label htmlFor="name">Full Name</label>
                <input id ="name" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="border p-2 w-full mb-4" required/>
                <label htmlFor ="email">Email</label>
                <input id ="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" className="border p-2 w-full mb-4" required/>
                <label htmlFor="department">Department</label>
                <input id="department" type="text" value={department} onChange={(e) => setDepartment(e.target.value)} placeholder="Department" className="border p-2 w-full mb-4" required/>
                <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">{currentText? "Update Data" : "Add Data"}</button>
                <button className="m-4 text-white bg-red-500 px-4 py-2 rounded" onClick={closeNote}>Cancel</button>

            </form>
            </div>
        </div>
    )
}

export default FormData