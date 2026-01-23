import { ValidationSummary as Summary } from '@/lib/types';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';

interface ValidationSummaryProps {
  summary: Summary;
}

export function ValidationSummary({ summary }: ValidationSummaryProps) {
  const allPassed = summary.time_within_limit && summary.skill_coverage_complete && summary.difficulty_balanced;
  
  const validations = [
    {
      key: 'time',
      label: 'Time Within Limit',
      description: 'Total question time fits the assessment duration',
      passed: summary.time_within_limit,
    },
    {
      key: 'skills',
      label: 'Skill Coverage Complete',
      description: 'All required skills have associated questions',
      passed: summary.skill_coverage_complete,
    },
    {
      key: 'difficulty',
      label: 'Difficulty Balanced',
      description: 'Question difficulty matches seniority level',
      passed: summary.difficulty_balanced,
    },
  ];

  return (
    <div className={`p-5 rounded-lg border animate-fade-in ${
      allPassed 
        ? 'border-success/30 bg-success/5' 
        : 'border-warning/30 bg-warning/5'
    }`}>
      <div className="flex items-center gap-2 mb-4">
        {allPassed ? (
          <CheckCircle2 className="w-5 h-5 text-success" />
        ) : (
          <AlertTriangle className="w-5 h-5 text-warning" />
        )}
        <h3 className="text-sm font-semibold text-foreground">
          {allPassed ? 'All Validations Passed' : 'Validation Issues Detected'}
        </h3>
      </div>
      
      <div className="space-y-3">
        {validations.map((validation) => (
          <div key={validation.key} className="flex items-start gap-3">
            {validation.passed ? (
              <CheckCircle2 className="w-4 h-4 text-success mt-0.5" />
            ) : (
              <XCircle className="w-4 h-4 text-destructive mt-0.5" />
            )}
            <div>
              <p className={`text-sm font-medium ${
                validation.passed ? 'text-foreground' : 'text-destructive'
              }`}>
                {validation.label}
              </p>
              <p className="text-xs text-muted-foreground">
                {validation.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
