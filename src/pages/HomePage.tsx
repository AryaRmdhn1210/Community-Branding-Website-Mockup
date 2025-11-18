import { ArrowRight, Users, Award, Target, Sparkles } from "lucide-react";
import { Button } from "../components/Button";
import { UMKMCard } from "../components/UMKMCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const sectors = [
    {
      id: 1,
      name: "Kriya Ketupat",
      icon: "🧺",
      description: "Kerajinan anyaman ketupat tradisional",
      color: "from-[#7a9b76] to-[#628a5d]",
    },
    {
      id: 2,
      name: "Kuliner",
      icon: "🍜",
      description: "Makanan khas Banjarmasin",
      color: "from-[#d4a574] to-[#c39563]",
    },
    {
      id: 3,
      name: "Fashion",
      icon: "👗",
      description: "Busana dan aksesoris lokal",
      color: "from-[#7d2c2f] to-[#6b2427]",
    },
    {
      id: 4,
      name: "Sasirangan",
      icon: "🎨",
      description: "Kain tenun khas Kalimantan Selatan",
      color: "from-[#1e3a5f] to-[#152a47]",
    },
    {
      id: 5,
      name: "Kerajinan Tangan",
      icon: "✋",
      description: "Berbagai produk handmade berkualitas",
      color: "from-[#8b6f47] to-[#725b38]",
    },
    {
      id: 6,
      name: "Oleh-oleh",
      icon: "🎁",
      description: "Souvenir khas Banjarmasin",
      color: "from-[#7a9b76] to-[#7d2c2f]",
    },
  ];

  const featuredUMKM = [
    {
      id: 1,
      name: "Sasirangan Sari Warna",
      sector: "Sasirangan",
      location: "Banjarmasin Tengah",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1761516659497-8478e39d2b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWFuJTIwYmF0aWslMjBwYXR0ZXJufGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 2,
      name: "Anyaman Berkah",
      sector: "Kriya Ketupat",
      location: "Banjarmasin Utara",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHdlYXZpbmclMjBjcmFmdHxlbnwxfHx8fDE3NjMzODI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      id: 3,
      name: "Kuliner Nasi Kuning Ibu Sri",
      sector: "Kuliner",
      location: "Banjarmasin Selatan",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1759663783558-fa350d7a6734?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwY3VsaW5hcnklMjBtYXJrZXR8ZW58MXx8fHwxNzYzMzgyOTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1e3a5f] via-[#7d2c2f] to-[#8b6f47] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.828-1.415 1.415L51.8 0h2.827zM5.373 0l-.83.828L5.96 2.243 8.2 0H5.374zM48.97 0l3.657 3.657-1.414 1.414L46.143 0h2.828zM11.03 0L7.372 3.657 8.787 5.07 13.857 0H11.03zm32.284 0L49.8 6.485 48.384 7.9l-7.9-7.9h2.83zM16.686 0L10.2 6.485 11.616 7.9l7.9-7.9h-2.83zm20.97 0l9.315 9.314-1.414 1.414L34.828 0h2.83zM22.344 0L13.03 9.314l1.414 1.414L25.172 0h-2.83zM32 0l12.142 12.142-1.414 1.414L30 .828 17.272 13.556 15.858 12.14 28 0zm5.656 0L50.142 12.485 48.728 13.9 35.83 1h1.827zm-15.312 0L9.858 12.485 11.272 13.9 24.17 1h-1.827z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Sparkles size={18} className="text-[#d4a574]" />
              <span className="text-sm">Memberdayakan UMKM Banjarmasin</span>
            </div>
            <h1 className="mb-6">
              Komunitas Kriya Katupat Banjarmasin
            </h1>
            <p className="text-xl mb-8 text-white/90">
              Mewujudkan UMKM Inovatif dan Berkelanjutan
            </p>
            <p className="text-lg mb-10 text-white/80 leading-relaxed">
              Platform kolaboratif yang menghubungkan pengrajin lokal dengan peluang
              bisnis, pelatihan, dan jaringan komunitas untuk mendorong pertumbuhan
              UMKM berkelanjutan di Banjarmasin.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" onClick={() => onNavigate("profil")}>
                Lihat Profil Komunitas
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button size="lg" className=" text-white hover:text-[#ffffff]">
                Gabung Menjadi Mitra
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-[#7d2c2f]">Tentang Komunitas Kami</h2>
              <br />
              <p className="mb-6 text-lg text-[#2d2d2d]/80">
                Komunitas Kriya Katupat Banjarmasin didirikan pada tahun 2018 dengan
                misi memberdayakan pengrajin lokal dan UMKM di wilayah Banjarmasin.
                Kami percaya bahwa warisan budaya dan kearifan lokal adalah aset
                berharga yang perlu dilestarikan dan dikembangkan.
              </p>
              <p className="mb-8 text-lg text-[#2d2d2d]/80">
                Melalui program pelatihan, pendampingan bisnis, dan akses pasar, kami
                membantu ratusan pengrajin untuk meningkatkan kualitas produk,
                memperluas jangkauan pasar, dan menciptakan dampak ekonomi positif
                bagi masyarakat.
              </p>
              <br />
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7a9b76] to-[#628a5d] flex items-center justify-center mx-auto mb-3">
                    <Users className="text-white" size={28} />
                  </div>
                  <div className="text-3xl font-bold text-[#7d2c2f]">250+</div>
                  <div className="text-sm text-[#8b6f47]">Anggota Aktif</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#d4a574] to-[#c39563] flex items-center justify-center mx-auto mb-3">
                    <Award className="text-white" size={28} />
                  </div>
                  <div className="text-3xl font-bold text-[#7d2c2f]">75+</div>
                  <div className="text-sm text-[#8b6f47]">Pelatihan</div>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7d2c2f] to-[#6b2427] flex items-center justify-center mx-auto mb-3">
                    <Target className="text-white" size={28} />
                  </div>
                  <div className="text-3xl font-bold text-[#7d2c2f]">180+</div>
                  <div className="text-sm text-[#8b6f47]">UMKM Terlibat</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1544928147-79a2dbc1f389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMHdvcmtzaG9wJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Komunitas Workshop"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#d4a574] text-white p-6 rounded-2xl shadow-xl max-w-xs">
                <p className="font-semibold mb-2">Visi Kami</p>
                <p className="text-sm">
                  Menjadi pusat pemberdayaan UMKM terbaik di Kalimantan Selatan
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sectors Section */}
      <section className="py-20 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f] text-center">Fokus Sektor UMKM</h2>
            <p className="text-lg text-[#2d2d2d]/70 max-w-xl mx-auto text-center">
              Kami mendukung berbagai sektor usaha lokal untuk berkembang dan
              bersaing di pasar modern
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sectors.map((sector) => (
              <div
                key={sector.id}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all cursor-pointer group hover:-translate-y-1"
              >
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${sector.color} flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                  {sector.icon}
                </div>
                <h4 className="mb-2 text-[#2d2d2d]">{sector.name}</h4>
                <p className="text-[#8b6f47]">{sector.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured UMKM */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f]">Pengrajin Unggulan</h2>
            <p className="text-center text-[#2d2d2d]/70 max-w-2xl mx-auto">
              Kenali para pengrajin terbaik yang telah berkontribusi dalam memajukan
              ekonomi kreatif Banjarmasin
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredUMKM.map((umkm) => (
              <UMKMCard key={umkm.id} {...umkm} onClick={() => onNavigate("umkm")} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" onClick={() => onNavigate("umkm")}>
              Lihat Semua UMKM
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#7a9b76] to-[#1e3a5f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Bergabunglah dengan Komunitas Kami</h2>
          <p className="text-xl mb-10 text-white/90">
            Mari bersama-sama membangun UMKM yang lebih kuat dan berkelanjutan untuk
            masa depan Banjarmasin yang lebih cerah
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="bg-gray-300 text-[#7d2c2f] hover:bg-gray-400">
              Daftar Sebagai Mitra
            </Button>
            <Button size="lg" className="bg-gray-300 text-[#7d2c2f] hover:bg-gray-400">
              Hubungi Kami
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}