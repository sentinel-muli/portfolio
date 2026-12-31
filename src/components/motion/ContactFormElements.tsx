import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { EASINGS, DURATIONS, SPRINGS } from '../../motion/motionTokens';
import { Send, Check, Loader2 } from 'lucide-react';

interface FormFieldProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'textarea';
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  rows?: number;
  placeholder?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  required = false,
  rows = 4,
  placeholder,
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const isFloating = isFocused || value.length > 0;

  return (
    <div className="relative pt-4">
      {/* Animated Floating Label */}
      <motion.label
        htmlFor={id}
        initial={false}
        animate={{
          y: isFloating ? -18 : 12,
          scale: isFloating ? 0.85 : 1,
          color: isFocused ? '#38bdf8' : '#94a3b8',
        }}
        transition={{ duration: DURATIONS.fast, ease: EASINGS.confident }}
        className="absolute left-3.5 origin-left text-sm font-mono pointer-events-none select-none z-10"
      >
        {label} {required && <span className="text-sky-400">*</span>}
      </motion.label>

      {/* Input / Textarea */}
      {type === 'textarea' ? (
        <textarea
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          rows={rows}
          placeholder={isFocused ? placeholder : ''}
          className="w-full px-3.5 pt-4 pb-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm font-sans text-white focus:outline-none transition-colors duration-200 resize-none"
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          required={required}
          placeholder={isFocused ? placeholder : ''}
          className="w-full px-3.5 pt-4 pb-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-sm font-sans text-white focus:outline-none transition-colors duration-200"
        />
      )}

      {/* Animated Bottom Focus Line (Expands from center) */}
      <div className="absolute bottom-0 inset-x-0 h-[2px] overflow-hidden pointer-events-none rounded-b-xl">
        <motion.div
          initial={false}
          animate={{
            scaleX: isFocused ? 1 : 0,
            opacity: isFocused ? 1 : 0,
          }}
          transition={{ duration: DURATIONS.fast, ease: EASINGS.confident }}
          className="w-full h-full bg-gradient-to-r from-sky-500 via-cyan-400 to-sky-500 origin-center"
        />
      </div>
    </div>
  );
};

interface SubmitButtonProps {
  isLoading?: boolean;
  isSuccess?: boolean;
  label?: string;
  successLabel?: string;
  loadingLabel?: string;
  disabled?: boolean;
  onClick?: (e: React.FormEvent) => void;
}

export const SubmitButton: React.FC<SubmitButtonProps> = ({
  isLoading = false,
  isSuccess = false,
  label = 'Transmit Message',
  successLabel = 'Message Dispatched',
  loadingLabel = 'Establishing Uplink...',
  disabled = false,
  onClick,
}) => {
  return (
    <motion.button
      type="submit"
      disabled={disabled || isLoading || isSuccess}
      whileHover={!disabled && !isLoading ? { scale: 1.02 } : {}}
      whileTap={!disabled && !isLoading ? { scale: 0.98 } : {}}
      transition={SPRINGS.snappy}
      onClick={onClick}
      className={`relative w-full py-3.5 px-6 rounded-xl font-mono text-sm font-semibold flex items-center justify-center gap-2.5 cursor-pointer overflow-hidden transition-all shadow-lg ${
        isSuccess
          ? 'bg-emerald-600 text-white shadow-emerald-500/25'
          : disabled
            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
            : 'bg-sky-600 hover:bg-sky-500 text-white shadow-sky-600/30'
      }`}
    >
      {/* Subtle Ambient Sheen */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      {/* Button State Transition */}
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-2"
          >
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>{loadingLabel}</span>
          </motion.span>
        ) : isSuccess ? (
          <motion.span
            key="success"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-2"
          >
            <Check className="w-4 h-4 text-white" />
            <span>{successLabel}</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="flex items-center gap-2"
          >
            <span>{label}</span>
            <Send className="w-4 h-4" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};
