import { AssessmentSettings as Settings } from '@/lib/types';
import { Clock, Video, RefreshCw } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

interface AssessmentSettingsProps {
  settings: Settings;
  onSettingsChange: (settings: Settings) => void;
}

export function AssessmentSettings({ settings, onSettingsChange }: AssessmentSettingsProps) {
  return (
    <div className="p-5 rounded-lg border border-border bg-card animate-fade-in">
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-4">
        Assessment Configuration
      </h3>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <Clock className="w-4 h-4 text-primary" />
            </div>
            <div>
              <Label htmlFor="total-time" className="text-sm font-medium text-foreground">Total Time</Label>
              <p className="text-xs text-muted-foreground">Maximum assessment duration</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Input
              id="total-time"
              type="number"
              value={settings.total_time_minutes}
              onChange={(e) => onSettingsChange({
                ...settings,
                total_time_minutes: parseInt(e.target.value) || 0
              })}
              className="w-20 h-9 text-center bg-secondary border-border"
            />
            <span className="text-sm text-muted-foreground">min</span>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <Video className="w-4 h-4 text-primary" />
            </div>
            <div>
              <Label htmlFor="proctoring" className="text-sm font-medium text-foreground">Proctoring</Label>
              <p className="text-xs text-muted-foreground">Enable camera monitoring</p>
            </div>
          </div>
          <Switch
            id="proctoring"
            checked={settings.proctoring}
            onCheckedChange={(checked) => onSettingsChange({
              ...settings,
              proctoring: checked
            })}
          />
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-md bg-primary/10">
              <RefreshCw className="w-4 h-4 text-primary" />
            </div>
            <div>
              <Label htmlFor="attempts" className="text-sm font-medium text-foreground">Attempts Allowed</Label>
              <p className="text-xs text-muted-foreground">Number of retries permitted</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Input
              id="attempts"
              type="number"
              min={1}
              max={5}
              value={settings.attempts_allowed}
              onChange={(e) => onSettingsChange({
                ...settings,
                attempts_allowed: parseInt(e.target.value) || 1
              })}
              className="w-20 h-9 text-center bg-secondary border-border"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
