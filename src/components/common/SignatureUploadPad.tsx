import React, { useRef, useState, useEffect } from 'react';
import { Upload, PenTool, Trash2, Check, RefreshCw } from 'lucide-react';

interface Props {
  value?: string; // base64 data URL
  onChange: (dataUrl?: string) => void;
  label?: string;
  helperText?: string;
}

export const SignatureUploadPad: React.FC<Props> = ({
  value,
  onChange,
  label = 'Company Authorized Signature',
  helperText = 'Upload an image file (PNG/JPG) or draw your signature on the canvas',
}) => {
  const [mode, setMode] = useState<'upload' | 'draw'>('upload');
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasDrawn, setHasDrawn] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Initialize canvas
  useEffect(() => {
    if (mode === 'draw' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.strokeStyle = '#1e3a8a'; // Deep corporate blue ink
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    }
  }, [mode]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Please select an image file (PNG, JPG, or SVG)');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      onChange(dataUrl);
    };
    reader.readAsDataURL(file);
  };

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true);
    setHasDrawn(true);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
  };

  const handleClearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  const handleSaveDrawnSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL('image/png');
    onChange(dataUrl);
  };

  return (
    <div className="space-y-2 bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
      <div className="flex items-center justify-between">
        <div>
          <span className="font-bold text-slate-800 block">{label}</span>
          <span className="text-[10px] text-slate-500">{helperText}</span>
        </div>

        {/* Toggle between upload & draw */}
        <div className="flex items-center bg-white border border-slate-200 rounded-lg p-0.5">
          <button
            type="button"
            onClick={() => setMode('upload')}
            className={`px-2 py-1 rounded text-[11px] font-semibold flex items-center gap-1 transition-colors ${
              mode === 'upload' ? 'bg-red-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Upload className="w-3 h-3" />
            <span>Upload</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('draw')}
            className={`px-2 py-1 rounded text-[11px] font-semibold flex items-center gap-1 transition-colors ${
              mode === 'draw' ? 'bg-red-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PenTool className="w-3 h-3" />
            <span>Draw</span>
          </button>
        </div>
      </div>

      {/* Current Active Signature Preview */}
      {value ? (
        <div className="flex items-center justify-between p-2.5 bg-white border border-slate-300 rounded-lg shadow-2xs">
          <div className="flex items-center gap-3">
            <div className="h-10 w-28 bg-slate-50 border border-slate-200 rounded flex items-center justify-center p-1 overflow-hidden">
              <img
                src={value}
                alt="Uploaded Signature"
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div>
              <span className="text-[11px] font-bold text-emerald-800 flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                Custom Signature Loaded
              </span>
              <span className="text-[10px] text-slate-500 block">
                Appears on all certificate signature blocks
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onChange(undefined)}
            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Remove signature"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ) : (
        /* Input Area when no signature is loaded */
        <div>
          {mode === 'upload' ? (
            <label className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-300 hover:border-red-500 rounded-xl bg-white cursor-pointer transition-colors group">
              <Upload className="w-5 h-5 text-slate-400 group-hover:text-red-600 transition-colors mb-1" />
              <span className="font-semibold text-slate-700 text-xs group-hover:text-red-600">
                Click to upload signature image
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5">PNG, JPG, or SVG with transparent/white background</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          ) : (
            <div className="space-y-2">
              <div className="border border-slate-300 rounded-lg bg-white overflow-hidden shadow-inner flex flex-col items-center">
                <canvas
                  ref={canvasRef}
                  width={340}
                  height={90}
                  onMouseDown={startDrawing}
                  onMouseMove={draw}
                  onMouseUp={stopDrawing}
                  onMouseLeave={stopDrawing}
                  onTouchStart={startDrawing}
                  onTouchMove={draw}
                  onTouchEnd={stopDrawing}
                  className="cursor-crosshair w-full max-w-[340px] touch-none"
                />
                <div className="w-full border-t border-slate-100 px-2 py-1 text-[9.5px] text-slate-400 text-center font-mono bg-slate-50">
                  Draw signature above using stylus, mouse, or touch
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={handleClearCanvas}
                  className="px-2.5 py-1 text-[11px] font-semibold text-slate-600 bg-white border border-slate-200 rounded-md hover:bg-slate-100 flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Clear</span>
                </button>
                <button
                  type="button"
                  disabled={!hasDrawn}
                  onClick={handleSaveDrawnSignature}
                  className="px-3 py-1 text-[11px] font-bold text-white bg-red-600 hover:bg-red-700 disabled:bg-slate-300 rounded-md transition-colors flex items-center gap-1"
                >
                  <Check className="w-3 h-3" />
                  <span>Use This Signature</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
