import { Question, Difficulty } from '@/lib/types';
import { Clock, Trash2, RotateCcw, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface QuestionCardProps {
  question: Question;
  index: number;
  onDifficultyChange: (id: string, difficulty: Difficulty) => void;
  onRemove: (id: string) => void;
}

const difficultyColors: Record<Difficulty, string> = {
  'Easy': 'bg-success/20 text-success border-success/30',
  'Medium': 'bg-warning/20 text-warning border-warning/30',
  'Hard': 'bg-destructive/20 text-destructive border-destructive/30',
};

const difficultyDots: Record<Difficulty, string> = {
  'Easy': 'bg-success',
  'Medium': 'bg-warning',
  'Hard': 'bg-destructive',
};

export function QuestionCard({ question, index, onDifficultyChange, onRemove }: QuestionCardProps) {
  return (
    <div className="group p-4 rounded-lg border border-border bg-card hover:border-primary/30 transition-all animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="flex items-center gap-2 text-muted-foreground">
          <GripVertical className="w-4 h-4 opacity-0 group-hover:opacity-50 transition-opacity cursor-grab" />
          <span className="text-sm font-mono w-6">{String(index + 1).padStart(2, '0')}</span>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 text-xs rounded-md bg-secondary text-secondary-foreground font-medium">
              {question.skill}
            </span>
            <span className="px-2 py-0.5 text-xs rounded-md border text-muted-foreground">
              {question.question_type}
            </span>
          </div>
          
          <p className="text-sm text-foreground leading-relaxed mb-3">
            {question.question_text}
          </p>
          
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              <span>{question.estimated_time_minutes} min</span>
            </div>
            <code className="text-[10px] text-muted-foreground/60">{question.id}</code>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Select
            value={question.difficulty}
            onValueChange={(value) => onDifficultyChange(question.id, value as Difficulty)}
          >
            <SelectTrigger className={`w-24 h-8 text-xs border ${difficultyColors[question.difficulty]}`}>
              <div className="flex items-center gap-1.5">
                <span className={`w-2 h-2 rounded-full ${difficultyDots[question.difficulty]}`} />
                <SelectValue />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Easy">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  Easy
                </div>
              </SelectItem>
              <SelectItem value="Medium">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-warning" />
                  Medium
                </div>
              </SelectItem>
              <SelectItem value="Hard">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-destructive" />
                  Hard
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
          
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
            onClick={() => onRemove(question.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
