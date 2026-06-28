import {useState,useEffect} from "react";
import API from "../services/api";

function FolderManager(){

  const [name,setName]=useState("");
  const [folders,setFolders]=useState([]);

  const getFolders=async()=>{
    const res=await API.get("/files/folders");
    setFolders(res.data.folders);
  }

  useEffect(()=>{
    getFolders();
  },[]);

  const createFolder=async()=>{
    await API.post("/files/folder",{name});

    setName("");
    getFolders();
  }

  return(
    <div className="card">

      <h3>Create Folder</h3>

      <input
        placeholder="Folder Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <button onClick={createFolder}>
        Create
      </button>

      <ul>
        {folders.map(folder=>(
          <li key={folder._id}>
            {folder.name}
          </li>
        ))}
      </ul>

    </div>
  )
}

export default FolderManager;