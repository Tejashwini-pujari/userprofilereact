// components/Profile.js
export default function Profile({ user }) {
  if (!user) {
    return <h2>Please login to view your profile.</h2>;
  }

  return (
    <div className="profile-container">
      <h2>Welcome, {user.name}!</h2>
      <p>Email: {user.email}</p>
    </div>
  );
}
