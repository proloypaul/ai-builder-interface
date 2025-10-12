// frontend/websocket.js
export const wsClient = new WebSocket("ws://localhost:4000");

// Example: send update to server
export function sendFileUpdate(projectName, filePath, content) {
  wsClient.send(
    JSON.stringify({
      type: "fileUpdate",
      projectName,
      path: filePath,
      content,
    })
  );
}
