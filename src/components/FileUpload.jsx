import { useState } from "react";
import API from "../services/api";

function FileUpload({ refresh }) {

  const [file, setFile] = useState(null);

  const upload = async () => {

    if (!file) {
      alert("Please select a file");
      return;
    }

    try {

      const formData = new FormData();

      formData.append("file", file);

      await API.post(
        "/files/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      alert("✅ File Uploaded Successfully");

      setFile(null);

      if (refresh) {
        refresh();
      }

    } catch (err) {
      console.log(err);
      alert("Upload Failed");
    }
  };

  return (
    <div className="card">

      <h2>⬆ Upload File</h2>

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <br /><br />

      {file && (
        <p>
          <b>Selected File:</b> {file.name}
        </p>
      )}

      <button onClick={upload}>
        Upload
      </button>

    </div>
  );
}

export default FileUpload;