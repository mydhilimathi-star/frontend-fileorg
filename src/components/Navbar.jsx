function Navbar() {
  return (
    <div className="navbar">

      <h2>File Organizer</h2>

      <div className="nav-actions">
        <input
          type="text"
          placeholder="Search files..."
        />

        <button>Upload File</button>
      </div>

    </div>
  );
}

export default Navbar;