import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  readOnly?: boolean;
  error?: string;
  label: string;
}

export default function CodeEditor({
  value,
  onChange,
  placeholder = '',
  readOnly = false,
  error,
  label
}: CodeEditorProps) {
  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-2 px-1">
        <span className="text-sm font-medium text-foreground">{label}</span>
        {error && (
          <span className="text-xs text-destructive">{error}</span>
        )}
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        readOnly={readOnly}
        className={cn(
          "flex-1 font-mono text-sm resize-none rounded-lg border-2",
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          error && "border-destructive",
          readOnly && "bg-muted/50"
        )}
        spellCheck={false}
      />
    </div>
  );
}
