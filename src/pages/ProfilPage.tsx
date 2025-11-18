import { Users, Target, Heart, TrendingUp, Award, BookOpen } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ProfilPage() {
  const organizationStructure = [
    { role: "Ketua Komunitas", name: "Elisa Rahmawati Suryanah" },
    { role: "Wakil Ketua", name: "Ahmad Fauzi, M.M." },
    { role: "Sekretaris", name: "Noor Jannah, S.Sos." },
    { role: "Bendahara", name: "Muhammad Rizki, S.E." },
    { role: "Koordinator Pelatihan", name: "Rahma Wati, S.Pd." },
    { role: "Koordinator Pemasaran", name: "Bambang Hermawan" },
  ];

  const activities = [
    {
      id: 1,
      title: "Pelatihan Branding Digital",
      date: "15 Januari 2025",
      image: "https://images.unsplash.com/photo-1555069855-e580a9adbf43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21tdW5pdHklMjBtZWV0aW5nJTIwd29ya3Nob3B8ZW58MXx8fHwxNzYzMzcwNDI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 2,
      title: "Workshop Fotografi Produk",
      date: "22 Januari 2025",
      image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMHdvcmtzaG9wJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 3,
      title: "Pameran UMKM Lokal",
      date: "5 Februari 2025",
      image: "https://images.unsplash.com/photo-1695464683322-4bf329fbc573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGhhbmRpY3JhZnR8ZW58MXx8fHwxNzYzMzgyOTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 4,
      title: "Pelatihan E-Commerce",
      date: "12 Februari 2025",
      image: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHdlYXZpbmclMjBjcmFmdHxlbnwxfHx8fDE3NjMzODI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 5,
      title: "Gathering Pengrajin Sasirangan",
      date: "20 Februari 2025",
      image: "https://images.unsplash.com/photo-1761516659497-8478e39d2b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWFuJTIwYmF0aWslMjBwYXR0ZXJufGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 6,
      title: "Seminar Kewirausahaan",
      date: "28 Februari 2025",
      image: "https://images.unsplash.com/photo-1589051079002-b140a970f568?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya2luZyUyMGhhbmRzfGVufDF8fHx8MTc2MzM4MjkyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const stats = [
    {
      icon: Users,
      value: "250+",
      label: "Anggota Komunitas",
      color: "from-[#7a9b76] to-[#628a5d]",
    },
    {
      icon: BookOpen,
      value: "75+",
      label: "Program Pelatihan",
      color: "from-[#d4a574] to-[#c39563]",
    },
    {
      icon: TrendingUp,
      value: "180+",
      label: "UMKM Terlibat",
      color: "from-[#7d2c2f] to-[#6b2427]",
    },
    {
      icon: Award,
      value: "12",
      label: "Penghargaan Diterima",
      color: "from-[#1e3a5f] to-[#152a47]",
    },
  ];

  const missions = [
    {
      icon: Target,
      title: "Pemberdayaan UMKM",
      description: "Meningkatkan kapasitas dan daya saing UMKM lokal melalui pelatihan dan pendampingan bisnis berkelanjutan",
    },
    {
      icon: Heart,
      title: "Pelestarian Budaya",
      description: "Melestarikan warisan budaya lokal melalui pengembangan produk kerajinan tradisional yang inovatif",
    },
    {
      icon: TrendingUp,
      title: "Pertumbuhan Ekonomi",
      description: "Mendorong pertumbuhan ekonomi lokal dengan membuka akses pasar dan peluang kemitraan",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#7d2c2f] to-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="mb-6">Profil Komunitas</h1>
            <p className="text-xl text-white/90">
              Mengenal lebih dekat Komunitas Kriya Ketupat Banjarmasin, struktur
              organisasi, dan pencapaian kami dalam memberdayakan UMKM lokal
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="inline-block px-4 py-2 rounded-full bg-[#e8dcc4] text-[#7d2c2f] mb-4">
                Visi Kami
              </div>
              <h2 className="mb-6 text-[#7d2c2f]">
                Menjadi Pusat Pemberdayaan UMKM Terbaik
              </h2>
              <p className="text-lg text-[#2d2d2d]/80 mb-6">
                Kami bercita-cita menjadi pusat pemberdayaan UMKM terbaik di Kalimantan
                Selatan yang mampu mengintegrasikan kearifan lokal dengan inovasi
                modern untuk menciptakan produk berkualitas tinggi dan berdaya saing
                global.
              </p>
              <p className="text-lg text-[#2d2d2d]/80">
                Melalui kolaborasi yang kuat antara pengrajin, pemerintah, dan sektor
                swasta, kami membangun ekosistem UMKM yang berkelanjutan dan inklusif.
              </p>
            </div>
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 rounded-full bg-[#e8dcc4] text-[#7d2c2f] mb-4">
                Misi Kami
              </div>
              {missions.map((mission, index) => {
                const Icon = mission.icon;
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a9b76] to-[#7d2c2f] flex items-center justify-center">
                        <Icon className="text-white" size={24} />
                      </div>
                    </div>
                    <div>
                      <h4 className="mb-2 text-[#2d2d2d]">{mission.title}</h4>
                      <p className="text-[#8b6f47]">{mission.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f]">Statistik Komunitas</h2>
            <p className="text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
              Pencapaian kami dalam memberdayakan UMKM dan pengrajin lokal
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all text-center"
                >
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="text-white" size={28} />
                  </div>
                  <div className="text-4xl font-bold text-[#7d2c2f] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-[#8b6f47]">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Organization Structure */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f]">Struktur Organisasi</h2>
            <p className="text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
              Tim yang berdedikasi dalam memajukan komunitas dan memberdayakan UMKM
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {organizationStructure.map((member, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#faf7f2] to-[#e8dcc4] rounded-2xl p-6 border-2 border-[#d4a574]/20"
              >
                <div className="text-sm text-[#7d2c2f] font-semibold mb-2">
                  {member.role}
                </div>
                <div className="text-lg font-semibold text-[#2d2d2d]">
                  {member.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities Gallery */}
      <section className="py-20 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f]">Dokumentasi Kegiatan</h2>
            <p className="text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
              Berbagai kegiatan pelatihan dan pemberdayaan yang telah kami laksanakan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="text-sm text-[#7d2c2f] mb-2">{activity.date}</div>
                  <h4 className="text-[#2d2d2d]">{activity.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#7a9b76] to-[#1e3a5f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Ingin Bergabung dengan Kami?</h2>
          <p className="text-xl mb-10 text-white/90">
            Mari bersama-sama membangun komunitas UMKM yang lebih kuat dan berkelanjutan
          </p>
          <button className="px-8 py-4 bg-white text-[#7d2c2f] rounded-full font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl">
            Hubungi Kami Sekarang
          </button>
        </div>
      </section>
    </div>
  );
}
