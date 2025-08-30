import React, { useState } from "react";
import axios from "axios";
import styles from "./App.module.css";

function App() {
  const [githubUsername, setGithubUserName] = useState("");
  const [userObj, setUserObj] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const searchUser = async () => {
    if (!githubUsername.trim()) {
      setError("⚠️ Please enter a valid username.");
      setUserObj(null);
      return;
    }

    setLoading(true);
    setError("");
    setUserObj(null);

    try {
      const response = await axios.get(
        `https://api.github.com/users/${githubUsername}`
      );
      setUserObj(response.data);
    } catch (err) {
      setError("❌ User not found. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>GitHub Profile Finder</h1>

      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={githubUsername}
          onChange={(e) => setGithubUserName(e.target.value)}
          className={styles.input}
        />
        <button onClick={searchUser} className={styles.button}>
          Search
        </button>
      </div>

      {loading && <p className={styles.info}>Loading...</p>}
      {error && <p className={styles.error}>{error}</p>}

      {userObj && (
        <div className={styles.card}>
          <img
            src={userObj.avatar_url}
            alt={userObj.login}
            className={styles.avatar}
          />
          <h2 className={styles.username}>{userObj.name || userObj.login}</h2>
          <p className={styles.bio}>{userObj.bio || "No bio available"}</p>
          <div className={styles.details}>
            <p>📍 {userObj.location || "Unknown"}</p>
            <p>👥 {userObj.followers} followers</p>
            <p>🔗 <a href={userObj.html_url} target="_blank" rel="noreferrer">Profile</a></p>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
