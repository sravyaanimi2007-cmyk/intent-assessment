import { AssessmentOutput } from '@/lib/types';
import { Copy, Check, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface JsonOutputProps {
  output: AssessmentOutput;
}

export function JsonOutput({ output }: JsonOutputProps) {
  const [copied, setCopied] = useState(false);
  
  const jsonString = JSON.stringify(output, null, 2);
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `assessment-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-lg border border-border bg-card overflow-hidden animate-fade-in">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-secondary/30">
        <h3 className="text-sm font-semibold text-foreground">JSON Output</h3>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleCopy}
            className="h-8 text-xs gap-1.5"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-success" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownload}
            className="h-8 text-xs gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            Download
          </Button>
        </div>
      </div>
      
      <pre className="p-4 text-xs font-mono text-foreground overflow-auto max-h-[400px] leading-relaxed">
        <code>{jsonString}</code>
      </pre>
    </div>
  );
}
