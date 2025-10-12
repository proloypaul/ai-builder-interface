"use client";
import { useEffect, useState } from "react";
// import { wsClient } from '../websocket';

export default function EditorPage() {
  const [iframeSrc, setIframeSrc] = useState(
    "http://localhost:8080/?folder=/home/coder"
  );

  //   useEffect(() => {
  //     // Example project name
  //     const projectName = 'demo-project';

  //     // Load JSON into backend
  //     fetch('/api/load-json', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({
  //         projectName,
  //         structure: {
  //           src: {
  //             'index.js': `console.log("Hello from code-server");`,
  //           },
  //           'package.json': `{ "name": "demo" }`,
  //         },
  //       }),
  //     })
  //       .then((res) => res.json())
  //       .then(({ projectPath }) => {
  //         // Load code-server with workspace
  //         setIframeSrc(
  //           `http://localhost:8080/?folder=${projectPath}`
  //         );
  //       });

  //     // WebSocket events
  //     wsClient.onmessage = (msg) => {
  //       const data = JSON.parse(msg.data);
  //       if (data.type === 'fileChanged') {
  //         console.log('Backend FS updated:', data);
  //       }
  //     };
  //   }, []);

  return (
    <div style={{ height: "100vh" }}>
      {iframeSrc ? (
        <iframe
          src={iframeSrc}
          style={{ width: "100%", height: "100%", border: "none" }}
        />
      ) : (
        <p>Loading project...</p>
      )}
    </div>
  );
}
