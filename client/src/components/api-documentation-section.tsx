import { Card, CardContent } from "@/components/ui/card";
import SyntaxHighlighter from "@/components/ui/syntax-highlighter";

export default function ApiDocumentationSection() {
  const hExample = `// Create elements
h('div', { className: 'container' }, 'Hello World')

// Create components
h(MyComponent, { prop: 'value' })

// Nested elements
h('div', null,
  h('h1', null, 'Title'),
  h('p', null, 'Content')
)`;

  const createStateExample = `const count = createState(0);

// Get current value
console.log(count.get()); // 0

// Set new value (triggers re-render)
count.set(5);

// Subscribe to changes
const unsubscribe = count.subscribe(newValue => {
  console.log('Count changed to:', newValue);
});`;

  const mountExample = `import { mount } from 'skara-js';
import { App } from './App.ssx';

const container = document.getElementById('root');
mount(() => App(), container);`;

  return (
    <section id="api" className="py-20 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-semibold text-stone-900 mb-6">Core API</h2>
          <p className="text-xl text-stone-600">Three simple functions to build anything</p>
        </div>
        
        <div className="space-y-12">
          <Card className="feature-card border-0">
            <CardContent className="p-8">
              <h3 className="font-display text-2xl font-semibold text-stone-900 mb-4">h(tag, props, ...children)</h3>
              <p className="text-stone-700 mb-6">Creates virtual DOM nodes (similar to React.createElement).</p>
              <div className="code-block rounded-xl p-6">
                <SyntaxHighlighter language="javascript" code={hExample} />
              </div>
            </CardContent>
          </Card>
          
          <Card className="feature-card border-0">
            <CardContent className="p-8">
              <h3 className="font-display text-2xl font-semibold text-stone-900 mb-4">createState(initialValue)</h3>
              <p className="text-stone-700 mb-6">Creates reactive state with get/set/subscribe methods.</p>
              <div className="code-block rounded-xl p-6">
                <SyntaxHighlighter language="javascript" code={createStateExample} />
              </div>
            </CardContent>
          </Card>
          
          <Card className="feature-card border-0">
            <CardContent className="p-8">
              <h3 className="font-display text-2xl font-semibold text-stone-900 mb-4">mount(componentFn, container)</h3>
              <p className="text-stone-700 mb-6">Mounts a component tree into a DOM container with automatic diffing.</p>
              <div className="code-block rounded-xl p-6">
                <SyntaxHighlighter language="javascript" code={mountExample} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
