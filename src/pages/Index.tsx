import { useState, useCallback } from 'react';
import { AssessmentOutput, Question, Difficulty, AssessmentSettings } from '@/lib/types';
import { parseIntent } from '@/lib/intentParser';
import { selectQuestions } from '@/lib/questionSelector';
import { generateSettings, validateAssessment } from '@/lib/assessmentGenerator';

import { PromptInput } from '@/components/PromptInput';
import { IntentDisplay } from '@/components/IntentDisplay';
import { QuestionCard } from '@/components/QuestionCard';
import { AssessmentSettings as AssessmentSettingsPanel } from '@/components/AssessmentSettingsPanel';
import { ValidationSummary } from '@/components/ValidationSummary';
import { JsonOutput } from '@/components/JsonOutput';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Zap, FileJson, ListChecks } from 'lucide-react';

const Index = () => {
  const [output, setOutput] = useState<AssessmentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('visual');

  const generateAssessment = useCallback((prompt: string) => {
    setIsLoading(true);
    
    // Simulate processing time for better UX
    setTimeout(() => {
      const parsedIntent = parseIntent(prompt);
      const questions = selectQuestions(parsedIntent);
      const settings = generateSettings(parsedIntent, questions);
      const validation = validateAssessment(parsedIntent, settings, questions);
      
      setOutput({
        parsed_intent: parsedIntent,
        assessment_settings: settings,
        questions,
        validation_summary: validation,
      });
      
      setIsLoading(false);
    }, 800);
  }, []);

  const handleDifficultyChange = useCallback((questionId: string, difficulty: Difficulty) => {
    if (!output) return;
    
    const updatedQuestions = output.questions.map(q =>
      q.id === questionId ? { ...q, difficulty } : q
    );
    
    const validation = validateAssessment(
      output.parsed_intent,
      output.assessment_settings,
      updatedQuestions
    );
    
    setOutput({
      ...output,
      questions: updatedQuestions,
      validation_summary: validation,
    });
  }, [output]);

  const handleRemoveQuestion = useCallback((questionId: string) => {
    if (!output) return;
    
    const updatedQuestions = output.questions.filter(q => q.id !== questionId);
    
    const validation = validateAssessment(
      output.parsed_intent,
      output.assessment_settings,
      updatedQuestions
    );
    
    setOutput({
      ...output,
      questions: updatedQuestions,
      validation_summary: validation,
    });
  }, [output]);

  const handleSettingsChange = useCallback((settings: AssessmentSettings) => {
    if (!output) return;
    
    const validation = validateAssessment(
      output.parsed_intent,
      settings,
      output.questions
    );
    
    setOutput({
      ...output,
      assessment_settings: settings,
      validation_summary: validation,
    });
  }, [output]);

  const totalTime = output?.questions.reduce((sum, q) => sum + q.estimated_time_minutes, 0) || 0;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 glow-primary">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h1 className="text-lg font-semibold text-foreground">Assessment Orchestrator</h1>
              <p className="text-xs text-muted-foreground">Intent-based coding assessment generator</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        {/* Input Section */}
        <section className="mb-8">
          <div className="mb-4">
            <h2 className="text-xl font-semibold text-foreground mb-1">Hiring Intent</h2>
            <p className="text-sm text-muted-foreground">
              Describe your ideal candidate in natural language. Include role, seniority, skills, and any constraints.
            </p>
          </div>
          <PromptInput onGenerate={generateAssessment} isLoading={isLoading} />
        </section>

        {/* Results Section */}
        {output && (
          <section className="space-y-6 animate-fade-in">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Generated Assessment</h2>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span>{output.questions.length} questions</span>
                <span>•</span>
                <span>{totalTime} min estimated</span>
              </div>
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full max-w-xs grid-cols-2 bg-secondary">
                <TabsTrigger value="visual" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <ListChecks className="w-4 h-4" />
                  Visual
                </TabsTrigger>
                <TabsTrigger value="json" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                  <FileJson className="w-4 h-4" />
                  JSON
                </TabsTrigger>
              </TabsList>

              <TabsContent value="visual" className="mt-6 space-y-6">
                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-2 space-y-6">
                    <IntentDisplay intent={output.parsed_intent} />
                    
                    <div>
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
                        Selected Questions
                      </h3>
                      <div className="space-y-3">
                        {output.questions.map((question, index) => (
                          <QuestionCard
                            key={question.id}
                            question={question}
                            index={index}
                            onDifficultyChange={handleDifficultyChange}
                            onRemove={handleRemoveQuestion}
                          />
                        ))}
                      </div>
                      
                      {output.questions.length === 0 && (
                        <div className="p-8 text-center border border-dashed border-border rounded-lg">
                          <p className="text-muted-foreground">No questions selected. All questions were removed.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="space-y-6">
                    <AssessmentSettingsPanel
                      settings={output.assessment_settings}
                      onSettingsChange={handleSettingsChange}
                    />
                    <ValidationSummary summary={output.validation_summary} />
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="json" className="mt-6">
                <JsonOutput output={output} />
              </TabsContent>
            </Tabs>
          </section>
        )}

        {/* Empty State */}
        {!output && !isLoading && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="p-4 rounded-2xl bg-primary/10 mb-6 animate-pulse-glow">
              <Zap className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-2">Ready to Generate</h3>
            <p className="text-sm text-muted-foreground max-w-md">
              Enter a hiring intent above to automatically generate a balanced coding assessment with skill-matched questions and validation.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <p className="text-xs text-muted-foreground text-center">
            Assessment Orchestrator • Built for HackerRank Hackathon
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
