import { useState } from "react";
import Sidebar from "../components/Sidebar";
import FolderStructure from "../components/FolderStructure";
import FileUpload from "../components/FileUpload";
import FileList from "../components/FileList";

function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  // Change to false when you implement login
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const [reload, setReload] = useState(false);

  const refreshFiles = () => {
    setReload(!reload);
  };

  return (
    <div className="main-layout">

      <Sidebar
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="content">

        {!isLoggedIn ? (
          <>
            <h1>Welcome to File Organizer</h1>
            <p>Please Login or Signup to continue.</p>
          </>
        ) : (
          <>

            {activeTab === "dashboard" && (
              <>
                <h1>Dashboard</h1>

                <div className="stat-card">
                  <h3>Total Files</h3>
                  <p>120</p>
                </div>

                <div className="stat-card">
                  <h3>Total Folders</h3>
                  <p>18</p>
                </div>

                <div className="stat-card">
                  <h3>Storage Used</h3>
                  <p>4.5 GB</p>
                </div>
              </>
            )}

            {activeTab === "folders" && (
              <>
                <h2>📁 Folder Manager</h2>
                <FolderStructure />
              </>
            )}

            {activeTab === "files" && (
              <>
                <FileList reload={reload} />
              </>
            )}

            {activeTab === "upload" && (
              <>
                <FileUpload refresh={refreshFiles} />
              </>
            )}

            {activeTab === "trash" && (
              <>
                <h2>🗑 Trash</h2>
                <p>No deleted files.</p>
              </>
            )}

          </>
        )}

      </div>

    </div>
  );
}

export default Dashboard;