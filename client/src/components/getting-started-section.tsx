import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SyntaxHighlighter from "@/components/ui/syntax-highlighter";

export default function GettingStartedSection() {
  const projectStructure = `my-skara-app/
├── src/
│   ├── App.ssx           # Main app component (.ssx)
│   ├── Counter.ssx       # Counter component (.ssx)
│   ├── index.sjs         # Entry point (.sjs)
│   └── styles.ss         # Application styles (.ss)
├── skara.config.js       # Skara configuration
├── package.json
└── index.html`;

  const steps = [
    {
      number: 1,
      title: "Create New App",
      command: "npx create-skara-app my-app",
      color: "bg-ancient-teal"
    },
    {
      number: 2,
      title: "Start Development",
      command: "cd my-app && npm run dev",
      color: "bg-ancient-amber"
    },
    {
      number: 3,
      title: "Build for Production",
      command: "npm run build",
      color: "bg-stone-600"
    }
  ];

  return (
    <section id="docs" className="py-20 bg-stone-50 stone-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-semibold text-stone-900 mb-6">Getting Started</h2>
          <p className="text-xl text-stone-600">Create Skara.js apps with no build configuration</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            {steps.map((step) => (
              <Card key={step.number} className="feature-card border-0">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-8 h-8 ${step.color} rounded-full flex items-center justify-center text-white font-bold text-sm mr-3`}>
                      {step.number}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-stone-900">{step.title}</h3>
                  </div>
                  <div className="code-block rounded-lg p-4">
                    <SyntaxHighlighter language="bash" code={step.command} />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div>
            <h3 className="font-display text-2xl font-semibold text-stone-900 mb-6">Project Structure</h3>
            <Card className="feature-card border-0">
              <CardContent className="p-6">
                <div className="code-block rounded-lg p-6">
                  <SyntaxHighlighter language="text" code={projectStructure} />
                </div>
              </CardContent>
            </Card>
            
            <div className="mt-6 space-y-4">
              <div className="p-6 bg-ancient-teal/5 rounded-xl border border-ancient-teal/20">
                <h4 className="font-semibold text-stone-900 mb-2 flex items-center">
                  💡 <span className="ml-2">Pro Tip</span>
                </h4>
                <p className="text-stone-700">
                  Full ecosystem: skara-js v13.0.0, create-skara-app v1.0.1, skara-dev-server v4.0.0. 
                  Mature, stable framework with TypeScript support and modern tooling.
                </p>
              </div>
              
              <div className="p-6 bg-ancient-amber/5 rounded-xl border border-ancient-amber/20">
                <h4 className="font-semibold text-stone-900 mb-2 flex items-center">
                  ⚠️ <span className="ml-2">Troubleshooting</span>
                </h4>
                <p className="text-stone-700">
                  If you see ENOENT errors for .ss files in the console but your styles are working in the browser, 
                  that's a known false alarm. Your styles are loading correctly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
