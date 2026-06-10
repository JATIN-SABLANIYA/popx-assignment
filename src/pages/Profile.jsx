function Profile() {
  return (
    <div className="profile-container">
      <div className="profile-header">
        <h3>Account Settings</h3>
      </div>

      <div className="profile-content">
        <img
          src="https://i.pravatar.cc/100"
          alt="profile"
          className="profile-image"
        />

        <div>
          <h4>Marry Doe</h4>
          <p>MarryDoe@gmail.com</p>
        </div>
      </div>

      <p className="profile-text">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr,
        Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et
        Dolore Magna Aliquyam Erat, Sed Diam.
      </p>
    </div>
  );
}

export default Profile;