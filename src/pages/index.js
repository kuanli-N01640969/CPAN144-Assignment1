import { useState } from 'react';
import NameForm from '../components/NameForm';
import CounterControls from '../components/CounterControls';
import CounterDisplay from '../components/CounterDisplay';

function Home() {
  const [user, setUser] = useState(null);
  const [count, setCount] = useState(0);
  const [showCount, setShowCount] = useState(false);

  return (
    <div>
      <h1>CPAN144 Aissgnment-1</h1>

      {user === null ? (
        <NameForm setUser={setUser} />
      ) : (
        <div>
          <h2>Hello, {user.name}!</h2>

          <CounterControls count={count} setCount={setCount} />

          <button onClick={() => setShowCount(!showCount)}>
            Toggle Counter
          </button>

          {showCount && <CounterDisplay count={count} />}
        </div>
      )}
    </div>
  );
}

export default Home;