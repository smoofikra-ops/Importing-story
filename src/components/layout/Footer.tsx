import { Link } from 'react-router-dom';
import { Plane, Instagram, Twitter, Linkedin, Phone, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative z-10 bg-gradient-to-b from-background to-secondary pt-16 pb-8 border-t border-border mt-auto">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="font-bold text-3xl tracking-tight text-foreground">الشهيلي</span>
            </Link>
            <p className="text-muted-foreground mb-6 leading-relaxed font-medium">
              منصة متكاملة لتوفير وشحن المنتجات من الأسواق العالمية إلى السعودية.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-accent text-accent hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-accent text-accent hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center hover:bg-accent text-accent hover:text-white transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">تواصل معنا</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="font-medium" dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span className="font-medium" dir="ltr">+86 130 0000 0000 (الصين)</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span className="font-medium">info@alshuhaili.com</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-5 h-5 text-accent shrink-0" />
                <span className="font-medium">الرياض، المملكة العربية السعودية</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">روابط هامة</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="text-muted-foreground hover:text-accent transition-colors font-medium">الخدمات</a></li>
              <li><a href="/tracking" className="text-muted-foreground hover:text-accent transition-colors font-medium">تتبع الشحنة</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors font-medium">تسجيل الدخول</a></li>
              <li><a href="/knowledge" className="text-muted-foreground hover:text-accent transition-colors font-medium">مركز المعرفة</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">السياسات</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors font-medium">الشروط والأحكام</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors font-medium">سياسة الخصوصية</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors font-medium">سياسة التعويض</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-accent transition-colors font-medium">سياسة الشحن</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border pt-8 text-center text-muted-foreground/60 text-sm font-medium">
          <p>© 2026 شركة الشهيلي. جميع الحقوق محفوظة.</p>
        </div>
      </div>
    </footer>
  );
}
