import { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface PromptInputProps {
  onGenerate: (prompt: string) => void;
  isLoading: boolean;
}

const EXAMPLE_PROMPTS = [
  "Looking for a mid-level backend developer with strong Python, SQL, and problem-solving skills",
  "Hiring a senior React developer with TypeScript experience for our frontend team",
  "Need an intern with basic JavaScript and data structures knowledge",
  "Seeking a junior full-stack developer proficient in Node.js and SQL",
];

export function PromptInput({ onGenerate, isLoading }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');

  const handleGenerate = () => {
    if (prompt.trim()) {
      onGenerate(prompt.trim());
    }
  };

  const handleExampleClick = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your ideal candidate (e.g., 'Looking for a mid-level backend developer with Python, SQL, and problem-solving skills')..."
          className="min-h-[120px] resize-none bg-card border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
        <div className="absolute bottom-3 right-3">
          <Button 
            onClick={handleGenerate}
            disabled={!prompt.trim() || isLoading}
            className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2"
          >
            {isLoading ? (
              <>
                <Sparkles className="w-4 h-4 animate-pulse" />
                Generating...
              </>
            ) : (
              <>
                Generate Assessment
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </div>
      
      <div className="space-y-2">
        <p className="text-xs text-muted-foreground">Try an example:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((example, index) => (
            <button
              key={index}
              onClick={() => handleExampleClick(example)}
              className="px-3 py-1.5 text-xs rounded-full border border-border bg-secondary/50 text-secondary-foreground hover:bg-secondary hover:border-primary/50 transition-all"
            >
              {example.length > 50 ? example.substring(0, 50) + '...' : example}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
