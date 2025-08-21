import Navigation from "@/components/navigation";
import Footer from "@/components/footer";
import ContactForm from "@/components/contact-form";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, MapPin, Zap } from "lucide-react";

export default function About() {
  return (
    <div className="font-body text-stone-800 bg-stone-50 antialiased min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-16 pb-12 hero-gradient stone-pattern relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')] bg-cover bg-center" />
        </div>
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <Button 
            variant="ghost" 
            className="mb-6"
            onClick={() => window.history.back()}
            data-testid="button-back"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <Badge variant="secondary" className="inline-flex items-center px-4 py-2 mb-6 text-sm">
            🏛️ <span className="ml-2">The Origin Story</span>
          </Badge>
          
          <h1 className="font-display text-4xl lg:text-5xl font-semibold text-stone-900 leading-tight mb-6">
            The Legend of <span className="text-ancient-teal">skara-js</span>
          </h1>
          
          <p className="text-xl text-stone-700 leading-relaxed">
            How a framework was born in a single day and jumped straight to version 13.0.0
          </p>
        </div>
      </section>

      {/* Story Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Timeline */}
          <div className="mb-16">
            <h2 className="font-display text-3xl font-semibold text-stone-900 mb-8 text-center">The Archaeological Timeline</h2>
            
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-ancient-teal to-ancient-amber"></div>
              
              <div className="space-y-12">
                {/* 3200 BCE */}
                <div className="relative flex items-center">
                  <div className="flex-1 pr-8 text-right">
                    <Card className="feature-card border-0 mr-4">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-end mb-2">
                          <MapPin className="w-5 h-5 text-ancient-teal mr-2" />
                          <span className="font-semibold text-stone-900">3200 BCE</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-stone-900 mb-2">Skara Brae Built</h3>
                        <p className="text-stone-700">
                          Ancient Neolithic settlement constructed in the Orkney Islands. Built in a midden (rubbish heap), 
                          it would become the most perfectly preserved Neolithic village in Europe.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-8 h-8 bg-ancient-teal rounded-full border-4 border-white z-10"></div>
                  <div className="flex-1 pl-8"></div>
                </div>

                {/* Storm */}
                <div className="relative flex items-center">
                  <div className="flex-1 pr-8"></div>
                  <div className="w-8 h-8 bg-stone-600 rounded-full border-4 border-white z-10"></div>
                  <div className="flex-1 pl-8">
                    <Card className="feature-card border-0 ml-4">
                      <CardContent className="p-6">
                        <div className="flex items-center mb-2">
                          <span className="font-semibold text-stone-900">~2500 BCE</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-stone-900 mb-2">The Great Storm</h3>
                        <p className="text-stone-700">
                          A massive storm buries Skara Brae under sand dunes, preserving it perfectly for millennia. 
                          The village disappears from memory, hidden beneath the earth.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Discovery */}
                <div className="relative flex items-center">
                  <div className="flex-1 pr-8 text-right">
                    <Card className="feature-card border-0 mr-4">
                      <CardContent className="p-6">
                        <div className="flex items-center justify-end mb-2">
                          <Calendar className="w-5 h-5 text-ancient-amber mr-2" />
                          <span className="font-semibold text-stone-900">1850 CE</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-stone-900 mb-2">Rediscovered</h3>
                        <p className="text-stone-700">
                          Another great storm strips away the sand, revealing the perfectly preserved village. 
                          Archaeologists are amazed by its completeness and sophistication.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="w-8 h-8 bg-ancient-amber rounded-full border-4 border-white z-10"></div>
                  <div className="flex-1 pl-8"></div>
                </div>

                {/* 2025 */}
                <div className="relative flex items-center">
                  <div className="flex-1 pr-8"></div>
                  <div className="w-8 h-8 bg-gradient-to-r from-ancient-teal to-ancient-amber rounded-full border-4 border-white z-10"></div>
                  <div className="flex-1 pl-8">
                    <Card className="feature-card border-0 ml-4 ring-2 ring-ancient-teal/20">
                      <CardContent className="p-6">
                        <div className="flex items-center mb-2">
                          <Zap className="w-5 h-5 text-ancient-teal mr-2" />
                          <span className="font-semibold text-stone-900">January 21, 2025</span>
                        </div>
                        <h3 className="font-display text-xl font-semibold text-stone-900 mb-2">skara-js Born</h3>
                        <p className="text-stone-700">
                          Prime (JJPEOPLES) creates skara-js in a single day, channeling the ancient wisdom of Skara Brae. 
                          Like the archaeological discovery, it emerges fully formed and sophisticated.
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* The Story */}
          <div className="prose prose-lg prose-stone max-w-none">
            <Card className="feature-card border-0 mb-8">
              <CardContent className="p-8">
                <h2 className="font-display text-2xl font-semibold text-stone-900 mb-6">The Day of Creation</h2>
                <div className="space-y-6 text-stone-700 leading-relaxed">
                  <p>
                    On a cold January morning in 2025, Prime sat down with nothing but an idea and the weight of 5,000 years of history. 
                    Inspired by the ancient settlement of Skara Brae—a village built in a rubbish heap that became the most perfectly 
                    preserved Neolithic site in Europe—he began to code.
                  </p>
                  
                  <p>
                    Like the ancient builders who took discarded materials and created something timeless, Prime gathered the 
                    scattered complexity of modern JavaScript frameworks and began to simplify. React's component model, 
                    Vue's reactivity, Svelte's efficiency—all the "waste" of over-engineered solutions.
                  </p>
                  
                  <p>
                    But here's where the legend gets interesting. Most frameworks start at v0.1.0, maybe v1.0.0 if they're feeling 
                    confident. Prime? He went straight to <strong>v13.0.0</strong>. Why? Because ancient wisdom deserves ancient version numbers.
                  </p>
                  
                  <blockquote className="border-l-4 border-ancient-teal pl-6 py-4 bg-ancient-teal/5 rounded-r-lg my-8">
                    <p className="text-stone-800 italic mb-2">
                      "If Skara Brae can be 5,000 years old and still teach us about architecture, 
                      then skara-js can be version 13 on day one and still teach us about simplicity."
                    </p>
                    <footer className="text-stone-600 text-sm">
                      — Prime, Creator of skara-js
                    </footer>
                  </blockquote>
                  
                  <p>
                    In a single day, he built not just a framework, but an entire ecosystem: <code>skara-js</code> v13.0.0 for the core, 
                    <code>create-skara-app</code> v1.0.1 for scaffolding, and <code>skara-dev-server</code> v4.0.0 for development. 
                    Three packages, perfectly integrated, as if they'd been evolving together for years.
                  </p>
                  
                  <p>
                    The parallels are uncanny. Just as Skara Brae was discovered fully formed, with sophisticated furniture, 
                    drainage systems, and architectural innovations that seemed impossible for its time, skara-js emerged 
                    with custom file extensions (.ssx, .sjs, .ss), built-in TypeScript support, and a development server 
                    powered by esbuild and PostCSS.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="feature-card border-0 mb-8">
              <CardContent className="p-8">
                <h2 className="font-display text-2xl font-semibold text-stone-900 mb-6">The Philosophy Lives On</h2>
                <div className="space-y-6 text-stone-700 leading-relaxed">
                  <p>
                    Today, skara-js stands as proof that simplicity and sophistication aren't opposites—they're partners. 
                    Like the ancient stone houses that still stand while empires have fallen, the framework's clean API 
                    and minimal runtime promise to outlast the JavaScript fashion cycles.
                  </p>
                  
                  <p>
                    And somewhere in the Orkney Islands, the wind still blows over Skara Brae, carrying with it the wisdom 
                    that the best solutions often come from the humblest beginnings. A rubbish heap became a wonder. 
                    A single day became a framework legacy.
                  </p>
                  
                  <p>
                    Version 13.0.0 wasn't just a number—it was a statement. Ancient simplicity, modern power. 
                    That's the skara-js way.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="mt-16">
            <ContactForm />
          </div>

          {/* Credits */}
          <div className="text-center mt-16">
            <Card className="feature-card border-0 inline-block">
              <CardContent className="p-8">
                <h3 className="font-display text-xl font-semibold text-stone-900 mb-4">Meet the Creator</h3>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-stone-600 to-stone-700 rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-xl">P</span>
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-stone-900">Prime</p>
                    <p className="text-stone-600 text-sm">aka JJPEOPLES</p>
                    <a 
                      href="https://github.com/JJPEOPLES" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-ancient-teal hover:underline text-sm"
                      data-testid="link-creator-about"
                    >
                      github.com/JJPEOPLES
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}