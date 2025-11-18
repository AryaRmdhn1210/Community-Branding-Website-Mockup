import { Phone, Mail, MapPin, Award } from "lucide-react";
import { TestimonialCard } from "../components/TestimonialCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Button } from "../components/Button";

export function SasiranganPage() {
  const galleryImages = [
    "https://images.unsplash.com/photo-1761516659497-8478e39d2b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWFuJTIwYmF0aWslMjBwYXR0ZXJufGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1758633854855-3059c5b48674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwdGV4dGlsZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjMzODI5Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHdlYXZpbmclMjBjcmFmdHxlbnwxfHx8fDE3NjMzODI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1589051079002-b140a970f568?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya2luZyUyMGhhbmRzfGVufDF8fHx8MTc2MzM4MjkyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1695464683322-4bf329fbc573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGhhbmRpY3JhZnR8ZW58MXx8fHwxNzYzMzgyOTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMHdvcmtzaG9wJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  ];

  const testimonials = [
    {
      name: "Hj. Siti Khadijah",
      role: "Pengrajin Sasirangan - 20 Tahun",
      content: "Bergabung dengan komunitas ini sangat membantu usaha saya. Saya mendapat banyak pelatihan dan akses ke pasar yang lebih luas.",
      image: "https://images.unsplash.com/photo-1589051079002-b140a970f568?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya2luZyUyMGhhbmRzfGVufDF8fHx8MTc2MzM4MjkyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Ibu Aminah",
      role: "Pengrajin Sasirangan - 15 Tahun",
      content: "Komunitas ini seperti keluarga besar. Kami saling berbagi ilmu dan pengalaman untuk kemajuan bersama.",
      image: "https://images.unsplash.com/photo-1544928147-79a2dbc1f389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFmdCUyMHdvcmtzaG9wJTIwY29tbXVuaXR5fGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      name: "Pak Hasan",
      role: "Pengrajin Sasirangan - 25 Tahun",
      content: "Dengan adanya pendampingan dari komunitas, produk saya bisa dijual hingga ke luar kota bahkan luar pulau.",
      image: "https://images.unsplash.com/photo-1695464683322-4bf329fbc573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGhhbmRpY3JhZnR8ZW58MXx8fHwxNzYzMzgyOTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const craftsmen = [
    {
      name: "Hj. Siti Khadijah",
      location: "Banjarmasin Tengah",
      experience: "20 tahun",
      specialty: "Motif Tradisional & Modern",
      phone: "+62 821 1234 5678",
      email: "sitikhadijah@email.com",
      image: "https://images.unsplash.com/photo-1761516659497-8478e39d2b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWFuJTIwYmF0aWslMjBwYXR0ZXJufGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      achievements: ["Juara 1 Lomba Sasirangan 2023", "Produk Terfavorit di Pameran UMKM 2024"],
    },
    {
      name: "Ibu Aminah",
      location: "Banjarmasin Utara",
      experience: "15 tahun",
      specialty: "Pewarnaan Alami",
      phone: "+62 822 2345 6789",
      email: "aminahsasirangan@email.com",
      image: "https://images.unsplash.com/photo-1758633854855-3059c5b48674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwdGV4dGlsZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjMzODI5Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      achievements: ["Penghargaan Pengrajin Terbaik 2022", "Mitra UMKM Binaan Pemkot"],
    },
    {
      name: "Pak Hasan",
      location: "Banjarmasin Barat",
      experience: "25 tahun",
      specialty: "Motif Kaligrafi",
      phone: "+62 823 3456 7890",
      email: "hasansasirangan@email.com",
      image: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHdlYXZpbmclMjBjcmFmdHxlbnwxfHx8fDE3NjMzODI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      achievements: ["Pembicara Workshop Nasional", "Produk Unggulan Export 2023"],
    },
    {
      name: "Ibu Nurlaila",
      location: "Banjarmasin Selatan",
      experience: "18 tahun",
      specialty: "Aksesoris Sasirangan",
      phone: "+62 821 4567 8901",
      email: "nurlailasasirangan@email.com",
      image: "https://images.unsplash.com/photo-1589051079002-b140a970f568?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya2luZyUyMGhhbmRzfGVufDF8fHx8MTc2MzM4MjkyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      achievements: ["Inovasi Produk Terbaik 2024", "Perintis Sasirangan Fashion Modern"],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#7d2c2f] via-[#1e3a5f] to-[#7a9b76] text-white py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M14 16H9v-2h5V9.87a4 4 0 1 1 2 0V14h5v2h-5v15.95A10 10 0 0 0 23.66 27l-3.46-2 8.2-2.2-2.9 5a12 12 0 0 1-21 0l-2.89-5 8.2 2.2-3.47 2A10 10 0 0 0 14 31.95V16zm40 40h-5v-2h5v-4.13a4 4 0 1 1 2 0V54h5v2h-5v15.95A10 10 0 0 0 63.66 67l-3.47-2 8.2-2.2-2.88 5a12 12 0 0 1-21.02 0l-2.88-5 8.2 2.2-3.47 2A10 10 0 0 0 54 71.95V56zm-39 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4zm40-40a2 2 0 1 1 0-4 2 2 0 0 1 0 4zM15 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm40 40a2 2 0 1 0 0-4 2 2 0 0 0 0 4z' fill='%23ffffff' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-block px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm mb-6">
              Warisan Budaya Kalimantan Selatan
            </div>
            <h1 className="mb-6">
              Pengrajin Sasirangan dalam Komunitas Kami
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Melestarikan dan mengembangkan kain tenun khas Banjarmasin dengan
              sentuhan inovasi modern untuk pasar global
            </p>
            <div className="grid grid-cols-3 gap-6 max-w-2xl">
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">35+</div>
                <div className="text-sm text-white/80">Pengrajin Aktif</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">150+</div>
                <div className="text-sm text-white/80">Motif Unik</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">8</div>
                <div className="text-sm text-white/80">Penghargaan</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Sasirangan */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-[#7d2c2f]">Tentang Sasirangan</h2> <br />
              <p className="text-lg text-[#2d2d2d]/80 mb-6">
                Sasirangan adalah kain tenun tradisional khas Kalimantan Selatan yang
                memiliki keunikan tersendiri. Proses pembuatannya menggunakan teknik
                jelujur (sirang) dan pewarnaan yang menghasilkan motif-motif indah
                penuh makna.
              </p>
              <p className="text-lg text-[#2d2d2d]/80 mb-6">
                Setiap motif sasirangan memiliki filosofi dan cerita tersendiri, mulai
                dari motif alam, hewan, hingga kaligrafi. Kain ini tidak hanya sekadar
                tekstil, tetapi juga merupakan representasi budaya dan identitas
                masyarakat Banjarmasin.
              </p>
              <p className="text-lg text-[#2d2d2d]/80">
                Melalui komunitas kami, para pengrajin sasirangan mendapat dukungan
                penuh untuk mengembangkan keterampilan, meningkatkan kualitas produk,
                dan memperluas jaringan pasar hingga ke mancanegara.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1761516659497-8478e39d2b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWFuJTIwYmF0aWslMjBwYXR0ZXJufGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Sasirangan"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-20 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f]">Galeri Karya Sasirangan</h2>
            <p className="text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
              Koleksi motif dan produk sasirangan dari para pengrajin terbaik kami
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="aspect-square rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all group cursor-pointer"
              >
                <ImageWithFallback
                  src={image}
                  alt={`Sasirangan ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f]">Testimoni Pengrajin</h2>
            <p className="text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
              Mendengar langsung dari para pengrajin sasirangan tentang dampak
              komunitas terhadap usaha mereka
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={index} {...testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmen Profiles */}
      <section className="py-20 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f]">Profil Pengrajin</h2>
            <p className="text-lg text-[#2d2d2d]/70 max-w-2xl mx-auto">
              Kenali para maestro sasirangan yang melestarikan warisan budaya
              Kalimantan Selatan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {craftsmen.map((craftsman, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all"
              >
                <div className="grid md:grid-cols-5">
                  <div className="md:col-span-2 aspect-square md:aspect-auto">
                    <ImageWithFallback
                      src={craftsman.image}
                      alt={craftsman.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="md:col-span-3 p-6">
                    <h3 className="mb-2 text-[#2d2d2d]">{craftsman.name}</h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-[#8b6f47]">
                        <MapPin size={16} />
                        <span className="text-sm">{craftsman.location}</span>
                      </div>
                      <div className="inline-block px-3 py-1 rounded-full bg-[#e8dcc4] text-[#7d2c2f] text-sm">
                        Pengalaman: {craftsman.experience}
                      </div>
                    </div>
                    <div className="mb-4">
                      <div className="text-sm text-[#7d2c2f] font-semibold mb-1">
                        Spesialisasi:
                      </div>
                      <div className="text-[#2d2d2d]">{craftsman.specialty}</div>
                    </div>
                    <div className="mb-4">
                      <div className="text-sm text-[#7d2c2f] font-semibold mb-2 flex items-center gap-2">
                        <Award size={16} />
                        Pencapaian:
                      </div>
                      <ul className="space-y-1">
                        {craftsman.achievements.map((achievement, idx) => (
                          <li key={idx} className="text-sm text-[#8b6f47] flex items-start gap-2">
                            <span className="text-[#d4a574] mt-1">•</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2 pt-4 border-t border-[#e8dcc4]">
                      <div className="flex items-center gap-2 text-sm text-[#8b6f47]">
                        <Phone size={14} />
                        <span>{craftsman.phone}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-[#8b6f47]">
                        <Mail size={14} />
                        <span>{craftsman.email}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#7d2c2f] to-[#1e3a5f] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="mb-6">Tertarik dengan Sasirangan Kami?</h2>
          <p className="text-xl mb-10 text-white/90">
            Hubungi para pengrajin kami untuk mendapatkan produk sasirangan berkualitas
            tinggi dengan motif yang unik dan penuh makna
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button size="lg" className="border-white text-white hover:bg-gray-400 hover:text-[#ffffff]">
              Lihat Katalog Produk
            </Button>
            <Button size="lg" className="border-white text-white hover:bg-gray-400 hover:text-[#ffffff]">
              Hubungi Pengrajin
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
