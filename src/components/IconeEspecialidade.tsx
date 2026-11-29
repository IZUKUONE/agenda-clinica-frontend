import { Baby, Bone, Brain, Dna, Droplet, Eye, Hand, Heart, Salad, Smile, Stethoscope, Wind } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const icones: Record<string, LucideIcon> = {
  Cardiologia: Heart,
  Neurologia: Brain,
  Hematologia: Droplet,
  Pneumologia: Wind,
  Ortopedia: Bone,
  Endocrinologia: Dna,
  Oftalmologia: Eye,
  Odontologia: Smile,
  Pediatria: Baby,
  Gastroenterologia: Salad,
  'Clínica Geral': Stethoscope,
  Dermatologia: Hand,
};

export default function IconeEspecialidade({ nome, className }: { nome: string; className?: string }) {
  const Icone = icones[nome] ?? Stethoscope;
  return <Icone aria-hidden className={className} strokeWidth={1.75} />;
}
