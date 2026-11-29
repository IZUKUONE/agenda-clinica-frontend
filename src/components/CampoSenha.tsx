'use client';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

type Props = {
  id: string; label: string; value: string; onChange: (v: string) => void;
  placeholder?: string; autoComplete?: string; minLength?: number; extra?: React.ReactNode;
};

export default function CampoSenha({ id, label, value, onChange, placeholder, autoComplete, minLength, extra }: Props) {
  const [ver, setVer] = useState(false);
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium">{label}</label>
        {extra}
      </div>
      <div className="relative">
        <input id={id} type={ver ? 'text' : 'password'} required autoComplete={autoComplete} minLength={minLength} placeholder={placeholder}
          className="input pr-11" value={value} onChange={(e) => onChange(e.target.value)} />
        <button type="button" onClick={() => setVer(!ver)} aria-label={ver ? 'Ocultar senha' : 'Mostrar senha'} aria-pressed={ver}
          className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md p-2 text-brand hover:bg-brand-soft">
          {ver ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
        </button>
      </div>
    </div>
  );
}
