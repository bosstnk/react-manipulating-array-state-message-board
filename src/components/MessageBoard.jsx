import { useState } from "react";
function MessageBoard() {
  const [message, setMessage] = useState([]);
  const [inputMessage, setInputMessage] = useState("");
  // console.log(inputMessage);
  const addMessage = (event) => {
    event.preventDefault();
    const newMessage = [...message, inputMessage];
    setMessage(newMessage);
    setInputMessage("");
  };
  const deleteMessage = (deleteIndex) => {
    setMessage(message.filter((_, index) => index !== deleteIndex));
  };
  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputMessage}
            onChange={(event) => setInputMessage(event.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={addMessage}>
          Submit
        </button>
      </div>
      {message.map((message, index) => {
        return (
          <div className="board" key={index}>
            <div className="message">
              <h1>{message}</h1>
              <button
                className="delete-button"
                onClick={() => {
                  deleteMessage(index);
                }}
              >
                x
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default MessageBoard;
