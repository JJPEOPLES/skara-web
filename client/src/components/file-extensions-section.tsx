import { Card, CardContent } from "@/components/ui/card";
import SyntaxHighlighter from "@/components/ui/syntax-highlighter";

export default function FileExtensionsSection() {
  const sjsExample = `// skara.js
export function h(tag, props, ...children) { 
  /* ... */ 
}`;

  const ssxExample = `// Counter.ssx
export function Counter(props) {
  const count = createState(0);
  return h('div', null, count.get());
}`;

  const ssExample = `/* styles.ss */
.counter {
  background: white;
  padding: 1rem;
  border-radius: 8px;
}`;

  const extensions = [
    {
      ext: ".sjs",
      title: "Skara JavaScript",
      description: "Runtime files written in standard JavaScript. Core framework logic processed as regular JS files.",
      example: sjsExample,
      language: "javascript",
      color: "text-ancient-teal"
    },
    {
      ext: ".ssx",
      title: "Skara Script JSX",
      description: "Component files using JSX-like syntax with the h() function. Compiled like .tsx but uses Skara's runtime.",
      example: ssxExample,
      language: "javascript",
      color: "text-ancient-amber"
    },
    {
      ext: ".ss",
      title: "Skara Stylesheets",
      description: "Stylesheet files processed exactly like CSS files. Use for component and application styling.",
      example: ssExample,
      language: "css",
      color: "text-stone-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-semibold text-stone-900 mb-6">File Extensions</h2>
          <p className="text-xl text-stone-600">Organized development with custom extensions</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {extensions.map((ext, index) => (
            <Card key={index} className="feature-card border-0 text-center">
              <CardContent className="p-8">
                <div className={`w-16 h-16 ${ext.color.replace('text-', 'bg-')}/10 rounded-xl flex items-center justify-center mx-auto mb-6`}>
                  <span className={`font-mono font-bold ${ext.color}`}>{ext.ext}</span>
                </div>
                <h3 className="font-display text-xl font-semibold text-stone-900 mb-3">{ext.title}</h3>
                <p className="text-stone-700 mb-4">{ext.description}</p>
                <div className="code-block rounded-lg p-4 text-left">
                  <SyntaxHighlighter language={ext.language} code={ext.example} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
