import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { 
  ArrowLeftRight, 
  Copy, 
  Download, 
  Moon, 
  Sun,
  Trash2,
  Github
} from 'lucide-react';
import CodeEditor from './CodeEditor';
import TokenCounter from './TokenCounter';
import { 
  jsonToToon, 
  toonToJson, 
  countTokens, 
  calculateSavings 
} from '@/lib/toon';
import { exampleTemplates, TemplateKey } from '@/lib/examples';

type ConversionDirection = 'json-to-toon' | 'toon-to-json';

export default function Converter() {
  const [leftContent, setLeftContent] = useState('');
  const [rightContent, setRightContent] = useState('');
  const [direction, setDirection] = useState<ConversionDirection>('json-to-toon');
  const [leftError, setLeftError] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { toast } = useToast();

  // Apply dark mode
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Auto-convert on content change
  useEffect(() => {
    if (!leftContent.trim()) {
      setRightContent('');
      setLeftError('');
      return;
    }

    const timer = setTimeout(() => {
      if (direction === 'json-to-toon') {
        const result = jsonToToon(leftContent);
        if (result.error) {
          setLeftError(result.error);
          setRightContent('');
        } else {
          setLeftError('');
          setRightContent(result.output);
        }
      } else {
        const result = toonToJson(leftContent);
        if (result.error) {
          setLeftError(result.error);
          setRightContent('');
        } else {
          setLeftError('');
          setRightContent(result.output);
        }
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [leftContent, direction]);

  const handleToggleDirection = () => {
    setDirection(prev => 
      prev === 'json-to-toon' ? 'toon-to-json' : 'json-to-toon'
    );
    // Swap content
    const temp = leftContent;
    setLeftContent(rightContent);
    setRightContent(temp);
    setLeftError('');
  };

  const handleLoadExample = (key: string) => {
    const template = exampleTemplates[key as TemplateKey];
    if (template) {
      setLeftContent(template.json);
      setDirection('json-to-toon');
      toast({
        title: 'Example loaded',
        description: `Loaded ${template.name} example`,
      });
    }
  };

  const handleCopy = (content: string, label: string) => {
    navigator.clipboard.writeText(content);
    toast({
      title: 'Copied!',
      description: `${label} copied to clipboard`,
    });
  };

  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: 'Downloaded!',
      description: `File saved as ${filename}`,
    });
  };

  const handleClear = () => {
    setLeftContent('');
    setRightContent('');
    setLeftError('');
  };

  const leftTokens = countTokens(leftContent);
  const rightTokens = countTokens(rightContent);
  const savings = calculateSavings(leftTokens, rightTokens);

  const leftLabel = direction === 'json-to-toon' ? 'JSON' : 'TOON';
  const rightLabel = direction === 'json-to-toon' ? 'TOON' : 'JSON';

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">T</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold">TOON Converter</h1>
                <p className="text-sm text-muted-foreground">
                  Token-Optimized Object Notation
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => window.open('https://github.com', '_blank')}
              >
                <Github className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsDarkMode(!isDarkMode)}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Controls */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <Select onValueChange={handleLoadExample}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Load example..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="apiResponse">API Response</SelectItem>
                  <SelectItem value="configFile">Config File</SelectItem>
                  <SelectItem value="promptTemplate">Prompt Template</SelectItem>
                </SelectContent>
              </Select>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleToggleDirection}
              >
                <ArrowLeftRight className="w-4 h-4 mr-2" />
                Switch Direction
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleClear}
                disabled={!leftContent && !rightContent}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear
              </Button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                {direction === 'json-to-toon' ? 'JSON → TOON' : 'TOON → JSON'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Token Counter */}
      {(leftContent || rightContent) && (
        <div className="border-b bg-card">
          <div className="container mx-auto px-4 py-3">
            <TokenCounter
              leftTokens={leftTokens}
              rightTokens={rightTokens}
              leftLabel={leftLabel}
              rightLabel={rightLabel}
              savingsPercentage={savings}
            />
          </div>
        </div>
      )}

      {/* Main Editor Area */}
      <div className="flex-1 container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
          {/* Left Editor */}
          <div className="flex flex-col min-h-[500px] lg:min-h-0">
            <CodeEditor
              value={leftContent}
              onChange={setLeftContent}
              label={`${leftLabel} Input`}
              placeholder={`Enter ${leftLabel} here...`}
              error={leftError}
            />
            <div className="flex gap-2 mt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(leftContent, leftLabel)}
                disabled={!leftContent}
                className="flex-1"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload(
                  leftContent, 
                  `output.${leftLabel.toLowerCase()}`
                )}
                disabled={!leftContent}
                className="flex-1"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>

          {/* Right Editor */}
          <div className="flex flex-col min-h-[500px] lg:min-h-0">
            <CodeEditor
              value={rightContent}
              onChange={() => {}}
              label={`${rightLabel} Output`}
              placeholder={`${rightLabel} output will appear here...`}
              readOnly
            />
            <div className="flex gap-2 mt-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopy(rightContent, rightLabel)}
                disabled={!rightContent}
                className="flex-1"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload(
                  rightContent, 
                  `output.${rightLabel.toLowerCase()}`
                )}
                disabled={!rightContent}
                className="flex-1"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t bg-card py-4">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          TOON format reduces token usage by removing whitespace and using compact notation
        </div>
      </footer>
    </div>
  );
}
