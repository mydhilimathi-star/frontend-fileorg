import { useRef, useState } from "react";

function ProfileCard() {
  const fileInputRef = useRef(null);

  const [profileImage, setProfileImage] = useState(
    "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
  );

  const [name, setName] = useState("username");

  const handleImageClick = () => {
    fileInputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  return (
    <div className="profile-card">

      <img
        src={profileImage}
        alt="Profile"
        className="profile-img"
        onClick={handleImageClick}
      />

      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleImageChange}
        style={{ display: "none" }}
      />

      <div className="profile-details">

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="name-input"
        />

        <p>User Of File Organizer</p>

      </div>

    </div>
  );
}

export default ProfileCard;