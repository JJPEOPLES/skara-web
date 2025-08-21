import { Github, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-stone-400 to-stone-500 rounded-lg flex items-center justify-center">
                <span className="text-stone-900 font-bold text-sm">S</span>
              </div>
              <span className="font-display font-semibold text-xl">skara-js</span>
            </div>
            <p className="text-stone-400 mb-4">
              Ancient simplicity meets modern web development. Built for developers who value clarity and performance.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://github.com/skara-js/skara" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white transition-colors"
                data-testid="link-github-footer"
              >
                <Github className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-stone-400 hover:text-white transition-colors"
                data-testid="link-twitter-footer"
              >
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Documentation</h3>
            <ul className="space-y-2">
              <li><a href="#docs" className="text-stone-400 hover:text-white transition-colors" data-testid="link-getting-started">Getting Started</a></li>
              <li><a href="#api" className="text-stone-400 hover:text-white transition-colors" data-testid="link-api-reference">API Reference</a></li>
              <li><a href="#examples" className="text-stone-400 hover:text-white transition-colors" data-testid="link-examples">Examples</a></li>
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors" data-testid="link-migration-guide">Migration Guide</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">Community</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors" data-testid="link-github-discussions">GitHub Discussions</a></li>
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors" data-testid="link-discord">Discord Server</a></li>
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors" data-testid="link-contributing">Contributing</a></li>
              <li><a href="#" className="text-stone-400 hover:text-white transition-colors" data-testid="link-code-of-conduct">Code of Conduct</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold text-white mb-4">About</h3>
            <div className="space-y-3">
              <p className="text-stone-400 text-sm leading-relaxed">
                Created by <strong className="text-white">Prime</strong> (aka JJPEOPLES)
              </p>
              <a 
                href="https://github.com/JJPEOPLES" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-ancient-teal hover:text-white transition-colors text-sm block"
                data-testid="link-creator-github"
              >
                → Check out my main GitHub
              </a>
              <div className="p-3 bg-stone-800 rounded-lg mt-4">
                <p className="text-stone-300 text-xs">
                  😂 <strong>Fun fact:</strong> Made skara-js today in 2025 and jumped straight to v13.0.0. 
                  Ancient frameworks deserve ancient version numbers!
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-stone-800 mt-12 pt-8 text-center">
          <p className="text-stone-400">
            © 2024 skara-js. Built something ancient, make it modern. MIT License.
          </p>
          <p className="text-stone-500 text-sm mt-2">
            Named after Skara Brae, the 5,000-year-old Neolithic settlement in Scotland's Orkney Islands.
          </p>
        </div>
      </div>
    </footer>
  );
}
