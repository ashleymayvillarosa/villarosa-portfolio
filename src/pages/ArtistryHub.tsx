import React, { useState, useRef, useEffect, MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft, Pencil, Eraser, Square, Circle, Minus,
  Download, Trash2, Undo, Redo, Palette, Layers,
  Eye, EyeOff, Plus, Settings, Users, Save, Share2
} from 'lucide-react';

interface Layer {
  id: number;
  name: string;
  visible: boolean;
  active: boolean;
}

interface Collaborator {
  id: number;
  name: string;
  color: string;
  cursor: { x: number; y: number };
}

type Tool = 'pencil' | 'eraser' | 'rectangle' | 'circle' | 'line';

export default function ArtistryHub() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [tool, setTool] = useState<Tool>('pencil');
  const [color, setColor] = useState<string>('#000000');
  const [brushSize, setBrushSize] = useState<number>(5);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [layers, setLayers] = useState<Layer[]>([
    { id: 1, name: 'Layer 1', visible: true, active: true },
  ]);
  const [showColorPicker, setShowColorPicker] = useState<boolean>(false);
  const [collaborators] = useState<Collaborator[]>([
    { id: 1, name: 'You', color: '#22c55e', cursor: { x: 0, y: 0 } },
    { id: 2, name: 'Alice', color: '#3b82f6', cursor: { x: 150, y: 200 } },
    { id: 3, name: 'Bob', color: '#f59e0b', cursor: { x: 300, y: 150 } },
  ]);

  const colors: string[] = [
    '#000000', '#ffffff', '#ef4444', '#f97316', '#f59e0b', '#eab308',
    '#84cc16', '#22c55e', '#14b8a6', '#06b6d4', '#0ea5e9', '#3b82f6',
    '#6366f1', '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e',
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveToHistory();
  }, []);

  const saveToHistory = (): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL();
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push(dataUrl);
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const undo = (): void => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      loadFromHistory(newIndex);
    }
  };

  const redo = (): void => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      loadFromHistory(newIndex);
    }
  };

  const loadFromHistory = (index: number): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    };
    img.src = history[index];
  };

  const startDrawing = (e: MouseEvent<HTMLCanvasElement>): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(x, y);

    if (tool === 'pencil') {
      ctx.strokeStyle = color;
      ctx.lineWidth = brushSize;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    } else if (tool === 'eraser') {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = brushSize * 2;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
    }
  };

  const draw = (e: MouseEvent<HTMLCanvasElement>): void => {
    if (!isDrawing) return;
    if (tool !== 'pencil' && tool !== 'eraser') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = (): void => {
    if (isDrawing) {
      setIsDrawing(false);
      saveToHistory();
    }
  };

  const clearCanvas = (): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    saveToHistory();
  };

  const downloadCanvas = (): void => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'artwork.png';
    link.href = canvas.toDataURL();
    link.click();
  };

  const addLayer = (): void => {
    const newLayer: Layer = {
      id: Date.now(),
      name: `Layer ${layers.length + 1}`,
      visible: true,
      active: false,
    };
    setLayers([...layers, newLayer]);
  };

  const toggleLayerVisibility = (id: number): void => {
    setLayers(layers.map(layer =>
      layer.id === id ? { ...layer, visible: !layer.visible } : layer
    ));
  };

  const setActiveLayer = (id: number): void => {
    setLayers(layers.map(layer =>
      ({ ...layer, active: layer.id === id })
    ));
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition">
            <ArrowLeft size={20} />
            Back to Portfolio
          </Link>
          <div className="h-6 w-px bg-gray-600"></div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-sky-400 to-teal-400 bg-clip-text text-transparent">
            ArtistryHub
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 mr-4">
            <Users size={16} className="text-gray-400" />
            <div className="flex -space-x-2">
              {collaborators.map((user) => (
                <div
                  key={user.id}
                  className="w-8 h-8 rounded-full border-2 border-gray-800 flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: user.color }}
                  title={user.name}
                >
                  {user.name[0]}
                </div>
              ))}
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600 transition">
            <Share2 size={16} />
            Share
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-teal-600 rounded-lg hover:bg-teal-500 transition">
            <Save size={16} />
            Save
          </button>
        </div>
      </header>

      <div className="flex">
        {/* Left Toolbar */}
        <div className="w-16 bg-gray-800 border-r border-gray-700 p-2 flex flex-col items-center gap-2">
          <button
            onClick={() => setTool('pencil')}
            className={`p-3 rounded-lg transition ${tool === 'pencil' ? 'bg-teal-600' : 'hover:bg-gray-700'}`}
            title="Pencil"
          >
            <Pencil size={20} />
          </button>
          <button
            onClick={() => setTool('eraser')}
            className={`p-3 rounded-lg transition ${tool === 'eraser' ? 'bg-teal-600' : 'hover:bg-gray-700'}`}
            title="Eraser"
          >
            <Eraser size={20} />
          </button>
          <button
            onClick={() => setTool('rectangle')}
            className={`p-3 rounded-lg transition ${tool === 'rectangle' ? 'bg-teal-600' : 'hover:bg-gray-700'}`}
            title="Rectangle"
          >
            <Square size={20} />
          </button>
          <button
            onClick={() => setTool('circle')}
            className={`p-3 rounded-lg transition ${tool === 'circle' ? 'bg-teal-600' : 'hover:bg-gray-700'}`}
            title="Circle"
          >
            <Circle size={20} />
          </button>
          <button
            onClick={() => setTool('line')}
            className={`p-3 rounded-lg transition ${tool === 'line' ? 'bg-teal-600' : 'hover:bg-gray-700'}`}
            title="Line"
          >
            <Minus size={20} />
          </button>

          <div className="h-px w-full bg-gray-700 my-2"></div>

          <button onClick={undo} className="p-3 rounded-lg hover:bg-gray-700 transition" title="Undo">
            <Undo size={20} />
          </button>
          <button onClick={redo} className="p-3 rounded-lg hover:bg-gray-700 transition" title="Redo">
            <Redo size={20} />
          </button>

          <div className="h-px w-full bg-gray-700 my-2"></div>

          <button onClick={clearCanvas} className="p-3 rounded-lg hover:bg-gray-700 transition text-red-400" title="Clear">
            <Trash2 size={20} />
          </button>
          <button onClick={downloadCanvas} className="p-3 rounded-lg hover:bg-gray-700 transition text-green-400" title="Download">
            <Download size={20} />
          </button>
        </div>

        {/* Main Canvas Area */}
        <div className="flex-1 p-4 flex items-center justify-center bg-gray-900 relative" style={{ minHeight: 'calc(100vh - 64px)' }}>
          <div className="relative shadow-2xl">
            <canvas
              ref={canvasRef}
              width={900}
              height={600}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              className="bg-white rounded-lg cursor-crosshair"
            />
            {collaborators.slice(1).map((user) => (
              <div
                key={user.id}
                className="absolute pointer-events-none"
                style={{ left: user.cursor.x, top: user.cursor.y }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill={user.color}>
                  <path d="M5.5 3.21V20.8c0 .45.54.67.85.35l4.86-4.86a.5.5 0 0 1 .35-.15h6.87a.5.5 0 0 0 .35-.85L6.35 2.86a.5.5 0 0 0-.85.35z" />
                </svg>
                <span
                  className="text-xs px-2 py-0.5 rounded ml-2"
                  style={{ backgroundColor: user.color }}
                >
                  {user.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-72 bg-gray-800 border-l border-gray-700 flex flex-col">
          <div className="p-4 border-b border-gray-700">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold flex items-center gap-2">
                <Palette size={16} />
                Colors
              </h3>
              <button
                onClick={() => setShowColorPicker(!showColorPicker)}
                className="text-gray-400 hover:text-white"
              >
                <Settings size={16} />
              </button>
            </div>
            <div className="grid grid-cols-6 gap-2">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-lg transition ${color === c ? 'ring-2 ring-teal-400 ring-offset-2 ring-offset-gray-800' : ''}`}
                  style={{ backgroundColor: c, border: c === '#ffffff' ? '1px solid #374151' : 'none' }}
                />
              ))}
            </div>
            {showColorPicker && (
              <div className="mt-3">
                <label className="text-sm text-gray-400">Custom Color</label>
                <input
                  type="color"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full h-10 rounded-lg cursor-pointer mt-1"
                />
              </div>
            )}
            <div className="mt-4 flex items-center gap-3">
              <span className="text-sm text-gray-400">Current:</span>
              <div
                className="w-10 h-10 rounded-lg"
                style={{ backgroundColor: color, border: color === '#ffffff' ? '1px solid #374151' : 'none' }}
              />
            </div>
          </div>

          <div className="p-4 border-b border-gray-700">
            <h3 className="font-semibold mb-3">Brush Size: {brushSize}px</h3>
            <input
              type="range"
              min="1"
              max="50"
              value={brushSize}
              onChange={(e) => setBrushSize(parseInt(e.target.value))}
              className="w-full accent-teal-500"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-1">
              <span>1px</span>
              <span>50px</span>
            </div>
          </div>

          <div className="flex-1 p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold flex items-center gap-2">
                <Layers size={16} />
                Layers
              </h3>
              <button
                onClick={addLayer}
                className="p-1 rounded hover:bg-gray-700 transition"
              >
                <Plus size={16} />
              </button>
            </div>
            <div className="space-y-2">
              {layers.map((layer) => (
                <div
                  key={layer.id}
                  onClick={() => setActiveLayer(layer.id)}
                  className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition ${
                    layer.active ? 'bg-teal-600/20 border border-teal-500' : 'bg-gray-700 hover:bg-gray-600'
                  }`}
                >
                  <span className="text-sm">{layer.name}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLayerVisibility(layer.id);
                    }}
                    className="text-gray-400 hover:text-white"
                  >
                    {layer.visible ? <Eye size={16} /> : <EyeOff size={16} />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 border-t border-gray-700">
            <h3 className="font-semibold mb-3">Cloud Gallery</h3>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="aspect-square bg-gray-700 rounded-lg flex items-center justify-center text-gray-500 text-xs"
                >
                  {i === 1 ? 'New' : `Art ${i}`}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
