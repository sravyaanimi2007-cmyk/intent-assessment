import { ParsedIntent } from '@/lib/types';
import { User, Briefcase, Code, Settings2 } from 'lucide-react';

interface IntentDisplayProps {
  intent: ParsedIntent;
}

export function IntentDisplay({ intent }: IntentDisplayProps) {
  return (
    <div className="p-5 rounded-lg border border-border bg-card animate-fade-in">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
        Parsed Intent
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-md bg-primary/10">
            <Briefcase className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Role</p>
            <p className="font-medium text-foreground">{intent.role}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-md bg-primary/10">
            <User className="w-4 h-4 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Seniority</p>
            <p className="font-medium text-foreground">{intent.seniority}</p>
          </div>
        </div>
        
        <div className="flex items-start gap-3 col-span-2">
          <div className="p-2 rounded-md bg-primary/10">
            <Code className="w-4 h-4 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-1">Required Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {intent.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 py-0.5 text-xs rounded-md bg-primary/20 text-primary font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        {Object.keys(intent.constraints).length > 0 && (
          <div className="flex items-start gap-3 col-span-2">
            <div className="p-2 rounded-md bg-primary/10">
              <Settings2 className="w-4 h-4 text-primary" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Constraints</p>
              <div className="flex flex-wrap gap-2 text-sm text-foreground">
                {intent.constraints.maxTime && (
                  <span>Max Time: {intent.constraints.maxTime}min</span>
                )}
                {intent.constraints.proctoring !== undefined && (
                  <span>Proctoring: {intent.constraints.proctoring ? 'Yes' : 'No'}</span>
                )}
                {intent.constraints.languagePreference && (
                  <span>Language: {intent.constraints.languagePreference}</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
