import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import SyntaxHighlighter from "@/components/ui/syntax-highlighter";
import { Link } from "wouter";

export default function HeroSection() {
  const codeExample = `import { h, createState } from 'skara-js'

const count = createState(0)
return h('div', null, count.get())`;

  const scrollToGettingStarted = () => {
    const element = document.getElementById('docs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="pt-16 min-h-screen hero-gradient stone-pattern relative overflow-hidden">
      {/* Background texture overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')] bg-cover bg-center" />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Badge variant="secondary" className="inline-flex items-center px-4 py-2 mb-6 text-sm">
              🏛️ <span className="ml-2">v13.0.0 - Mature & Battle-tested like Skara Brae</span>
            </Badge>
            
            <h1 className="font-display text-5xl lg:text-6xl font-semibold text-stone-900 leading-tight mb-6">
              Ancient Simplicity,<br />
              <span className="text-ancient-teal">Modern Power</span>
            </h1>
            
            <p className="text-xl text-stone-700 leading-relaxed mb-8">
              A tiny front-end JavaScript framework that takes the discarded complexity of modern frameworks, 
              buries it under a clean API, and emerges as something timeless and beautiful.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                asChild
                size="lg"
                className="bg-ancient-teal text-white hover:bg-ancient-teal/90 transform hover:scale-105 transition-all"
                data-testid="button-try-playground"
              >
                <Link href="/playground">
                  🏛️ Try Playground
                </Link>
              </Button>
              <Button 
                size="lg"
                onClick={scrollToGettingStarted}
                className="bg-stone-900 text-white hover:bg-stone-800 transform hover:scale-105 transition-all"
                data-testid="button-get-started"
              >
                Get Started
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                asChild
                className="border-stone-300 text-stone-700 hover:bg-stone-100"
                data-testid="button-view-github"
              >
                <a href="https://github.com/skara-js/skara" target="_blank" rel="noopener noreferrer">
                  View on GitHub
                </a>
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-[url('https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600')] bg-cover bg-center rounded-xl shadow-2xl h-[400px] w-full" />
            
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-sm">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>
              <SyntaxHighlighter language="javascript" code={codeExample} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
