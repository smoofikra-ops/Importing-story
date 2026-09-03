import { Link } from 'react-router-dom';
import { Instagram, Twitter, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-gradient-to-b from-background to-secondary/30 pt-16 pb-8 border-t border-border mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="font-bold text-3xl tracking-tight text-foreground">نمو تاجر</span>
            </Link>
            <p className="text-muted-foreground mb-6 leading-relaxed font-medium">
              منصة نمو متكاملة للتجار في السعودية. نساعدك في البحث، الشراء، والتوريد من المورد إلى بابك لتنمية تجارتك.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-accent text-accent hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-accent text-accent hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/50 flex items-center justify-center hover:bg-accent text-accent hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div className="md:hidden space-y-4">
            <details className="group border border-border rounded-xl bg-background overflow-hidden">
              <summary className="flex items-center justify-between p-4 font-bold text-lg text-foreground cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                تواصل معنا
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="p-4 pt-0">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <Phone className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-medium" dir="ltr">+966 50 000 0000</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <Mail className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-medium">hello@nomutajer.com</span>
                  </li>
                  <li className="flex items-start gap-3 text-muted-foreground">
                    <MapPin className="w-5 h-5 text-accent shrink-0" />
                    <span className="font-medium">الرياض، المملكة العربية السعودية</span>
                  </li>
                </ul>
              </div>
            </details>

            <details className="group border border-border rounded-xl bg-background overflow-hidden">
              <summary className="flex items-center justify-between p-4 font-bold text-lg text-foreground cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                روابط سريعة
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="p-4 pt-0">
                <ul className="space-y-3">
                  <li><a href="/#services" className="text-muted-foreground hover:text-accent transition-colors font-medium">الخدمات</a></li>
                  <li><Link to="/tracking" className="text-muted-foreground hover:text-accent transition-colors font-medium">تتبع الشحنة</Link></li>
                  <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">أكاديمية نمو تاجر</Link></li>
                  <li><Link to="/dashboard" className="text-muted-foreground hover:text-accent transition-colors font-medium">حسابي</Link></li>
                </ul>
              </div>
            </details>

            <details className="group border border-border rounded-xl bg-background overflow-hidden">
              <summary className="flex items-center justify-between p-4 font-bold text-lg text-foreground cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                مصادر المتاجر
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="p-4 pt-0">
                <ul className="space-y-3">
                  <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">كيف تستورد بأمان؟</Link></li>
                  <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">دليل الموردين</Link></li>
                  <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">كيف تتجنب الاحتيال</Link></li>
                  <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">تنمية تجارتك</Link></li>
                </ul>
              </div>
            </details>

            {/* Collapsible Policies Section (Mobile) */}
            <details className="group border border-border rounded-xl bg-background overflow-hidden">
              <summary className="flex items-center justify-between p-4 font-bold text-lg text-foreground cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                السياسات
                <span className="transition group-open:rotate-180">
                  <svg fill="none" height="24" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" width="24"><path d="M6 9l6 6 6-6"></path></svg>
                </span>
              </summary>
              <div className="p-4 pt-0">
                <ul className="space-y-3">
                  <li><a href="#terms" className="text-muted-foreground hover:text-accent transition-colors font-medium">شروط الاستخدام</a></li>
                  <li><a href="#privacy" className="text-muted-foreground hover:text-accent transition-colors font-medium">سياسة الخصوصية</a></li>
                  <li><a href="#warranty" className="text-muted-foreground hover:text-accent transition-colors font-medium">سياسة الضمان</a></li>
                  <li><a href="#refund" className="text-muted-foreground hover:text-accent transition-colors font-medium">سياسة الاستبدال والاسترجاع</a></li>
                  <li><a href="#shipping" className="text-muted-foreground hover:text-accent transition-colors font-medium">سياسة الشحن</a></li>
                  <li><a href="#payment" className="text-muted-foreground hover:text-accent transition-colors font-medium">سياسة الدفع</a></li>
                </ul>
              </div>
            </details>
          </div>
          
          <div className="hidden md:block">
            <h4 className="font-bold text-lg mb-6 text-foreground">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="font-medium" dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="font-medium">hello@nomutajer.com</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span className="font-medium">الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
          
          <div className="hidden md:block">
            <h4 className="font-bold text-lg mb-6 text-foreground">روابط سريعة</h4>
            <ul className="space-y-3">
              <li><a href="/#services" className="text-muted-foreground hover:text-accent transition-colors font-medium">الخدمات</a></li>
              <li><Link to="/tracking" className="text-muted-foreground hover:text-accent transition-colors font-medium">تتبع الشحنة</Link></li>
              <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">أكاديمية نمو تاجر</Link></li>
              <li><Link to="/dashboard" className="text-muted-foreground hover:text-accent transition-colors font-medium">حسابي</Link></li>
            </ul>
          </div>

          <div className="hidden md:block">
            <h4 className="font-bold text-lg mb-6 text-foreground">مصادر المتاجر</h4>
            <ul className="space-y-3">
              <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">كيف تستورد بأمان؟</Link></li>
              <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">دليل الموردين</Link></li>
              <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">كيف تتجنب الاحتيال</Link></li>
              <li><Link to="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">تنمية تجارتك</Link></li>
            </ul>
          </div>
        </div>

        {/* Collapsible Policies Section (Desktop) */}
        <div className="hidden md:block mb-10 border-t border-border/80 pt-6">
          <details className="group border border-border/70 rounded-2xl bg-white/50 p-4 transition-all">
            <summary className="flex items-center justify-between font-bold text-base text-foreground cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-accent" />
                <span>السياسات والشروط</span>
              </div>
              <span className="text-sm text-accent transition-transform group-open:rotate-180">
                <svg fill="none" height="20" shapeRendering="geometricPrecision" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="20"><path d="M6 9l6 6 6-6"></path></svg>
              </span>
            </summary>
            <div className="pt-4 mt-3 border-t border-border/50">
              <div className="grid grid-cols-3 lg:grid-cols-6 gap-3 text-sm">
                <a href="#terms" className="text-muted-foreground hover:text-accent transition-colors font-medium py-1">شروط الاستخدام</a>
                <a href="#privacy" className="text-muted-foreground hover:text-accent transition-colors font-medium py-1">سياسة الخصوصية</a>
                <a href="#warranty" className="text-muted-foreground hover:text-accent transition-colors font-medium py-1">سياسة الضمان</a>
                <a href="#refund" className="text-muted-foreground hover:text-accent transition-colors font-medium py-1">سياسة الاستبدال والاسترجاع</a>
                <a href="#shipping" className="text-muted-foreground hover:text-accent transition-colors font-medium py-1">سياسة الشحن</a>
                <a href="#payment" className="text-muted-foreground hover:text-accent transition-colors font-medium py-1">سياسة الدفع</a>
              </div>
            </div>
          </details>
        </div>
        
        <div className="border-t border-border pt-8 text-center text-muted-foreground/80 text-sm font-medium flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 منصة نمو تاجر. جميع الحقوق محفوظة.</p>
          
          {/* NmoLabs Credit with warm brand accent for the heart */}
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground font-medium">
            <span>صُنع بـ</span>
            <span className="text-gold font-bold inline-block animate-pulse">♥</span>
            <span>بواسطة</span>
            <a 
              href="https://nmolabs.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-accent hover:underline font-bold transition-colors"
            >
              NmoLabs
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
