import React, { useState } from "react";

export default function AccountSearch() {
  const [accountId, setAccountId] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    if (!accountId.trim()) {
      setMessage("Please enter an account ID.");
      return;
    }

    setMessage(`Searching for account ${accountId}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Account Search</h2>

      <label htmlFor="accountId">
        Account ID
      </label>

      <input
        id="accountId"
        name="accountId"
        type="text"
        value={accountId}
        onChange={(e) => setAccountId(e.target.value)}
        aria-describedby="accountHelp"
        required
      />

      <p id="accountHelp">
        Enter your account identification number.
      </p>

      <button type="submit">
        Search Account
      </button>

      <div role="status" aria-live="polite">
        {message}
      </div>
    </form>
  );
}
