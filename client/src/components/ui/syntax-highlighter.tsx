import { useEffect, useState } from "react";

interface SyntaxHighlighterProps {
  language: string;
  code: string;
}

export default function SyntaxHighlighter({ language, code }: SyntaxHighlighterProps) {
  const [highlightedCode, setHighlightedCode] = useState<string>(code);

  useEffect(() => {
    // Simple syntax highlighting for JavaScript
    if (language === "javascript") {
      let highlighted = code
        .replace(/\b(import|export|function|const|let|var|return|if|else|for|while|class|extends|async|await|try|catch|finally)\b/g, 
          '<span style="color: #C792EA;">$1</span>')
        .replace(/\b(true|false|null|undefined)\b/g, 
          '<span style="color: #FF5370;">$1</span>')
        .replace(/('.*?'|".*?")/g, 
          '<span style="color: #C3E88D;">$1</span>')
        .replace(/\/\/.*$/gm, 
          '<span style="color: #546E7A;">$&</span>')
        .replace(/\b(\d+)\b/g, 
          '<span style="color: #F78C6C;">$1</span>')
        .replace(/\b(h|createState|mount)\b/g, 
          '<span style="color: #82AAFF;">$1</span>');
      setHighlightedCode(highlighted);
    } else if (language === "css") {
      let highlighted = code
        .replace(/\b(background|padding|border-radius|color|margin|width|height|display|position|top|left|right|bottom)\b/g, 
          '<span style="color: #C792EA;">$1</span>')
        .replace(/(\.[a-zA-Z-_]+)/g, 
          '<span style="color: #FFCB6B;">$1</span>')
        .replace(/(#[a-fA-F0-9]{3,6})/g, 
          '<span style="color: #C3E88D;">$1</span>')
        .replace(/\/\*[\s\S]*?\*\//g, 
          '<span style="color: #546E7A;">$&</span>');
      setHighlightedCode(highlighted);
    } else if (language === "bash") {
      let highlighted = code
        .replace(/\b(npm|yarn|git|cd|ls|mkdir|rm|cp|mv)\b/g, 
          '<span style="color: #C792EA;">$1</span>')
        .replace(/\b(install|build|dev|start|run)\b/g, 
          '<span style="color: #82AAFF;">$1</span>');
      setHighlightedCode(highlighted);
    } else {
      setHighlightedCode(code);
    }
  }, [code, language]);

  return (
    <pre className="text-sm text-stone-100 overflow-x-auto">
      <code 
        dangerouslySetInnerHTML={{ __html: highlightedCode }}
        data-testid={`code-${language}`}
      />
    </pre>
  );
}
