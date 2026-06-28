function FileGrid() {

  const files = [
    "Resume.pdf",
    "Project.zip",
    "Notes.docx",
    "Image.png",
    "Presentation.pptx",
    "TaskManager.pdf"
  ];

  const folders = [
    "Documents",
    "Projects",
    "Images",
    "Videos"
  ];

  return (
    <div className="content">

      <h2>Folders</h2>

      <div className="grid">

        {folders.map((folder, index) => (
          <div
            className="folder-card"
            key={index}
          >
            📁 {folder}
          </div>
        ))}

      </div>

      <h2>Recent Files</h2>

      <div className="grid">

        {files.map((file, index) => (
          <div
            className="file-card"
            key={index}
          >
            📄 {file}
          </div>
        ))}

      </div>

    </div>
  );
}

export default FileGrid;