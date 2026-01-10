import { motion, AnimatePresence } from 'framer-motion';
import { TextVisualizationStep } from '@/lib/visualizationTypes';

interface TextVisualizerProps {
    step: TextVisualizationStep;
}

export function TextVisualizer({ step }: TextVisualizerProps) {
    if (!step) return null;

    const renderText = (text: string, label: string, highlightIdx: number[]) => (
        <div className="flex flex-col gap-2">
            <span className="text-xs text-gray-400 font-mono uppercase tracking-widest">{label}</span>
            <div className="flex flex-wrap gap-1">
                {text.split('').map((char, i) => {
                    const isHighlighted = highlightIdx.includes(i);
                    const isCurrent = step.currentIndex === i;

                    return (
                        <motion.div
                            key={`${label}-${i}`}
                            initial={false}
                            animate={{
                                backgroundColor: isCurrent ? '#00ffff' : isHighlighted ? '#9333ea' : '#1f2937',
                                scale: isCurrent ? 1.1 : 1,
                                boxShadow: isCurrent ? '0 0 15px #00ffff80' : 'none'
                            }}
                            className="w-10 h-12 flex items-center justify-center rounded-lg border border-white/10 text-xl font-bold text-white"
                        >
                            {char}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 gap-12 bg-[#0a0a0a]">
            {renderText(step.text1, "Input / String A", step.highlightedIndices)}
            {step.text2 && renderText(step.text2, "Pattern / String B", [])}

            {step.dpTable && (
                <div className="mt-8 flex flex-col gap-2 w-full max-w-2xl overflow-auto">
                    <span className="text-xs text-gray-400 font-mono uppercase tracking-widest text-center">DP State Table</span>
                    <div
                        className="grid gap-1 p-4 rounded-xl bg-white/5 border border-white/10"
                        style={{ gridTemplateColumns: `repeat(${step.dpTable[0]?.length}, minmax(40px, 1fr))` }}
                    >
                        {step.dpTable.map((row, r) =>
                            row.map((val, c) => (
                                <div
                                    key={`dp-${r}-${c}`}
                                    className="h-10 flex items-center justify-center bg-black/40 rounded border border-white/5 text-xs text-white"
                                >
                                    {val}
                                </div>
                            ))
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
