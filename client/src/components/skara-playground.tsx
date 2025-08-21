import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Play, Download, RotateCcw, FileCode, Palette } from "lucide-react";
import { Editor } from "@monaco-editor/react";
// @ts-ignore - Babel standalone doesn't have types
import * as Babel from "@babel/standalone";

// Sample skara-js files
const sampleFiles = {
  "app.ssx": `import { h, useState, useEffect } from 'skara-js';

export function App() {
  const [count, setCount] = useState(0);
  const [todos, setTodos] = useState([]);
  const [todoInput, setTodoInput] = useState('');

  const addTodo = () => {
    if (todoInput.trim()) {
      setTodos([...todos, { id: Date.now(), text: todoInput, done: false }]);
      setTodoInput('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, done: !todo.done } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="min-h-screen p-8">
      <div className="text-center mb-16 animate-float">
        <h1 className="hero-title">🏛️ My Skara App</h1>
        <p className="text-xl max-w-3xl mx-auto leading-relaxed">
          Built with <span className="ancient-text">skara-js</span> v13.0.0
        </p>
      </div>
      
      <div className="demo-grid">
        <div className="demo-section glass-card">
          <h3 className="text-2xl font-bold mb-8 ancient-text">⚡ Counter</h3>
          <div className="counter-display">{count}</div>
          <div className="button-group">
            <button 
              className="neon-button"
              onClick={() => setCount(count - 1)}
            >
              ➖ Decrease
            </button>
            <button 
              className="neon-button"
              onClick={() => setCount(count + 1)}
            >
              ➕ Increase
            </button>
            <button 
              className="neon-button red"
              onClick={() => setCount(0)}
            >
              🔄 Reset
            </button>
          </div>
        </div>
        
        <div className="demo-section glass-card">
          <h3 className="text-2xl font-bold mb-8 ancient-text">📝 Todos</h3>
          <div>
            <div className="flex gap-4 mb-4">
              <input
                type="text"
                className="todo-input"
                placeholder="Add a task..."
                value={todoInput}
                onChange={(e) => setTodoInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addTodo()}
                style={{flex: '1'}}
              />
              <button className="neon-button" onClick={addTodo}>
                ➕
              </button>
            </div>
            
            <div className="todo-list">
              {todos.map(todo => (
                <div key={todo.id} className="todo-item">
                  <span 
                    onClick={() => toggleTodo(todo.id)}
                    style={{
                      flex: '1', 
                      cursor: 'pointer',
                      textDecoration: todo.done ? 'line-through' : 'none',
                      color: todo.done ? 'rgba(255,255,255,0.5)' : 'white'
                    }}
                  >
                    {todo.done ? '✅' : '⭕'} {todo.text}
                  </span>
                  <button 
                    onClick={() => deleteTodo(todo.id)}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#ef4444',
                      cursor: 'pointer'
                    }}
                  >
                    🗑️
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}`,
  
  "styles.ss": `/* 🏛️ Skara.js Styles - Ancient meets Modern */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: white;
  min-height: 100vh;
  background: linear-gradient(
    to bottom right,
    #0c4a6e,
    #701a75,
    #0369a1
  );
  background-attachment: fixed;
}

.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(16px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  padding: 24px;
  transition: all 0.3s ease;
}

.neon-button {
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  cursor: pointer;
  background: linear-gradient(to right, #38bdf8, #e879f9);
  border: 1px solid rgba(56, 189, 248, 0.3);
  color: white;
  text-decoration: none;
  display: inline-block;
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
}

.neon-button:hover {
  background: linear-gradient(to right, #7dd3fc, #f0abfc);
  transform: scale(1.05);
}

.neon-button.red {
  background: linear-gradient(to right, #ef4444, #ec4899);
}

.ancient-text {
  background: linear-gradient(to right, #fbbf24, #f59e0b, #fbbf24);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: bold;
}

.hero-title {
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 900;
  text-align: center;
  margin-bottom: 32px;
  background: linear-gradient(to right, #38bdf8, #e879f9, #f0abfc);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.demo-section {
  max-width: 400px;
  margin: 0 auto;
  text-align: center;
}

.counter-display {
  font-size: 3rem;
  font-weight: bold;
  margin-bottom: 16px;
  color: #38bdf8;
  text-shadow: 0 0 20px currentColor;
}

.button-group {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.todo-input {
  width: 100%;
  padding: 12px;
  border-radius: 8px;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  backdrop-filter: blur(8px);
}

.todo-input::placeholder {
  color: rgba(255, 255, 255, 0.6);
}

.todo-list {
  margin-top: 16px;
  max-height: 160px;
  overflow-y: auto;
}

.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  margin-bottom: 8px;
}

.demo-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  max-width: 1200px;
  margin: 0 auto;
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}

.text-center { text-align: center; }
.text-xl { font-size: 1.25rem; }
.text-2xl { font-size: 1.5rem; }
.font-bold { font-weight: bold; }
.leading-relaxed { line-height: 1.625; }
.min-h-screen { min-height: 100vh; }
.p-8 { padding: 32px; }
.mb-16 { margin-bottom: 64px; }
.mb-8 { margin-bottom: 32px; }
.mb-4 { margin-bottom: 16px; }
.mt-16 { margin-top: 64px; }
.max-w-3xl { max-width: 768px; }
.mx-auto { margin-left: auto; margin-right: auto; }
.flex { display: flex; }
.gap-4 { gap: 16px; }`
};

export default function SkaraPlayground() {
  const [files, setFiles] = useState(sampleFiles);
  const [activeFile, setActiveFile] = useState("app.ssx");
  const [compiledCode, setCompiledCode] = useState("");
  const [error, setError] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  // Compile skara-js code to regular JavaScript/HTML
  const compileCode = () => {
    try {
      setError("");
      setIsRunning(true);

      // Transform .ssx to JSX (replace skara-js imports with React)
      let jsxCode = files["app.ssx"]
        .replace(/import.*from\s+['"]skara-js['"];/, "// Skara-js hooks (simulated)")
        .replace(/export function App\(\)/g, "function App()");

      // Transform JSX using Babel
      const transformed = Babel.transform(jsxCode, {
        presets: [["react", { "pragma": "React.createElement" }]],
        plugins: []
      });

      // Create full HTML page
      const htmlPage = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Skara.js App</title>
    <style>${files["styles.ss"]}</style>
    <script crossorigin src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
</head>
<body>
    <div id="root"></div>
    <script>
        // Simulate skara-js hooks
        const { useState, useEffect } = React;
        
        ${transformed.code}
        
        // Render the app
        const domContainer = document.querySelector('#root');
        const root = ReactDOM.createRoot(domContainer);
        root.render(React.createElement(App));
    </script>
</body>
</html>`;

      setCompiledCode(htmlPage);

      // Update iframe
      if (iframeRef.current) {
        const iframe = iframeRef.current;
        iframe.srcdoc = htmlPage;
      }

    } catch (err: any) {
      setError(err.message);
      setIsRunning(false);
    }
  };

  // Auto-compile when files change
  useEffect(() => {
    const timer = setTimeout(compileCode, 500);
    return () => clearTimeout(timer);
  }, [files]);

  const updateFile = (filename: string, content: string) => {
    setFiles(prev => ({ ...prev, [filename]: content }));
  };

  const resetToSample = () => {
    setFiles(sampleFiles);
    setError("");
  };

  const downloadProject = () => {
    // Create downloadable files
    const projectFiles = [
      { name: "app.ssx", content: files["app.ssx"] },
      { name: "styles.ss", content: files["styles.ss"] },
      { name: "index.html", content: compiledCode }
    ];

    projectFiles.forEach(file => {
      const blob = new Blob([file.content], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = file.name;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  return (
    <div className="w-full mx-auto bg-stone-50">
      {/* Header */}
      <Card className="feature-card border-0 mb-6">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-display text-2xl font-bold text-stone-900 mb-2">
                🏛️ Skara.js Playground
              </h2>
              <p className="text-stone-600">
                Build and run real skara-js applications in your browser!
              </p>
            </div>
            <div className="flex gap-2">
              <Button 
                onClick={compileCode}
                className="bg-ancient-teal text-white hover:bg-ancient-teal/90"
                data-testid="button-run-code"
              >
                <Play className="w-4 h-4 mr-2" />
                Run
              </Button>
              <Button 
                onClick={resetToSample}
                variant="outline"
                className="border-stone-300"
                data-testid="button-reset-code"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
              <Button 
                onClick={downloadProject}
                variant="outline"
                className="border-stone-300"
                data-testid="button-download-project"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            <Badge variant="secondary" className="bg-ancient-teal/10 text-ancient-teal">
              skara-js v13.0.0
            </Badge>
            <Badge variant="secondary" className="bg-amber-100 text-amber-800">
              Live Preview
            </Badge>
            <Badge variant="secondary" className="bg-green-100 text-green-800">
              Hot Reload
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Main Editor */}
      <div className="grid lg:grid-cols-2 gap-6">
        
        {/* Code Editor */}
        <Card className="feature-card border-0">
          <CardContent className="p-0">
            <Tabs value={activeFile} onValueChange={setActiveFile}>
              <TabsList className="w-full bg-stone-100 p-1">
                <TabsTrigger value="app.ssx" className="flex items-center gap-2">
                  <FileCode className="w-4 h-4" />
                  app.ssx
                </TabsTrigger>
                <TabsTrigger value="styles.ss" className="flex items-center gap-2">
                  <Palette className="w-4 h-4" />
                  styles.ss
                </TabsTrigger>
              </TabsList>

              <TabsContent value="app.ssx" className="m-0">
                <div className="h-[500px]">
                  <Editor
                    language="javascript"
                    value={files["app.ssx"]}
                    onChange={(value) => updateFile("app.ssx", value || "")}
                    theme="vs-dark"
                    options={{
                      minimap: { enabled: false },
                      fontSize: 14,
                      lineNumbers: "on",
                      scrollBeyondLastLine: false,
                      automaticLayout: true,
                      tabSize: 2,
                    }}
                  />
                </div>
              </TabsContent>

              <TabsContent value="styles.ss" className="m-0">
                <div className="h-[500px]">
                  <Editor
                    language="css"
                    value={files["styles.ss"]}
                    onChange={(value) => updateFile("styles.ss", value || "")}
                    theme="vs-dark"
                    options={{
                      minimap: { enabled: false },
                      fontSize: 14,
                      lineNumbers: "on",
                      scrollBeyondLastLine: false,
                      automaticLayout: true,
                      tabSize: 2,
                    }}
                  />
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>

        {/* Preview */}
        <Card className="feature-card border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-semibold text-stone-900">
                Live Preview
              </h3>
              {isRunning && (
                <Badge className="bg-green-100 text-green-800">
                  Running
                </Badge>
              )}
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm font-mono">{error}</p>
              </div>
            )}

            <div className="border-2 border-stone-200 rounded-lg overflow-hidden">
              <iframe
                ref={iframeRef}
                className="w-full h-[460px]"
                title="Skara.js Preview"
                sandbox="allow-scripts"
                data-testid="preview-iframe"
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Instructions */}
      <Card className="feature-card border-0 mt-6">
        <CardContent className="p-6">
          <h3 className="font-display text-lg font-semibold text-stone-900 mb-4">
            How to Use the Playground
          </h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-stone-600">
            <div>
              <h4 className="font-semibold text-stone-800 mb-2">📝 Edit Code</h4>
              <p>Modify the .ssx and .ss files in the editor. Changes auto-compile and update the preview.</p>
            </div>
            <div>
              <h4 className="font-semibold text-stone-800 mb-2">⚡ Live Preview</h4>
              <p>See your changes instantly in the preview pane. The playground simulates skara-js v13.0.0.</p>
            </div>
            <div>
              <h4 className="font-semibold text-stone-800 mb-2">💾 Download</h4>
              <p>Download your project files to use with the real skara-dev-server locally.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}