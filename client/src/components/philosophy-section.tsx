import { Card, CardContent } from "@/components/ui/card";

export default function PhilosophySection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-semibold text-stone-900 mb-6">The Philosophy</h2>
          <p className="text-xl text-stone-600 max-w-3xl mx-auto">
            Just like Skara Brae - built in a rubbish heap and reburied in sand, only to emerge as the most perfectly preserved Neolithic settlement
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-[url('https://pixabay.com/get/gf1e84fdddb5e908b1724c04a345d17109fa180c4f94248492ed43d3ffb6fb7877758250c8a0a4a52b6421e376d93fc8dbabbf75da65cc22b4ff5858ac4c7b229_1280.jpg')] bg-cover bg-center rounded-xl shadow-lg h-[400px] w-full" />
          </div>
          <div className="space-y-6">
            <Card className="feature-card border-0">
              <CardContent className="p-6">
                <h3 className="font-display text-2xl font-semibold text-stone-900 mb-3">Built from Simplicity</h3>
              <p className="text-stone-700">
                  skara-js takes the complexity and "waste" from modern frameworks, strips away unnecessary layers, 
                  and reveals the essential patterns of reactive web development.
                </p>
              </CardContent>
            </Card>
            
            <Card className="feature-card border-0">
              <CardContent className="p-6">
                <h3 className="font-display text-2xl font-semibold text-stone-900 mb-3">Preserved for Eternity</h3>
                <p className="text-stone-700">
                  Like the ancient settlement hidden and preserved until the right moment to be rediscovered, 
                  our API remains stable and timeless across changing web development landscapes.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
