import AnnouncementBar from './AnnouncementBar';
import Navbar from './Navbar';
import Footer from './Footer';
import ToastNotification from '../common/ToastNotification';

export default function Layout({ children }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <AnnouncementBar />
      <Navbar />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
      <ToastNotification />
    </div>
  );
}
