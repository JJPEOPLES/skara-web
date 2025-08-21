import SyntaxHighlighter from "@/components/ui/syntax-highlighter";

export default function CodeExamplesSection() {
  const counterExample = `// Counter.ssx
import { h, createState } from 'skara-js';

export function Counter(props) {
  const count = createState(0);
  
  return h('div', { className: 'counter' },
    h('span', null, count.get()),
    h('button', { 
      onClick: () => count.set(count.get() + 1) 
    }, '+'),
    h('button', { 
      onClick: () => count.set(count.get() - 1) 
    }, '-')
  );
}`;

  const appExample = `// App.ssx
import { h } from 'skara-js';
import { Counter } from './Counter.ssx';

export function App() {
  return h('div', { className: 'app' },
    h('h1', null, 'Welcome to Skara.js'),
    h('p', null, 'Ancient simplicity, modern power'),
    h(Counter),
    h(Counter),
    h(Counter)
  );
}`;

  const entryExample = `// index.sjs
import { mount } from 'skara-js';
import { App } from './App.ssx';

const container = document.getElementById('root');
mount(() => App(), container);`;

  return (
    <section id="examples" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-semibold text-stone-900 mb-6">See It In Action</h2>
          <p className="text-xl text-stone-600">Simple examples that showcase the power of skara-js</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <h3 className="font-display text-2xl font-semibold text-stone-900 mb-4">Counter Component</h3>
            <div className="code-block rounded-xl p-6 mb-6">
              <SyntaxHighlighter language="javascript" code={counterExample} />
            </div>
          </div>
          
          <div>
            <h3 className="font-display text-2xl font-semibold text-stone-900 mb-4">App Component</h3>
            <div className="code-block rounded-xl p-6 mb-6">
              <SyntaxHighlighter language="javascript" code={appExample} />
            </div>
          </div>
        </div>
        
        <div className="mt-12">
          <h3 className="font-display text-2xl font-semibold text-stone-900 mb-4">Entry Point</h3>
          <div className="code-block rounded-xl p-6">
            <SyntaxHighlighter language="javascript" code={entryExample} />
          </div>
        </div>
      </div>
    </section>
  );
}
