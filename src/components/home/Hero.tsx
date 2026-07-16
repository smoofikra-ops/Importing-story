import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useEffect, useState } from 'react';
import { Button } from '../ui/button';

export default function Hero() {
  const { i18n } = useTranslation();
  const isAr = i18n.language === 'ar';

  const groupsAr = [
    [
      "من المصنع في الصين...",
      "إلى مستودعنا في الرياض...",
      "ومن الرياض إلى نشاطك التجاري."
    ],
    [
      "ما تحتاج تسافر للصين...",
      "إحنا نمثلك هناك.",
      "ندور... نتفاوض... ونفحص."
    ],
    [
      "نشحن بضاعتك بأمان...",
      "ونتابعها لحظة بلحظة...",
      "حتى تستلم شحنتك."
    ]
  ];

  const groupsEn = [
    [
      "From the factory in China...",
      "To our warehouse in Riyadh...",
      "And straight to your business."
    ],
    [
      "No need to travel to China...",
      "We represent you there.",
      "We search... negotiate... inspect."
    ],
    [
      "We ship safely...",
      "Track every moment...",
      "Until you receive it."
    ]
  ];

  const groups = isAr ? groupsAr : groupsEn;

  const [currentGroupIdx, setCurrentGroupIdx] = useState(0);
  const [currentLineIdx, setCurrentLineIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    if (isDeleting) {
      // Fast delete the whole group
      timeout = setTimeout(() => {
        setDisplayedText("");
        setCurrentLineIdx(0);
        setIsDeleting(false);
        setCurrentGroupIdx((prev) => (prev + 1) % groups.length);
      }, 500); // clear time
      return () => clearTimeout(timeout);
    }

    if (currentGroupIdx >= groups.length) return;
    const currentGroup = groups[currentGroupIdx];
    
    if (currentLineIdx < currentGroup.length) {
      const fullLine = currentGroup[currentLineIdx];
      
      if (displayedText.length < fullLine.length) {
        // Typing character by character
        timeout = setTimeout(() => {
          setDisplayedText(fullLine.slice(0, displayedText.length + 1));
        }, 50); // typing speed
      } else {
        // Finished typing this line, move to next line after a short pause
        timeout = setTimeout(() => {
          setDisplayedText("");
          setCurrentLineIdx((prev) => prev + 1);
        }, 800);
      }
    } else {
      // Finished all 3 lines in the group, pause then start deleting
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, 2000);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, currentLineIdx, currentGroupIdx, isDeleting, groups]);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-multiply dark:mix-blend-screen"
        >
          <source src="https://f.top4top.io/m_3847dg77o1.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-10" />
      </div>

      <div className="container mx-auto px-4 md:px-6 z-20 h-full flex flex-col justify-center">
        <div className="max-w-3xl mx-auto md:mx-0 min-h-[250px]">
          <div className="flex flex-col gap-4 md:gap-6 font-bold text-[22px] md:text-[32px] leading-[30px] md:leading-[40px] text-foreground">
            {groups[currentGroupIdx].map((line, idx) => (
              <div key={idx} className={`min-h-[1.2em] ${idx === 2 ? 'text-accent' : ''}`}>
                {idx < currentLineIdx ? (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    {line}
                  </motion.span>
                ) : idx === currentLineIdx ? (
                  <span>
                    {displayedText}
                    <span className="animate-pulse inline-block w-[3px] h-[1em] bg-accent ml-1 align-middle" />
                  </span>
                ) : null}
              </div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-12"
          >
            <Button size="lg" className="w-full md:w-auto text-lg h-14 px-10 rounded-full bg-accent text-white hover:bg-accent/90 shadow-xl shadow-accent/20 transition-all hover:scale-105" onClick={() => {
              document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              {isAr ? 'ابدأ الآن' : 'Start Now'}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
