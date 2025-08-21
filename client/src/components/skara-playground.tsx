import { useState, useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Play, Download, RotateCcw, FileCode, Palette, ExternalLink } from "lucide-react";
import { Editor } from "@monaco-editor/react";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

// Sample skara-js files for new projects
const defaultFiles = {
  "app.ssx": `import { h, useState, useEffect } from 'skara-js';

export function App() {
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
          <h3 className="text-2xl font-bold mb-8 ancient-text">⚡ Interactive Counter</h3>
          <p className="message-display">{message}</p>
          <div className="counter-display">{count}</div>
          <div className="button-group">
            <button className="neon-button" onClick={decrement}>
              ➖ Decrease
            </button>
            <button className="neon-button" onClick={increment}>
              ➕ Increase
            </button>
            <button className="neon-button red" onClick={reset}>
              🔄 Reset
            </button>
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

.message-display {
  font-size: 1.2rem;
  margin-bottom: 20px;
  color: #fbbf24;
  font-weight: 500;
}

.button-group {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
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
  const [files, setFiles] = useState(defaultFiles);
  const [activeFile, setActiveFile] = useState("app.ssx");
  const [projectName] = useState(`skara-project-${Date.now()}`);
  const [serverPort, setServerPort] = useState<number | null>(null);
  const [serverUrl, setServerUrl] = useState<string>("");
  const [isStarting, setIsStarting] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState("");
  const { toast } = useToast();

  // Save file to backend
  const saveFile = async (filename: string, content: string) => {
    try {
      if (serverPort) {
        // Update existing project
        await apiRequest("PUT", `/api/playground/${projectName}/${filename}`, { content });
      }
    } catch (error) {
      console.error("Failed to save file:", error);
    }
  };

  // Auto-save when files change
  useEffect(() => {
    if (serverPort) {
      const timer = setTimeout(() => {
        Object.entries(files).forEach(([filename, content]) => {
          saveFile(filename, content);
        });
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [files, serverPort]);

  const updateFile = (filename: string, content: string) => {
    setFiles(prev => ({ ...prev, [filename]: content }));
  };

  const resetToSample = () => {
    setFiles(defaultFiles);
    setError("");
    setIsRunning(false);
    setServerPort(null);
    setServerUrl("");
  };

  // Start the real skara-dev-server
  const startSkaraServer = async () => {
    try {
      setIsStarting(true);
      setError("");

      // First create the project with files
      const createResponse = await apiRequest("POST", "/api/playground/create", { 
        projectName, 
        files 
      });
      
      const result = await createResponse.json();
      if (!result.success) {
        throw new Error(result.error);
      }

      toast({
        title: "Creating project...",
        description: "Setting up skara-js files and dependencies",
      });

      // Then start the server
      const startResponse = await apiRequest("POST", `/api/playground/${projectName}/start`, {});
      const serverResult = await startResponse.json();
      
      if (serverResult.success) {
        setServerPort(serverResult.port);
        setServerUrl(serverResult.url);
        setIsRunning(true);
        toast({
          title: "🏛️ Skara server started!",
          description: `Running at ${serverResult.url}`,
        });
      } else {
        throw new Error(serverResult.error || "Failed to start server");
      }
    } catch (error: any) {
      setError(error.message);
      toast({
        variant: "destructive",
        title: "Failed to start server",
        description: error.message,
      });
    } finally {
      setIsStarting(false);
    }
  };

  const downloadProject = () => {
    // Create downloadable files
    const projectFiles = [
      { name: "app.ssx", content: files["app.ssx"] },
      { name: "styles.ss", content: files["styles.ss"] },
      { name: "package.json", content: JSON.stringify({
        name: "my-skara-app",
        version: "1.0.0",
        scripts: {
          start: "skara-dev",
          dev: "skara-dev"
        },
        dependencies: {
          "skara-js": "^13.0.0"
        },
        devDependencies: {
          "skara-dev-server": "^4.0.0"
        }
      }, null, 2)}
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

    toast({
      title: "Project downloaded! 🎉",
      description: "Run 'npm install' and 'npm start' to run locally",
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
                onClick={startSkaraServer}
                disabled={isStarting || isRunning}
                className="bg-ancient-teal text-white hover:bg-ancient-teal/90"
                data-testid="button-run-code"
              >
                {isStarting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Starting...
                  </>
                ) : isRunning ? (
                  <>
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Running
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Start Server
                  </>
                )}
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
              Real skara-dev-server
            </Badge>
            {isRunning && (
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Server Running: {serverPort}
              </Badge>
            )}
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
                Live Skara App
              </h3>
              {isRunning && (
                <div className="flex items-center gap-2">
                  <Badge className="bg-green-100 text-green-800">
                    Running
                  </Badge>
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="border-stone-300 text-stone-700"
                    data-testid="button-open-external"
                  >
                    <a href={serverUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-3 h-3 mr-1" />
                      Open
                    </a>
                  </Button>
                </div>
              )}
            </div>

            {error && (
              <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-700 text-sm font-mono">{error}</p>
              </div>
            )}

            {!isRunning && !isStarting ? (
              <div className="border-2 border-dashed border-stone-300 rounded-lg h-[460px] flex flex-col items-center justify-center text-stone-500">
                <Play className="w-16 h-16 mb-4 text-stone-400" />
                <h4 className="text-lg font-semibold mb-2">Ready to Launch</h4>
                <p className="text-center mb-4">
                  Click "Start Server" to run your skara-js app with the real dev server
                </p>
                <Button
                  onClick={startSkaraServer}
                  className="bg-ancient-teal text-white hover:bg-ancient-teal/90"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Start Skara Server
                </Button>
              </div>
            ) : isStarting ? (
              <div className="border-2 border-stone-200 rounded-lg h-[460px] flex flex-col items-center justify-center">
                <div className="w-12 h-12 border-4 border-ancient-teal border-t-transparent rounded-full animate-spin mb-4" />
                <h4 className="text-lg font-semibold text-stone-900 mb-2">Starting Skara Server...</h4>
                <p className="text-stone-600 text-center">
                  Creating files and running <code className="bg-stone-100 px-1 rounded">npx skara-dev</code>
                </p>
              </div>
            ) : (
              <div className="border-2 border-stone-200 rounded-lg overflow-hidden">
                <iframe
                  src={serverUrl}
                  className="w-full h-[460px]"
                  title="Skara.js App"
                  data-testid="preview-iframe"
                />
              </div>
            )}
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
              <p>Modify the .ssx and .ss files in the editor. Files auto-save and update the running server.</p>
            </div>
            <div>
              <h4 className="font-semibold text-stone-800 mb-2">🏛️ Real Server</h4>
              <p>Run the actual skara-dev v4.0.0 - same as local development!</p>
            </div>
            <div>
              <h4 className="font-semibold text-stone-800 mb-2">💾 Download</h4>
              <p>Download your project files with package.json to run locally with npm start.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}