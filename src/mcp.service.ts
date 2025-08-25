import { Injectable, OnApplicationBootstrap, OnApplicationShutdown } from '@nestjs/common';
import { spawn } from 'child_process';
import * as path from 'path';

@Injectable()
export class MCPService implements OnApplicationBootstrap, OnApplicationShutdown {
  private mcpProcess: any;

  async onApplicationBootstrap() {
    this.startMCPServer();
  }

  async onApplicationShutdown() {
    this.stopMCPServer();
  }

  startMCPServer() {
    console.log('Starting MCP server in separate process...');
    
    const mcpScriptPath = path.join(__dirname, 'mcp.server.js');
    
    this.mcpProcess = spawn('node', [mcpScriptPath], {
      stdio: ['pipe', 'pipe', 'pipe'],
      detached: false
    });

    // Forward MCP logs to our main console
    this.mcpProcess.stdout.on('data', (data) => {
      console.log(`[MCP] ${data.toString().trim()}`);
    });

    this.mcpProcess.stderr.on('data', (data) => {
      console.error(`[MCP ERROR] ${data.toString().trim()}`);
    });

    this.mcpProcess.on('close', (code) => {
      console.log(`[MCP] Process exited with code ${code}`);
    });

    this.mcpProcess.on('error', (error) => {
      console.error(`[MCP] Failed to start: ${error.message}`);
    });

  }

  stopMCPServer() {
    if (this.mcpProcess) {
      console.log('Stopping MCP server...');
      this.mcpProcess.kill();
      console.log('MCP server stopped');
    }
  }

  // Optional: Restart method if needed
  restartMCPServer() {
    this.stopMCPServer();
    setTimeout(() => this.startMCPServer(), 1000);
  }
}