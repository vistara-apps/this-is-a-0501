import React, { useRef, useEffect, useState } from 'react';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { 
  Pen, 
  Type, 
  MapPin, 
  Download, 
  Undo, 
  Redo,
  Save
} from 'lucide-react';

interface Pin {
  x: number;
  y: number;
  text: string;
  id: string;
}

interface AnnotationCanvasProps {
  imageUrl: string;
  initialPins?: Pin[];
  onSave: (pins: Pin[], comment: string) => void;
  onCancel: () => void;
}

const AnnotationCanvas: React.FC<AnnotationCanvasProps> = ({
  imageUrl,
  initialPins = [],
  onSave,
  onCancel
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pins, setPins] = useState<Pin[]>(initialPins);
  const [selectedTool, setSelectedTool] = useState<'pen' | 'pin' | 'text'>('pin');
  const [comment, setComment] = useState('');
  const [isDrawing, setIsDrawing] = useState(false);
  const [showPinInput, setShowPinInput] = useState(false);
  const [pendingPin, setPendingPin] = useState<{ x: number; y: number } | null>(null);
  const [pinText, setPinText] = useState('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Load and draw the image
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      
      // Draw existing pins
      drawPins(ctx);
    };
    img.src = imageUrl;
  }, [imageUrl, pins]);

  const drawPins = (ctx: CanvasRenderingContext2D) => {
    pins.forEach((pin, index) => {
      // Draw pin icon
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(pin.x, pin.y, 8, 0, 2 * Math.PI);
      ctx.fill();
      
      // Draw pin number
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.textAlign = 'center';
      ctx.fillText((index + 1).toString(), pin.x, pin.y + 4);
    });
  };

  const handleCanvasClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (selectedTool !== 'pin') return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) * canvas.width) / rect.width;
    const y = ((event.clientY - rect.top) * canvas.height) / rect.height;

    setPendingPin({ x, y });
    setShowPinInput(true);
  };

  const addPin = () => {
    if (!pendingPin || !pinText.trim()) return;

    const newPin: Pin = {
      x: pendingPin.x,
      y: pendingPin.y,
      text: pinText.trim(),
      id: Date.now().toString()
    };

    setPins([...pins, newPin]);
    setPinText('');
    setShowPinInput(false);
    setPendingPin(null);
  };

  const removeLastPin = () => {
    setPins(pins.slice(0, -1));
  };

  const downloadAnnotatedImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'annotated-screenshot.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const handleSave = () => {
    onSave(pins, comment);
  };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-2 p-4 border-b border-border bg-card">
        <div className="flex items-center gap-1 mr-4">
          <Button
            variant={selectedTool === 'pin' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTool('pin')}
          >
            <MapPin className="w-4 h-4" />
          </Button>
          <Button
            variant={selectedTool === 'pen' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTool('pen')}
            disabled
          >
            <Pen className="w-4 h-4" />
          </Button>
          <Button
            variant={selectedTool === 'text' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedTool('text')}
            disabled
          >
            <Type className="w-4 h-4" />
          </Button>
        </div>

        <div className="flex items-center gap-1 mr-4">
          <Button variant="outline" size="sm" onClick={removeLastPin} disabled={pins.length === 0}>
            <Undo className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" disabled>
            <Redo className="w-4 h-4" />
          </Button>
        </div>

        <Button variant="outline" size="sm" onClick={downloadAnnotatedImage}>
          <Download className="w-4 h-4" />
        </Button>

        <div className="ml-auto flex items-center gap-2">
          <Button variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Save Feedback
          </Button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 p-4 overflow-auto">
          <div className="max-w-full max-h-full flex justify-center">
            <canvas
              ref={canvasRef}
              onClick={handleCanvasClick}
              className="border border-border rounded-lg shadow-sm cursor-crosshair max-w-full max-h-full"
              style={{ maxWidth: '100%', height: 'auto' }}
            />
          </div>
        </div>

        {/* Pins List */}
        <div className="w-80 border-l border-border bg-card p-4 overflow-auto">
          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium mb-2">Annotations ({pins.length})</h3>
              <div className="space-y-2 max-h-40 overflow-auto">
                {pins.map((pin, index) => (
                  <div key={pin.id} className="p-2 border border-border rounded text-sm">
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-4 h-4 bg-red-500 text-white rounded-full flex items-center justify-center text-xs">
                        {index + 1}
                      </div>
                      <span className="text-xs text-muted-foreground">
                        ({Math.round(pin.x)}, {Math.round(pin.y)})
                      </span>
                    </div>
                    <p className="text-foreground">{pin.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Comment</label>
              <Textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a general comment about this feedback..."
                rows={4}
              />
            </div>

            <div className="text-xs text-muted-foreground">
              <p>• Click on the image to add annotation pins</p>
              <p>• Add comments to provide context</p>
              <p>• Save to create feedback item</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pin Input Modal */}
      {showPinInput && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-card border border-border rounded-lg p-6 w-96">
            <h3 className="text-lg font-medium mb-4">Add Annotation</h3>
            <Textarea
              value={pinText}
              onChange={(e) => setPinText(e.target.value)}
              placeholder="Describe what needs attention here..."
              rows={3}
              className="mb-4"
            />
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setShowPinInput(false);
                  setPendingPin(null);
                  setPinText('');
                }}
              >
                Cancel
              </Button>
              <Button onClick={addPin} disabled={!pinText.trim()}>
                Add Pin
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AnnotationCanvas;