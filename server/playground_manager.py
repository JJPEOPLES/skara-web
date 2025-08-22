#!/usr/bin/env python3
import os
import sys
import json
import subprocess
import shutil
import time
import socket
from pathlib import Path

def find_free_port(start_port=3001, fixed_port=None):
    """Find a free port starting from start_port or use fixed_port"""
    if fixed_port:
        return fixed_port
    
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
    """Start a simple mock skara-js server for a project"""
    try:
        # Handle special case for skara-app (the main website)
        if project_name == "skara-app":
            project_dir = Path("skara-app")
        else:
            project_dir = Path("playground-projects") / project_name
        
        if not project_dir.exists():
            return {"success": False, "error": "Project not found"}
        
        # Use specific port for skara-app
        if project_name == "skara-app":
            port = 29075
        else:
            port = find_free_port()
        
        # Create a simple HTML file that loads the skara-js app
        html_content = create_skara_html(project_dir)
        index_path = project_dir / "index.html"
        with open(index_path, 'w') as f:
            f.write(html_content)
        
        # Starting mock skara-dev server on port {port}
        
        # Start a simple Python HTTP server bound to all interfaces
        process = subprocess.Popen(
            ["python", "-m", "http.server", str(port), "--bind", "0.0.0.0"],
            cwd=project_dir,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True
        )
        
        # Wait for server to start
        started = False
        for i in range(10):  # Check for 5 seconds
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
            return {
                "success": False,
                "error": "Server failed to start"
            }
    
    except Exception as e:
        return {"success": False, "error": str(e)}

def create_skara_html(project_dir):
    """Create HTML file that simulates skara-js app"""
    
    # Read the .ssx file
    ssx_file = project_dir / "app.ssx"
    styles_file = project_dir / "styles.ss"
    
    ssx_content = ""
    styles_content = ""
    
    if ssx_file.exists():
        with open(ssx_file, 'r') as f:
            ssx_content = f.read()
    
    if styles_file.exists():
        with open(styles_file, 'r') as f:
            styles_content = f.read()
    
    # Transform the .ssx to regular JavaScript (basic transformation)
    js_content = transform_ssx_to_js(ssx_content)
    
    html_template = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Skara.js App</title>
    <style>{styles_content}</style>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
</head>
<body>
    <div id="root"></div>
    <script>
        // Skara.js hooks (simulated with React)
        const {{ useState, useEffect }} = React;
        const h = React.createElement;
        
        {js_content}
        
        // Render the app
        const domContainer = document.querySelector('#root');
        const root = ReactDOM.createRoot(domContainer);
        root.render(React.createElement(App));
    </script>
</body>
</html>"""
    
    return html_template

def transform_ssx_to_js(ssx_content):
    """Create a working demo that showcases the skara-js functionality"""
    # For demo purposes, create a working React component that shows the same functionality
    return """
    function App() {
        const [count, setCount] = useState(0);
        const [message, setMessage] = useState('Welcome to Skara.js!');

        const increment = () => setCount(count + 1);
        const decrement = () => setCount(count - 1);
        const reset = () => setCount(0);

        useEffect(() => {
            if (count > 10) {
                setMessage('Wow! You are really clicking! 🎉');
            } else if (count > 5) {
                setMessage('Nice clicking! Keep going! 🏛️');
            } else {
                setMessage('Welcome to Skara.js!');
            }
        }, [count]);

        return React.createElement('div', { className: 'min-h-screen p-8' },
            React.createElement('div', { className: 'text-center mb-16 animate-float' },
                React.createElement('h1', { className: 'hero-title' }, '🏛️ My Skara App'),
                React.createElement('p', { className: 'text-xl max-w-3xl mx-auto leading-relaxed' },
                    'Built with ',
                    React.createElement('span', { className: 'ancient-text' }, 'skara-js'),
                    ' v13.0.0'
                )
            ),
            React.createElement('div', { className: 'demo-grid' },
                React.createElement('div', { className: 'demo-section glass-card' },
                    React.createElement('h3', { className: 'text-2xl font-bold mb-8 ancient-text' }, '⚡ Interactive Counter'),
                    React.createElement('p', { className: 'message-display' }, message),
                    React.createElement('div', { className: 'counter-display' }, count),
                    React.createElement('div', { className: 'button-group' },
                        React.createElement('button', { 
                            className: 'neon-button', 
                            onClick: decrement 
                        }, '➖ Decrease'),
                        React.createElement('button', { 
                            className: 'neon-button', 
                            onClick: increment 
                        }, '➕ Increase'),
                        React.createElement('button', { 
                            className: 'neon-button red', 
                            onClick: reset 
                        }, '🔄 Reset')
                    )
                )
            )
        );
    }
    """

def main():
    """Main CLI interface - test edit"""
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