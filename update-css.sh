#!/bin/bash
sed -i "s/family=Almarai:wght@300;400;700;800/family=IBM+Plex+Sans+Arabic:wght@300;400;500;600;700/g" src/index.css
sed -i "s/--font-arabic: 'Almarai'/--font-arabic: 'IBM Plex Sans Arabic'/g" src/index.css

cat << 'INNER_EOF' >> src/index.css

.glass-card {
  @apply bg-white/70 dark:bg-slate-900/40 backdrop-blur-xl border border-white/60 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out;
}
.glass-card:hover {
  @apply shadow-[0_16px_48px_rgba(0,0,0,0.08)] dark:shadow-[0_16px_48px_rgba(0,0,0,0.3)] -translate-y-1;
}
.btn-premium {
  @apply relative overflow-hidden transition-all duration-300 shadow-[0_4px_14px_0_rgba(0,0,0,0.1)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.15)] hover:scale-[1.02] active:scale-[0.98];
}
.dark .btn-premium {
  @apply shadow-[0_4px_14px_0_rgba(255,255,255,0.05)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.1)];
}
.ambient-glow {
  @apply absolute rounded-full blur-[100px] opacity-30 pointer-events-none;
}
INNER_EOF
