import { useState } from 'react';

function NameForm({ setUser }) {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ name: name });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Enter Your Name</h2>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default NameForm;