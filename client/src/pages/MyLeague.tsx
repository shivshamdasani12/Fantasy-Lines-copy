import React, { useState } from "react";

export default function MyLeague() {
  const [username, setUsername] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
    setSubmitted(false)
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true)
  };

  return (
    <>
      <h1>My Leagues</h1>
      <form onSubmit={handleSubmit}>
        <input
          name="sleeper_username"
          type="text"
          placeholder="Sleeper Username"
          value={username}
          onChange={handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>
      {submitted && <p>You submitted: {username}</p>}
    </>
  );
}
