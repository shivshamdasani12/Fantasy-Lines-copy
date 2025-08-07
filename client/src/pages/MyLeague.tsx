import React, { useState } from "react";

export default function MyLeague() {
  const [sleeperUsername, setSleeperUsername] = useState("");
  const [sleeperUser, setSleeperUser] = useState<any | null>(null);
  const [sleeperLeagues, setSleeperLeagues] = useState<any []>([]);
  const [error, setError] = useState("");
  const [season, setSeason] = useState("2025");
  const [sport, setSport] = useState("nfl");
  const [message, setMessage] = useState("");

  const handleSleeperUsernameSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSleeperUser(null);
    setSleeperLeagues([]);
    setMessage("");

    try {
      // Step 1: Fetch user info from backend
      const userResponse = await fetch(`http://localhost:3000/api/sleeper/user/${sleeperUsername}`);
      if (!userResponse.ok) {
        const { error } = await userResponse.json();
        throw new Error(error || "User not found");
      }
      const userData = await userResponse.json();
      setSleeperUser(userData);

      // Step 2: Fetch leagues from backend using user_id
      const leaguesResponse = await fetch(`http://localhost:3000/api/sleeper/leagues/${userData.user_id}/${sport}/${season}`);
      if (!leaguesResponse.ok) {
        throw new Error("Failed to fetch leagues");
      }

      const leaguesData = await leaguesResponse.json();
      setSleeperLeagues(leaguesData);

      if (leaguesData.length === 0) {
        setMessage("No leagues found for this user.");
      } else {
        setMessage(`Found ${leaguesData.length} league(s).`);
      }
    } catch (err: any) {
      console.error("Error fetching Sleeper data:", err);
      setError(err.message || "Something went wrong");
    }
  };

  return (
    <div style={{ padding: "1rem" }}>
      <h1>My Leagues</h1>

      <form onSubmit={handleSleeperUsernameSubmit}>
        <input
          name="sleeper_username"
          type="text"
          placeholder="Enter Sleeper username"
          value={sleeperUsername}
          onChange={(e) => setSleeperUsername(e.target.value)}
          required
        />
        <button type="submit" style={{ marginLeft: "0.5rem" }}>
          Fetch Sleeper User
        </button>
      </form>

      {error && (
        <div style={{ color: "red", marginTop: "1rem" }}>{error}</div>
      )}

      {sleeperUser && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Fetched User Info:</h3>
          <p>
            <strong>Username:</strong> {sleeperUser.username}
          </p>
        </div>
      )}

      {message && <div style={{ marginTop: "1rem" }}>{message}</div>}

      {sleeperLeagues.length > 0 && (
        <div style={{ marginTop: "1rem" }}>
          <h3>User Leagues:</h3>
          <ul>
            {sleeperLeagues.map((league) => (
              <li key={league.league_id}>
                <strong>{league.name}</strong> — {league.season} season
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

