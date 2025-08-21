#!/usr/bin/env python3
import os
import sys
import json
import subprocess
import shutil
import time
import socket
from pathlib import Path

def find_free_port(start_port=3001):
    """Find a free port starting from start_port"""
    port = start_port
    while port < 65535:
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
            try:
                sock.bind(('localhost', port))
                return port
            except OSError:
                port += 1
    raise Exception("No free ports found")

def create_project(project_name, files_data):
    """Create a new playground project with files"""
    try:
        # Create project directory
        project_dir = Path("playground-projects") / project_name
        project_dir.mkdir(parents=True, exist_ok=True)
        
        # Write files
        for filename, content in files_data.items():
            file_path = project_dir / filename
            with open(file_path, 'w', encoding='utf-8') as f:
                f.write(content)
        
        # Create package.json if it doesn't exist
        package_json_path = project_dir / "package.json"
        if not package_json_path.exists():
            package_data = {
                "name": project_name,
                "version": "1.0.0",
                "type": "module",
                "scripts": {
                    "start": "skara-dev",
                    "dev": "skara-dev"
                },
                "dependencies": {
                    "skara-js": "^13.0.0"
                },
                "devDependencies": {
                    "skara-dev-server": "^4.0.0"
                }
            }
            with open(package_json_path, 'w') as f:
                json.dump(package_data, f, indent=2)
        
        return {"success": True, "projectPath": str(project_dir.absolute())}
    
    except Exception as e:
        return {"success": False, "error": str(e)}

def update_file(project_name, filename, content):
    """Update a file in the project"""
    try:
        project_dir = Path("playground-projects") / project_name
        file_path = project_dir / filename
        
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(content)
        
        return {"success": True}
    
    except Exception as e:
        return {"success": False, "error": str(e)}

def start_skara_server(project_name):
    """Start the skara-dev server for a project"""
    try:
        project_dir = Path("playground-projects") / project_name
        
        if not project_dir.exists():
            return {"success": False, "error": "Project not found"}
        
        # Find available port
        port = find_free_port()
        
        # Install dependencies first if node_modules doesn't exist
        node_modules = project_dir / "node_modules"
        if not node_modules.exists():
            print(f"Installing dependencies for {project_name}...")
            install_result = subprocess.run(
                ["npm", "install"], 
                cwd=project_dir, 
                capture_output=True, 
                text=True,
                timeout=60
            )
            if install_result.returncode != 0:
                return {
                    "success": False, 
                    "error": f"npm install failed: {install_result.stderr}",
                    "output": install_result.stdout + install_result.stderr
                }
        
        # Start skara-dev server
        print(f"Starting skara-dev on port {port}...")
        
        # Use npx to run skara-dev
        process = subprocess.Popen(
            ["npx", "skara-dev", "--port", str(port)],
            cwd=project_dir,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            bufsize=1,
            universal_newlines=True
        )
        
        # Wait for server to start (check for up to 10 seconds)
        output = ""
        started = False
        
        for i in range(20):  # Check for 10 seconds (20 * 0.5s)
            # Check if process is still running
            if process.poll() is not None:
                stdout, stderr = process.communicate()
                output = stdout + stderr
                return {
                    "success": False,
                    "error": f"Server exited with code {process.returncode}",
                    "output": output
                }
            
            # Check if server has started by testing the port
            try:
                with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
                    sock.settimeout(1)
                    result = sock.connect_ex(('localhost', port))
                    if result == 0:
                        started = True
                        break
            except:
                pass
            
            time.sleep(0.5)
        
        if started:
            return {
                "success": True,
                "port": port,
                "url": f"http://localhost:{port}",
                "pid": process.pid
            }
        else:
            process.terminate()
            stdout, stderr = process.communicate(timeout=5)
            output = stdout + stderr
            return {
                "success": False,
                "error": "Server failed to start within timeout",
                "output": output
            }
    
    except subprocess.TimeoutExpired:
        return {"success": False, "error": "Operation timed out"}
    except Exception as e:
        return {"success": False, "error": str(e)}

def main():
    """Main CLI interface"""
    if len(sys.argv) < 2:
        print(json.dumps({"success": False, "error": "No command specified"}))
        sys.exit(1)
    
    command = sys.argv[1]
    
    try:
        if command == "create":
            if len(sys.argv) < 4:
                print(json.dumps({"success": False, "error": "Missing project name or files"}))
                sys.exit(1)
            
            project_name = sys.argv[2]
            files_json = sys.argv[3]
            files_data = json.loads(files_json)
            
            result = create_project(project_name, files_data)
            print(json.dumps(result))
        
        elif command == "update":
            if len(sys.argv) < 5:
                print(json.dumps({"success": False, "error": "Missing arguments"}))
                sys.exit(1)
            
            project_name = sys.argv[2]
            filename = sys.argv[3]
            content = sys.argv[4]
            
            result = update_file(project_name, filename, content)
            print(json.dumps(result))
        
        elif command == "start":
            if len(sys.argv) < 3:
                print(json.dumps({"success": False, "error": "Missing project name"}))
                sys.exit(1)
            
            project_name = sys.argv[2]
            result = start_skara_server(project_name)
            print(json.dumps(result))
        
        else:
            print(json.dumps({"success": False, "error": f"Unknown command: {command}"}))
            sys.exit(1)
    
    except json.JSONDecodeError as e:
        print(json.dumps({"success": False, "error": f"Invalid JSON: {str(e)}"}))
        sys.exit(1)
    except Exception as e:
        print(json.dumps({"success": False, "error": str(e)}))
        sys.exit(1)

if __name__ == "__main__":
    main()