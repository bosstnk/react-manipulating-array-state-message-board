import { useState } from "react";

function MessageBoard() {
  const [messageList,setMessageList] = useState([])
  const [message,setMessage] = useState("")
  function handleMessage() {
    setMessageList([...messageList,message])
    setMessage("")
  }

  function deleteMessage(messageIndex) {
    const newMessageList = [...messageList]
    newMessageList.splice(messageIndex,1)
    setMessageList(newMessageList)
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleMessage}>Submit</button>
      </div>
      {messageList.map((message,messageIndex) => {
        return(
          <div class="board">
          <div className="message">
              <h1>{message}</h1>
              <button className="delete-button" onClick={() => deleteMessage(messageIndex)}>x</button>
          </div>
        </div>
        )
      })}
    </div>
  );
}

export default MessageBoard;
