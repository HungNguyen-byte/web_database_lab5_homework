import { useState } from 'react';
import Auth from './Auth';
import ChatRoom from './ChatRoom';

function App() {
  const [user, setUser] = useState(localStorage.getItem('token') ? 'User' : null);

  return (
    <div className="App">
      {user ? <ChatRoom username={user}/> : <Auth onLogin={setUser} />}
    </div>
  );
}

export default App;
