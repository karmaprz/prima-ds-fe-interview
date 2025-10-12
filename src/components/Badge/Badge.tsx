import './Badge.css';
import { BadgeProps } from './types';

export const Badge = ({ label, variant = 'neutral' }: BadgeProps) => {
  return <span className={`badge badge--${variant}`}>{label}</span>;
};
