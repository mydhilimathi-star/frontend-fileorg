import {useEffect,useState} from "react";
import API from "../services/api";

function FileList({reload}){

  const [files,setFiles]=useState([]);

  const getFiles=async()=>{
    const res=await API.get("/files");
    setFiles(res.data.files);
  }

  useEffect(()=>{
    getFiles();
  },[reload]);

  const deleteFile=async(id)=>{
    await API.delete(`/files/${id}`);
    getFiles();
  }

  return(
    <div>

      <h2>Files</h2>

      {files.map(file=>(
        <div
          className="card"
          key={file._id}
        >

          <h4>{file.originalName}</h4>

          <button
            onClick={()=>
              deleteFile(file._id)
            }
          >
            Delete
          </button>

        </div>
      ))}

    </div>
  )
}

export default FileList;