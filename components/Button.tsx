import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  const baseStyles = "px-8 py-3 font-display font-bold text-lg uppercase tracking-wider transition-all duration-300 relative overflow-hidden group";
  
  const variants = {
    primary: "bg-neon-lime text-black hover:bg-white",
    secondary: "bg-neon-purple text-white hover:bg-white hover:text-neon-purple",
    outline: "border-2 border-white text-white hover:bg-white hover:text-black"
  };

  return (
    <motion.button 
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseStyles} ${variants[variant]} ${className || ''}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 h-full w-full scale-0 rounded-none transition-all duration-300 group-hover:scale-100 group-hover:bg-white/20" />
    </motion.button>
  );
};