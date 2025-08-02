
export default function Login() {
  return (
    <h1>Not Implemented: Login Page</h1>
  )
}



// async function handleLogin(e) {
//   e.preventDefault();
//   const res = await fetch("http://localhost:3000/api/auth/login", {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       email: "test@example.com",
//       password: "password123",
//     }),
//   });

//   const data = await res.json();
//   if (res.ok) {
//     localStorage.setItem("authToken", data.token); // Save JWT
//     console.log("Logged in:", data.user);
//   } else {
//     alert(data.error);
//   }
// }

// function logout() {
//   localStorage.removeItem("authToken");
//   window.location.reload(); // or redirect to login
// }

// async function fetchUser() {
//   const token = localStorage.getItem("authToken");
//   if (!token) return null;

//   const res = await fetch("http://localhost:3000/api/auth/me", {
//     headers: {
//       Authorization: `Bearer ${token}`,
//     },
//   });

//   if (res.ok) {
//     const data = await res.json();
//     return data.user;
//   } else {
//     return null;
//   }
// }