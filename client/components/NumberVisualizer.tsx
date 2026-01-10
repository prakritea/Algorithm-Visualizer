import { motion } from 'framer-motion';
import { NumberVisualizationStep } from '@/lib/visualizationTypes';

interface NumberVisualizerProps {
    step: NumberVisualizationStep;
}

export function NumberVisualizer({ step }: NumberVisualizerProps) {
    if (!step) return null;

    return (
        <div className="w-full h-full flex flex-col items-center justify-center p-8 gap-8 bg-[#0a0a0a]">
            {step.operation && (
                <div className="text-xl text-cyan-400 font-bold mb-4 animate-pulse">
                    {step.operation}
                </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4">
                {step.sequence.map((num, i) => {
                    const isHighlighted = step.highlightedIndices.includes(i);
                    const isCurrent = step.currentValue === num;

                    return (
                        <motion.div
                            key={`num-${i}`}
                            initial={false}
                            animate={{
                                backgroundColor: isCurrent ? '#00ffff' : isHighlighted ? '#9333ea' : '#1f2937',
                                scale: isCurrent ? 1.2 : 1,
                                boxShadow: isCurrent ? '0 0 20px #00ffff80' : 'none'
                            }}
                            className="w-16 h-16 flex items-center justify-center rounded-2xl border border-white/10 text-2xl font-bold text-white shadow-2xl"
                        >
                            {num}
                        </motion.div>
                    );
                })}
            </div>

            {step.dpTable && (
                <div className="mt-12 w-full max-w-4xl p-6 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-xl">
                    <span className="text-sm text-gray-400 font-mono uppercase tracking-widest block mb-4 text-center">Computation State</span>
                    {Array.isArray(step.dpTable[0]) ? (
                        // 2D DP Table
                        <div
                            className="grid gap-2"
                            style={{ gridTemplateColumns: `repeat(${(step.dpTable as number[][])[0].length}, minmax(50px, 1fr))` }}
                        >
                            {(step.dpTable as number[][]).map((row, r) =>
                                row.map((val, c) => (
                                    <div
                                        key={`dp-${r}-${c}`}
                                        className="h-12 flex items-center justify-center bg-black/40 rounded-lg border border-white/5 text-sm text-white"
                                    >
                                        {val === Infinity ? '∞' : val}
                                    </div>
                                ))
                            )}
                        </div>
                    ) : (
                        // 1D DP Array
                        <div className="flex flex-wrap justify-center gap-2">
                            {(step.dpTable as number[]).map((val, idx) => (
                                <div
                                    key={`dp-idx-${idx}`}
                                    className="w-12 h-12 flex items-center justify-center bg-black/40 rounded-lg border border-white/5 text-sm text-white"
                                >
                                    {val === Infinity ? '∞' : val}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
