import { useState } from "react";

function FolderStructure() {
  const [folders, setFolders] = useState([
    {
      name: "Documents",
      files: ["Resume.pdf", "Notes.docx"],
      subFolders: [
        {
          name: "Certificates",
          files: ["SSC.pdf", "Inter.pdf"]
        }
      ]
    },
    {
      name: "Projects",
      files: ["Project.zip"],
      subFolders: [
        {
          name: "React",
          files: ["App.jsx", "package.json"]
        }
      ]
    }
  ]);

  const [folderName, setFolderName] = useState("");
  const [search, setSearch] = useState("");
  const [openFolder, setOpenFolder] = useState(null);

  const addFolder = () => {
    if (!folderName.trim()) return;

    setFolders([
      ...folders,
      {
        name: folderName,
        files: [],
        subFolders: []
      }
    ]);

    setFolderName("");
  };

  return (
    <div>
      <h2>📁 Folder Manager</h2>

      <input
        type="text"
        placeholder="Search Folder"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <input
        type="text"
        placeholder="New Folder Name"
        value={folderName}
        onChange={(e) => setFolderName(e.target.value)}
      />

      <button onClick={addFolder}>
        + Create Folder
      </button>

      <br />
      <br />

      {folders
        .filter((folder) =>
          folder.name.toLowerCase().includes(search.toLowerCase())
        )
        .map((folder, index) => (
          <div key={index} className="folder-card">

            <h3
              onClick={() =>
                setOpenFolder(
                  openFolder === index ? null : index
                )
              }
              style={{ cursor: "pointer" }}
            >
              {openFolder === index ? "📂" : "📁"} {folder.name}
            </h3>

            {openFolder === index && (
              <>
                <button
                  onClick={() => {
                    const subName = prompt(
                      "Enter Subfolder Name"
                    );

                    if (!subName) return;

                    const updatedFolders = [...folders];

                    updatedFolders[index].subFolders.push({
                      name: subName,
                      files: []
                    });

                    setFolders(updatedFolders);
                  }}
                >
                  + Create Subfolder
                </button>

                <br />
                <br />

                <input type="file" />

                <button>
                  Upload File
                </button>

                <h4>Subfolders</h4>

                {folder.subFolders.length === 0 ? (
                  <p>No Subfolders</p>
                ) : (
                  folder.subFolders.map((sub, i) => (
                    <div
                      key={i}
                      style={{
                        marginLeft: "20px",
                        marginBottom: "10px"
                      }}
                    >
                      <p>📂 {sub.name}</p>

                      {sub.files.map((file, j) => (
                        <p
                          key={j}
                          style={{ marginLeft: "20px" }}
                        >
                          📄 {file}
                        </p>
                      ))}
                    </div>
                  ))
                )}

                <h4>Files</h4>

                {folder.files.length === 0 ? (
                  <p>No Files</p>
                ) : (
                  folder.files.map((file, i) => (
                    <p key={i}>
                      📄 {file}
                    </p>
                  ))
                )}
              </>
            )}
          </div>
        ))}
    </div>
  );
}

export default FolderStructure;