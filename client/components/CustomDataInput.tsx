import { useState } from "react";
import { Upload, AlertCircle, CheckCircle } from "lucide-react";

interface CustomDataInputProps {
  onDataSubmit: (data: number[]) => void;
  onCancel: () => void;
}

export function CustomDataInput({ onDataSubmit, onCancel }: CustomDataInputProps) {
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = () => {
    setError("");
    setSuccess(false);

    if (!input.trim()) {
      setError("Please enter at least one number");
      return;
    }

    try {
      // Parse comma-separated values
      const values = input
        .split(",")
        .map((str) => {
          const num = parseFloat(str.trim());
          if (isNaN(num)) {
            throw new Error(`"${str.trim()}" is not a valid number`);
          }
          return num;
        });

      if (values.length === 0) {
        setError("Please enter at least one number");
        return;
      }

      if (values.length > 100) {
        setError("Maximum 100 elements allowed");
        return;
      }

      // Check if all values are positive
      if (values.some((v) => v <= 0)) {
        setError("All values must be positive numbers");
        return;
      }

      // Normalize values to 1-100 range for better visualization
      const max = Math.max(...values);
      const normalized = values.map((v) => Math.round((v / max) * 100));

      setSuccess(true);
      setTimeout(() => {
        onDataSubmit(normalized);
      }, 400);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Invalid input format");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-gray-900 to-black border border-white/20 rounded-2xl p-6 sm:p-8 max-w-md w-full shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-2">Custom Array Data</h2>
        <p className="text-white/60 text-sm mb-6">
          Enter comma-separated numbers (e.g., 5, 2, 8, 1, 9, 3)
        </p>

        {/* Input Field */}
        <textarea
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setError("");
            setSuccess(false);
          }}
          onKeyDown={handleKeyDown}
          placeholder="5, 2, 8, 1, 9, 3, 7, 4"
          className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-neon-purple focus:ring-2 focus:ring-neon-purple/50 transition-all resize-none"
          rows={4}
        />

        {/* Error Message */}
        {error && (
          <div className="mt-4 flex items-start gap-3 bg-red-500/10 border border-red-500/50 rounded-lg p-3">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-200">{error}</p>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mt-4 flex items-start gap-3 bg-green-500/10 border border-green-500/50 rounded-lg p-3">
            <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-green-200">Data validated! Loading visualization...</p>
          </div>
        )}

        {/* Info Section */}
        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
          <p className="text-xs text-white/60 mb-2">
            <span className="font-semibold text-white">Tips:</span>
          </p>
          <ul className="text-xs text-white/50 space-y-1">
            <li>• Use commas to separate numbers</li>
            <li>• Values are auto-normalized for visualization</li>
            <li>• Max 100 elements allowed</li>
            <li>• Only positive numbers accepted</li>
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-neon-purple hover:bg-neon-purple/90 text-white font-semibold transition-all"
          >
            <Upload size={18} />
            Load Data
          </button>
        </div>
      </div>
    </div>
  );
}
