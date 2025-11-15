// import React, { useState } from "react";

// function App() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [user, setUser] = useState(null);
//   const [error, setError] = useState("");

//   // Sample user data (replace later with database)
//   const validUser = {
//     name: "Tejashwini",
//     email: "pujaritejashwini1@gmail.com",
//     password: "123456",
//     age: 22,
//     phone: "9876543210",
//     city: "Belgaum, Karnataka",
//   };

//   const handleLogin = (e) => {
//     e.preventDefault();
//     if (email === validUser.email && password === validUser.password) {
//       setUser(validUser);
//       setError("");
//     } else {
//       setError("Invalid Email or Password");
//     }
//   };

//   return (
//     <div>
//       <style>{`
//         .page {
//           height: 100vh;
//           display: flex;
//           justify-content: center;
//           align-items: center;
//           background: linear-gradient(135deg, #84fab0, #8fd3f4);
//           font-family: Arial, sans-serif;
//         }
//         .box {
//           background: white;
//           padding: 30px;
//           border-radius: 12px;
//           width: 350px;
//           box-shadow: 0 6px 15px rgba(0, 0, 0, 0.2);
//           text-align: center;
//         }
//         input {
//           width: 100%;
//           padding: 10px;
//           margin-bottom: 12px;
//           border: 1px solid #ccc;
//           border-radius: 6px;
//           outline: none;
//         }
//         input:focus {
//           border-color: #4CAF50;
//           box-shadow: 0 0 5px rgba(76, 175, 80, 0.5);
//         }
//         button {
//           width: 100%;
//           padding: 10px;
//           background-color: #4CAF50;
//           color: white;
//           border: none;
//           border-radius: 6px;
//           cursor: pointer;
//         }
//         button:hover {
//           background-color: #45a049;
//         }
//         .error {
//           color: red;
//           font-size: 14px;
//         }
//         .profile-data p {
//           margin: 8px 0;
//           font-size: 16px;
//         }
//       `}</style>

//       <div className="page">
//         {!user ? (
//           <div className="box">
//             <h2>Login</h2>
//             <form onSubmit={handleLogin}>
//               <input
//                 type="email"
//                 placeholder="Enter Email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 required
//               />
//               <input
//                 type="password"
//                 placeholder="Enter Password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 required
//               />
//               <button type="submit">Login</button>
//               {error && <p className="error">{error}</p>}
//             </form>
//           </div>
//         ) : (
//           <div className="box">
//             <h2>User Profile</h2>
//             <div className="profile-data">
//               <p><b>Name:</b> {user.name}</p>
//               <p><b>Email:</b> {user.email}</p>
//               <p><b>Age:</b> {user.age}</p>
//               <p><b>Phone:</b> {user.phone}</p>
//               <p><b>City:</b> {user.city}</p>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;
import React, { useState } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [userData, setUserData] = useState({ name: "", age: "", city: "" });
  const [submittedData, setSubmittedData] = useState(null);

  // Login Validation
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.email === "pujaritejashwini1@gmail.com" && loginData.password === "1234") {
      setIsLoggedIn(true);
      setPage("profile");
    } else {
      alert("Invalid email or password! (Use user@gmail.com / 1234)");
    }
  };

  // Profile Submit
  const handleProfileSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(userData);
    setPage("display");
  };

  // Logout
  const handleLogout = () => {
    setIsLoggedIn(false);
    setPage("login");
    setSubmittedData(null);
    setLoginData({ email: "", password: "" });
    setUserData({ name: "", age: "", city: "" });
  };

  return (
    <div className="container">
      <h1>User Profile System</h1>

      {page === "login" && (
        <form className="card" onSubmit={handleLogin}>
          <h2>Login</h2>
          <input
            type="email"
            placeholder="Enter Email"
            value={loginData.email}
            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
            required
          />
          <input
            type="password"
            placeholder="Enter Password"
            value={loginData.password}
            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
            required
          />
          <button type="submit">Login</button>
        </form>
      )}

      {page === "profile" && isLoggedIn && (
        <form className="card" onSubmit={handleProfileSubmit}>
          <h2>Create Profile</h2>
          <input
            type="text"
            placeholder="Enter Name"
            value={userData.name}
            onChange={(e) => setUserData({ ...userData, name: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Enter Age"
            value={userData.age}
            onChange={(e) => setUserData({ ...userData, age: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Enter City"
            value={userData.city}
            onChange={(e) => setUserData({ ...userData, city: e.target.value })}
            required
          />
          <button type="submit">Save Profile</button>
        </form>
      )}

      {page === "display" && submittedData && (
        <div className="card">
          <h2>Profile Details</h2>
          <p><strong>Name:</strong> {submittedData.name}</p>
          <p><strong>Age:</strong> {submittedData.age}</p>
          <p><strong>City:</strong> {submittedData.city}</p>
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  ); 
}

export default App;

// This application allows users to log in, create their profile, and view their information. It uses React hooks, form handling, and conditional rendering

// I used useState hooks to store and update user input values.

// I used a page state to control which page to show (login, profile, or display).

// I validated login credentials inside the handleLogin function.

// After successful login, I used handleProfileSubmit to save data and show it on the display page.

// The Logout function resets all data.