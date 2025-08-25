import { spawn } from 'child_process';

// The command to start your server
const serverCommand = 'npx';
const serverArgs = ['tsx', 'mcp.server.ts'];

// The JSON message we want to send
const message = {
  jsonrpc: "2.0",
  method: "invokeTool",
  params: {
    toolId: "add",
    inputs: { a: 10, b: 5 }
  }
};

console.log("Starting server as a child process...");
const serverProcess = spawn(serverCommand, serverArgs, { shell: true }); // shell:true helps find npx on Windows

// Listen for any data (the response) coming from the server's stdout
serverProcess.stdout.on('data', (data) => {
  console.log(`\n✅ RESPONSE FROM SERVER:\n${data}`);
  serverProcess.kill(); // Kill the server process after we get a response
});

// Listen for any error messages from the server
serverProcess.stderr.on('data', (data) => {
  console.error(`❌ ERROR FROM SERVER:\n${data}`);
});

// Handle process closing
serverProcess.on('close', (code) => {
  console.log(`\nServer process exited with code ${code}`);
});

// After a short delay to ensure the server is ready, send the message
setTimeout(() => {
    console.log("Sending message to server's stdin...");
    // Write the message and add a newline character, which many stdio protocols expect
    serverProcess.stdin.write(JSON.stringify(message) + '\n');
    // We can also explicitly end the stream if needed, though often the newline is enough
    serverProcess.stdin.end(); 
}, 1000); // Wait 1 second for the server to initialize