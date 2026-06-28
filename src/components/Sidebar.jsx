function Sidebar({
  isLoggedIn,
  setIsLoggedIn,
  activeTab,
  setActiveTab
}) {
  return (
    <div className="sidebar">

      <h2>📁 File Organizer</h2>

      {!isLoggedIn ? (
        <div className="auth-buttons">

          <button
            className="login-btn"
            onClick={() => setIsLoggedIn(true)}
          >
            Login
          </button>

          <button className="signup-btn">
            Signup
          </button>

        </div>
      ) : (
        <>
          <div className="profile-section">

            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Profile"
              className="profile-img"
            />

            <h4>Yamini</h4>

          </div>

          <ul>

            <li
              className={activeTab === "dashboard" ? "active" : ""}
              onClick={() => setActiveTab("dashboard")}
            >
              🏠 Dashboard
            </li>

            <li
              className={activeTab === "folders" ? "active" : ""}
              onClick={() => setActiveTab("folders")}
            >
              📁 Folders
            </li>

            <li
              className={activeTab === "files" ? "active" : ""}
              onClick={() => setActiveTab("files")}
            >
              📄 Files
            </li>

            <li
              className={activeTab === "upload" ? "active" : ""}
              onClick={() => setActiveTab("upload")}
            >
              ⬆ Upload
            </li>

            <li
              className={activeTab === "trash" ? "active" : ""}
              onClick={() => setActiveTab("trash")}
            >
              🗑 Trash
            </li>

          </ul>

          <button
            className="logout-btn"
            onClick={() => setIsLoggedIn(false)}
          >
            Logout
          </button>
        </>
      )}

    </div>
  );
}

export default Sidebar;