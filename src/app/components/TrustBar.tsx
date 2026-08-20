import { Users, Briefcase, TrendingUp, CheckCircle } from "lucide-react";

export function TrustBar() {
  const stats = [
    {
      label: "Total IKM Terdaftar",
      value: "3,450+",
      icon: Users,
    },
    {
      label: "Serapan Tenaga Kerja",
      value: "15,200+",
      icon: Briefcase,
    },
    {
      label: "Total Nilai Investasi",
      value: "Rp 1.2T",
      icon: TrendingUp,
    },
  ];

  return (
    <section className="bg-slate-50 dark:bg-slate-900/50 border-y border-border/50 py-8 relative z-20 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 divide-y md:divide-y-0 md:divide-x divide-border/50">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center justify-center text-center px-4">
              <stat.icon className="w-6 h-6 text-teal-500 mb-3 opacity-80" />
              <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-xs md:text-sm text-muted-foreground font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
