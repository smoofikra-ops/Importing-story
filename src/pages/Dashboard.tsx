import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="wrap !max-w-3xl py-8 sm:py-12">
      <h1 className="page-title">حساب التاجر</h1>
      <p className="lead mt-2">حساب التاجر وتسجيل الدخول غير متاحين حاليًا. إلى أن نفعّلهما، تقدر تتابع طلباتك من هنا:</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link to="/tracking" className="btn btn-primary">تتبع شحنة</Link>
        <Link to="/request" className="btn btn-line">طلب جديد</Link>
        <Link to="/contact" className="btn btn-line">تواصل معنا</Link>
      </div>
    </div>
  );
}
