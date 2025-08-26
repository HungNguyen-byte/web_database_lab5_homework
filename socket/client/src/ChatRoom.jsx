import { useEffect, useState } from 'react';
import { socket } from './socket';
import Picker from 'emoji-picker-react';

function ChatRoom({ username }) {
  const [room, setRoom] = useState('general');
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [showEmoji, setShowEmoji] = useState(false);

  useEffect(() => {
    socket.emit('joinRoom', room);

    socket.on('newMessage', (msg) => setMessages(prev => [...prev, msg]));
    socket.on('userTyping', ({ user }) => console.log(`${user} is typing...`));

    return () => {
      socket.off('newMessage');
      socket.off('userTyping');
    };
  }, [room]);

  const sendMessage = () => {
    if (!input.trim()) return;
    socket.emit('sendMessage', { room, content: input });
    setInput('');
  };

  const onEmojiClick = (event, emojiObject) => setInput(prev => prev + emojiObject.emoji);
  const handleTyping = () => socket.emit('typing', room);

  return (
    <div>
      <h3>Room: {room}</h3>
      <div className="messages" style={{height:'300px', overflowY:'scroll', border:'1px solid #ccc'}}>
        {messages.map((m,i)=><p key={i}><strong>{m.senderName}:</strong> {m.content}</p>)}
      </div>
      <select value={room} onChange={e => setRoom(e.target.value)}>
        <option value="general">General</option>
        <option value="random">Random</option>
      </select>
      {showEmoji && <Picker onEmojiClick={onEmojiClick} />}
      <input value={input} onChange={e=>setInput(e.target.value)} onKeyPress={handleTyping}/>
      <button onClick={()=>setShowEmoji(prev=>!prev)}>Emoji</button>
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatRoom;
