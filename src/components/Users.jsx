import { useEffect,useState } from "react"
import FormData from "./FormData"
import NoteCard from './NoteCard'
import { toast } from "react-toastify"

const Users = () =>{
    const [isNoteOpen,setIsNoteOpen] = useState(false)
    const [userData,setUserData] = useState([])
    const [inputText,setInputText] = useState('')
    const [currentText,setCurrentText] = useState(null)
    
    useEffect(() => {
        getResponseData()
        // jkbkj
    }, [])

    const getResponseData = async () => {
        const responseData = await fetch(
          'https://noteapp-backend-mkm2.onrender.com/users',
        )
        const data = await responseData.json()
    
        setUserData(data)
    }
    
    


    const closeNote =() => {
        setIsNoteOpen(false)
    }

    const onEdit = (note) => {
        setCurrentText(note)
        setIsNoteOpen(true)
    }

    const addNote = async (name,email, department) =>{
        const userDetails = {name,email,department}
        const url = 'https://noteapp-backend-mkm2.onrender.com/users'
        const options = {
            method: 'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify(userDetails),
        }
        const response = await fetch(url, options)
        const data = await response.json()
        console.log(data)
        if (response.ok) {
            getResponseData()
            closeNote()
            
        } else {
      console.log("error")
        }
    }

    const editData = async (id,name,email,department) => {
        try {
            const response = await fetch(`https://noteapp-backend-mkm2.onrender.com/users/${id}`,{
                method :'PUT',
                 headers:{
                'Content-Type':'application/json',
            },
            body: JSON.stringify({name,email,department}),
        })
        const data = await response.json()
            
            if (data){
                getResponseData()
                closeNote()
            }


        }catch (error) {
            console.log(error)
        }
    }

    const deleteData = async (id) => {
        try{
            const response = await fetch(`https://noteapp-backend-mkm2.onrender.com/users/${id}`,{
                method :'DELETE',
            })
            console.log(response)
            if (response.ok){
                toast.success("Data Deleted")
                getResponseData()
                  

            }

        }catch (error) {
            console.log(error)
        }
    }


    const renderUsersData = () => {
        
        const filterData = userData.filter(
          eachUser => eachUser.name.toLowerCase().includes(inputText.toLocaleLowerCase()) || inputText === '' 
        )
        console.log(filterData.length)

        return (
         <div className="px-8 pt-4 grid grid-cols-1 md:grid-cols-3">
        {filterData.map(note => (
            <NoteCard 
            note={note} 
            onEdit={onEdit}
            deleteData={deleteData}/>
           ))}
       
        </div>
        )

    }

return (
        <div className="bg-gray-100 min-h-screen">
            <div className="bg-gray-800 p-4 text-white flex items-center ">
            <input type="search" value ={inputText} placeholder="Search ...." onChange={(e) =>setInputText(e.target.value)} className="text-white bg-gray-600 px-4 py-2 rounded"/>
            <img src="https://res.cloudinary.com/dti41e3cu/image/upload/v1757751181/fi_711319_j0no4r.png" alt="search" className='h-5 w-5 text-center ml-2' />
            </div>
  
            {renderUsersData()}
            <button 
            onClick={() => setIsNoteOpen(true)}
            className="fixed font-bold p-4 bg-teal-500 text-2xl rounded-full right-4 text-white bottom-4">
                +
            </button>
            {isNoteOpen && <FormData closeNote={closeNote} addNote={addNote} currentText={currentText} editData={editData}/>}
        </div>
    )
}


export default Users