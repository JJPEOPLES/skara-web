import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import SkaraPlayground from "@/components/skara-playground";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Github, Download } from "lucide-react";
import { Link } from "wouter";

export default function Playground() {
  return (
    <div className="font-body text-stone-800 bg-stone-50 antialiased min-h-screen">
      <Navigation />
      
      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-br from-stone-100 to-amber-50/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Link href="/">
              <Button 
                variant="ghost" 
                className="mb-6 text-stone-600 hover:text-stone-900"
                data-testid="button-back-home"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            
            <h1 className="font-display text-5xl md:text-6xl font-bold text-stone-900 mb-6">
              🏛️ Interactive Playground
            </h1>
            <p className="text-xl text-stone-700 leading-relaxed max-w-3xl mx-auto mb-8">
              Experience the power of skara-js right in your browser. Build, edit, and run 
              real applications with our interactive code playground.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Card className="feature-card border-0 bg-white/80">
                <CardContent className="p-4 text-center">
                  <h4 className="font-semibold text-stone-900 mb-2">⚡ Instant Compilation</h4>
                  <p className="text-stone-600 text-sm">Code transforms in real-time</p>
                </CardContent>
              </Card>
              <Card className="feature-card border-0 bg-white/80">
                <CardContent className="p-4 text-center">
                  <h4 className="font-semibold text-stone-900 mb-2">🎨 Live Preview</h4>
                  <p className="text-stone-600 text-sm">See changes immediately</p>
                </CardContent>
              </Card>
              <Card className="feature-card border-0 bg-white/80">
                <CardContent className="p-4 text-center">
                  <h4 className="font-semibold text-stone-900 mb-2">💾 Download Ready</h4>
                  <p className="text-stone-600 text-sm">Export for local development</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Playground */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <SkaraPlayground />
        </div>
      </section>

      {/* Getting Started */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-stone-900 mb-12 text-center">
              Ready to Build Locally? 
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="feature-card border-0">
                <CardContent className="p-8">
                  <h3 className="font-display text-xl font-semibold text-stone-900 mb-4">
                    🚀 Quick Start
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-stone-900 text-green-400 p-4 rounded-lg font-mono text-sm">
                      <div className="text-stone-400"># Install create-skara-app</div>
                      <div>npm install -g create-skara-app@1.0.1</div>
                      <div className="mt-2 text-stone-400"># Create new project</div>
                      <div>create-skara-app my-app</div>
                      <div className="mt-2 text-stone-400"># Start development</div>
                      <div>cd my-app && npm start</div>
                    </div>
                    <p className="text-stone-600 text-sm">
                      Get up and running with skara-js in seconds using our official CLI tool.
                    </p>
                  </div>
                </CardContent>
              </Card>

              <Card className="feature-card border-0">
                <CardContent className="p-8">
                  <h3 className="font-display text-xl font-semibold text-stone-900 mb-4">
                    📚 Learn More
                  </h3>
                  <div className="space-y-4">
                    <div className="flex flex-col gap-3">
                      <a 
                        href="https://github.com/skara-js/skara" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-ancient-teal hover:underline"
                        data-testid="link-github-playground"
                      >
                        <Github className="w-4 h-4" />
                        GitHub Repository
                      </a>
                      <Link href="/about">
                        <Button 
                          variant="ghost" 
                          className="text-ancient-teal hover:bg-ancient-teal/10 justify-start p-0 h-auto"
                          data-testid="link-about-playground"
                        >
                          📖 Framework Documentation
                        </Button>
                      </Link>
                      <Link href="/">
                        <Button 
                          variant="ghost" 
                          className="text-ancient-teal hover:bg-ancient-teal/10 justify-start p-0 h-auto"
                          data-testid="link-home-playground"
                        >
                          🏛️ Main Website
                        </Button>
                      </Link>
                    </div>
                    <p className="text-stone-600 text-sm">
                      Explore the full ecosystem and join our growing community of developers.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="text-center mt-12">
              <Card className="feature-card border-0 bg-gradient-to-r from-ancient-teal/5 to-amber-500/5">
                <CardContent className="p-8">
                  <h3 className="font-display text-2xl font-semibold text-stone-900 mb-4">
                    Built something awesome? 
                  </h3>
                  <p className="text-stone-700 mb-6 max-w-2xl mx-auto">
                    Share your skara-js creations with the community! Download your playground 
                    project and deploy it anywhere.
                  </p>
                  <div className="flex gap-4 justify-center flex-wrap">
                    <Button 
                      className="bg-ancient-teal text-white hover:bg-ancient-teal/90"
                      data-testid="button-download-sample"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Sample Project
                    </Button>
                    <Link href="/about">
                      <Button 
                        variant="outline" 
                        className="border-stone-300 text-stone-700 hover:bg-stone-100"
                        data-testid="button-contact-playground"
                      >
                        Share Your Project
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}