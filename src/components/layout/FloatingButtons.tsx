import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Moon, Sun } from 'lucide-react';

export default function FloatingButtons() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setIsDark(isDarkMode);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          setIsDark(document.documentElement.classList.contains('dark'));
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const newTheme = isDark ? 'light' : 'dark';
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', newTheme);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <motion.button
        onClick={toggleTheme}
        whileHover={{ scale: 1.1, opacity: 1 }}
        className="w-12 h-12 rounded-full bg-white dark:bg-white/10 backdrop-blur-md border border-slate-200 dark:border-white/20 flex items-center justify-center text-slate-900 dark:text-foreground opacity-80 dark:opacity-50 transition-colors shadow-lg dark:shadow-[0_0_15px_rgba(255,255,255,0)] hover:dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
      >
        {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </motion.button>

      <motion.a
        href="tel:+123456789"
        whileHover={{ scale: 1.1, backgroundColor: '#10B981', opacity: 1, color: '#fff' }}
        className="w-12 h-12 rounded-full bg-white dark:bg-white/10 backdrop-blur-md border border-slate-200 dark:border-white/20 flex items-center justify-center text-slate-900 dark:text-foreground opacity-80 dark:opacity-50 transition-colors shadow-lg dark:shadow-[0_0_15px_rgba(16,185,129,0)] hover:dark:shadow-[0_0_15px_rgba(16,185,129,0.5)]"
      >
        <Phone className="w-5 h-5" />
      </motion.a>
      
      <motion.a
        href="https://wa.me/123456789"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, backgroundColor: '#25D366', opacity: 1, color: '#fff' }}
        className="w-12 h-12 rounded-full bg-white dark:bg-white/10 backdrop-blur-md border border-slate-200 dark:border-white/20 flex items-center justify-center text-slate-900 dark:text-foreground opacity-80 dark:opacity-50 transition-colors shadow-lg dark:shadow-[0_0_15px_rgba(37,211,102,0)] hover:dark:shadow-[0_0_15px_rgba(37,211,102,0.5)]"
      >
        <MessageCircle className="w-5 h-5" />
      </motion.a>
    </div>
  );
}
