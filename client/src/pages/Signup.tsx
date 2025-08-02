import { useState } from "react"

export default function Signup() {
  const [form, setForm] = useState({ email: "", password: "", firstName: "", lastName: "" })
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:3000/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      localStorage.setItem("token", data.token);
      setSuccess(true);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unknown error occurred.");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} required />
      <input name="password" type="password" placeholder="Password" onChange={(e) => setForm({ ...form, password: e.target.value })} required />
      <input name="firstName" placeholder="First Name" onChange={(e) => setForm({ ...form, firstName: e.target.value })} required />
      <input name="lastName" placeholder="Last Name" onChange={(e) => setForm({ ...form, lastName: e.target.value })} required />
      <button type="submit">Sign Up</button>
      {error && <div style={{ color: "red" }}>{error}</div>}
      {success && <div>Signup successful!</div>}
    </form>
  );
}

