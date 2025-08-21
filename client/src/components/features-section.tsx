import { Card, CardContent } from "@/components/ui/card";
import { Zap, RotateCcw, Code, CheckCircle, Beaker, BookOpen } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Tiny Runtime",
      description: "Minimal core with maximum functionality. 13 major versions of refinement and optimization.",
      color: "text-ancient-teal"
    },
    {
      icon: RotateCcw,
      title: "Reactive State",
      description: "Simple createState() API with automatic subscriptions and efficient updates.",
      color: "text-ancient-amber"
    },
    {
      icon: Code,
      title: "Custom Extensions",
      description: ".ssx, .sjs, and .ss files for organized development with modern tooling support.",
      color: "text-stone-600"
    },
    {
      icon: CheckCircle,
      title: "Virtual DOM",
      description: "Efficient diffing and rendering with automatic optimization for better performance.",
      color: "text-ancient-teal"
    },
    {
      icon: Beaker,
      title: "Custom Dev Server",
      description: "skara-dev-server v4.0.0 with esbuild, PostCSS, and Tailwind CSS integration built-in.",
      color: "text-ancient-amber"
    },
    {
      icon: BookOpen,
      title: "Clean API",
      description: "Intuitive, well-documented API that feels natural and scales with your project.",
      color: "text-stone-600"
    }
  ];

  return (
    <section className="py-20 bg-stone-50 stone-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-semibold text-stone-900 mb-6">Framework Features</h2>
          <p className="text-xl text-stone-600">Everything you need, nothing you don't</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="feature-card border-0 text-center">
              <CardContent className="p-8">
                <div className={`w-16 h-16 ${feature.color.replace('text-', 'bg-')}/10 rounded-xl flex items-center justify-center mx-auto mb-6`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="font-display text-xl font-semibold text-stone-900 mb-3">{feature.title}</h3>
                <p className="text-stone-700">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
