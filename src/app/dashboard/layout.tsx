import AnimatedBackground from '@/components/animated-background';
import Sidebar from '@/components/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <AnimatedBackground />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <main className="relative z-10">{children}</main>
        </div>
      </div>
    </div>
  );
}
