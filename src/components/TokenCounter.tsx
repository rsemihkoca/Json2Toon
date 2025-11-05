import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

interface TokenCounterProps {
  leftTokens: number;
  rightTokens: number;
  leftLabel: string;
  rightLabel: string;
  savingsPercentage: number;
}

export default function TokenCounter({
  leftTokens,
  rightTokens,
  leftLabel,
  rightLabel,
  savingsPercentage
}: TokenCounterProps) {
  const isPositiveSavings = savingsPercentage > 0;
  
  return (
    <div className="flex items-center justify-center gap-4 py-4 px-6 bg-muted/30 rounded-lg border">
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">{leftLabel}:</span>
        <Badge variant="secondary" className="font-mono text-base px-3 py-1">
          {leftTokens.toLocaleString()} tokens
        </Badge>
      </div>
      
      <ArrowRight className="w-5 h-5 text-muted-foreground" />
      
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">{rightLabel}:</span>
        <Badge variant="secondary" className="font-mono text-base px-3 py-1">
          {rightTokens.toLocaleString()} tokens
        </Badge>
      </div>
      
      {savingsPercentage !== 0 && (
        <>
          <div className="h-6 w-px bg-border" />
          <Badge 
            variant={isPositiveSavings ? "default" : "destructive"}
            className={`font-semibold text-base px-4 py-1 ${
              isPositiveSavings ? 'bg-green-600 hover:bg-green-700' : ''
            }`}
          >
            {isPositiveSavings ? '↓' : '↑'} {Math.abs(savingsPercentage)}% 
            {isPositiveSavings ? ' saved' : ' larger'}
          </Badge>
        </>
      )}
    </div>
  );
}
