import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'نبتتي',
  description: 'تطبيق إدارة النباتات المنزلية',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Navbar />
        <main className="container mt-4">
          {children}
        </main>
      </body>
    </html>
  );
}