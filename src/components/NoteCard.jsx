import {FaTrash, FaEdit} from 'react-icons/fa'

const NoteCard = ({note,onEdit,deleteData}) => {
    return (
        <div className="bg-white p-4 rounded shadow m-3 hover:translate-y-[-15px] transition-all duration-500">
            <h1>{note.name}</h1>
            <p>{note.email}</p>
            <p>{note.department}</p>
            <button className='text-blue-500 mr-2' onClick={() => onEdit(note)}>
                <FaEdit /></button>
            <button className='text-red-500 mr-2' onClick={() =>deleteData(note.id)}><FaTrash /></button>
        </div>
    )

}

export default NoteCard