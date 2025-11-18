import { useState } from "react";
import { Search, Filter, MapPin, Phone, Mail, Star, ArrowLeft } from "lucide-react";
import { UMKMCard } from "../components/UMKMCard";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Button } from "../components/Button";

interface UMKMPageProps {
  onNavigate?: (page: string) => void;
}

export function UMKMPage({ onNavigate }: UMKMPageProps) {
  const [selectedSector, setSelectedSector] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedUMKM, setSelectedUMKM] = useState<number | null>(null);

  const sectors = ["Semua", "Sasirangan", "Kriya Ketupat", "Kuliner", "Fashion", "Kerajinan Tangan", "Oleh-oleh"];

  const umkmList = [
    {
      id: 1,
      name: "Sasirangan Sari Warna",
      sector: "Sasirangan",
      location: "Banjarmasin Tengah",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1761516659497-8478e39d2b26?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxJbmRvbmVzaWFuJTIwYmF0aWslMjBwYXR0ZXJufGVufDF8fHx8MTc2MzM4MjkyN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Pengrajin kain sasirangan dengan motif tradisional dan modern. Sudah berpengalaman lebih dari 15 tahun dalam melestarikan warisan budaya Banjarmasin.",
      address: "Jl. Sasirangan No. 12, Banjarmasin Tengah",
      phone: "+62 821 3456 7890",
      email: "sariwarna@email.com",
      products: ["Kain Sasirangan Premium", "Kemeja Sasirangan", "Tas Sasirangan", "Aksesoris"],
      testimonials: [
        { name: "Ibu Ratna", comment: "Kualitas kainnya sangat bagus dan motifnya indah!" },
        { name: "Pak Joko", comment: "Pelayanan ramah dan produk berkualitas tinggi" },
      ],
    },
    {
      id: 2,
      name: "Anyaman Berkah",
      sector: "Kriya Ketupat",
      location: "Banjarmasin Utara",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1593671186131-d58817e7dee0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMHdlYXZpbmclMjBjcmFmdHxlbnwxfHx8fDE3NjMzODI5MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Spesialis anyaman ketupat dan berbagai produk kerajinan dari bahan alami. Mengutamakan kualitas dan detail dalam setiap produk.",
      address: "Jl. Panyiuran No. 8, Banjarmasin Utara",
      phone: "+62 822 4567 8901",
      email: "anyamanberkah@email.com",
      products: ["Ketupat Hias", "Keranjang Anyaman", "Tas Rotan", "Dekorasi Rumah"],
      testimonials: [
        { name: "Ibu Siti", comment: "Anyamannya rapi dan kuat, cocok untuk hadiah" },
        { name: "Pak Ahmad", comment: "Produk berkualitas dengan harga terjangkau" },
      ],
    },
    {
      id: 3,
      name: "Kuliner Nasi Kuning Ibu Sri",
      sector: "Kuliner",
      location: "Banjarmasin Selatan",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1759663783558-fa350d7a6734?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwY3VsaW5hcnklMjBtYXJrZXR8ZW58MXx8fHwxNzYzMzgyOTI4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Nasi kuning khas Banjarmasin dengan bumbu rahasia turun temurun. Melayani pesanan untuk acara dan katering.",
      address: "Jl. Kelayan A No. 23, Banjarmasin Selatan",
      phone: "+62 823 5678 9012",
      email: "nasikuningibusri@email.com",
      products: ["Nasi Kuning Komplit", "Soto Banjar", "Kue Tradisional", "Paket Katering"],
      testimonials: [
        { name: "Ibu Linda", comment: "Enak banget! Bumbu meresap sempurna" },
        { name: "Pak Budi", comment: "Langganan untuk acara kantor, selalu puas" },
      ],
    },
    {
      id: 4,
      name: "Fashion Banua Etnik",
      sector: "Fashion",
      location: "Banjarmasin Barat",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1758633854855-3059c5b48674?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwdGV4dGlsZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjMzODI5Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Busana etnik modern dengan sentuhan budaya lokal. Desain unik dan nyaman untuk berbagai acara.",
      address: "Jl. Ahmad Yani KM 5, Banjarmasin Barat",
      phone: "+62 821 6789 0123",
      email: "banuaetnik@email.com",
      products: ["Kaftan Modern", "Gamis Etnik", "Kemeja Batik", "Aksesoris Fashion"],
      testimonials: [
        { name: "Ibu Dewi", comment: "Desainnya cantik dan bahannya adem" },
        { name: "Ibu Rina", comment: "Cocok untuk acara formal maupun casual" },
      ],
    },
    {
      id: 5,
      name: "Kerajinan Purun Mandiri",
      sector: "Kerajinan Tangan",
      location: "Banjarmasin Timur",
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1695464683322-4bf329fbc573?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGhhbmRpY3JhZnR8ZW58MXx8fHwxNzYzMzgyOTI3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Kerajinan dari purun (tanaman rawa) dengan berbagai bentuk dan fungsi. Ramah lingkungan dan berkualitas.",
      address: "Jl. Sungai Jingah No. 15, Banjarmasin Timur",
      phone: "+62 822 7890 1234",
      email: "purunmandiri@email.com",
      products: ["Tikar Purun", "Tas Purun", "Tempat Penyimpanan", "Souvenir"],
      testimonials: [
        { name: "Pak Hasan", comment: "Produk unik dan tahan lama" },
        { name: "Ibu Nana", comment: "Bagus untuk koleksi dan hadiah" },
      ],
    },
    {
      id: 6,
      name: "Oleh-oleh Banua Manis",
      sector: "Oleh-oleh",
      location: "Banjarmasin Tengah",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1589051079002-b140a970f568?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc2FuJTIwd29ya2luZyUyMGhhbmRzfGVufDF8fHx8MTc2MzM4MjkyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Pusat oleh-oleh khas Banjarmasin dengan berbagai pilihan makanan dan kerajinan tangan.",
      address: "Jl. Sudimampir No. 50, Banjarmasin Tengah",
      phone: "+62 823 8901 2345",
      email: "banuamanis@email.com",
      products: ["Kue Tradisional", "Dodol Banjar", "Gantungan Kunci", "Paket Souvenir"],
      testimonials: [
        { name: "Pak Yanto", comment: "Lengkap dan harga bersahabat" },
        { name: "Ibu Maya", comment: "Packing rapih, cocok untuk oleh-oleh" },
      ],
    },
  ];

  const filteredUMKM = umkmList.filter((umkm) => {
    const matchesSector = selectedSector === "Semua" || umkm.sector === selectedSector;
    const matchesSearch = umkm.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSector && matchesSearch;
  });

  const selectedUMKMData = selectedUMKM ? umkmList.find(u => u.id === selectedUMKM) : null;

  if (selectedUMKMData) {
    return (
      <div className="min-h-screen bg-[#faf7f2]">
        {/* Back Button */}
        <div className="bg-white border-b border-[#e8dcc4]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <button
              onClick={() => setSelectedUMKM(null)}
              className="flex items-center gap-2 text-[#7d2c2f] hover:text-[#6b2427] transition-colors"
            >
              <ArrowLeft size={20} />
              <span>Kembali ke Daftar UMKM</span>
            </button>
          </div>
        </div>

        {/* UMKM Detail */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Image */}
            <div>
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl mb-6">
                <ImageWithFallback
                  src={selectedUMKMData.image}
                  alt={selectedUMKMData.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h4 className="mb-4 text-[#7d2c2f]">Informasi Kontak</h4>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin className="text-[#7d2c2f] mt-1 flex-shrink-0" size={20} />
                    <span>{selectedUMKMData.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="text-[#7d2c2f] flex-shrink-0" size={20} />
                    <span>{selectedUMKMData.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="text-[#7d2c2f] flex-shrink-0" size={20} />
                    <span>{selectedUMKMData.email}</span>
                  </div>
                </div>
                <div className="mt-6">
                  <Button className="w-full">Hubungi Sekarang</Button>
                </div>
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="inline-block px-3 py-1 rounded-full bg-[#e8dcc4] text-[#7d2c2f] mb-4">
                {selectedUMKMData.sector}
              </div>
              <h1 className="mb-4 text-[#2d2d2d]">{selectedUMKMData.name}</h1>
              <div className="flex items-center gap-2 mb-6">
                <Star size={20} className="fill-[#d4a574] text-[#d4a574]" />
                <span className="text-xl font-semibold">{selectedUMKMData.rating}</span>
                <span className="text-[#8b6f47]">(25 ulasan)</span>
              </div>
              <p className="text-lg text-[#2d2d2d]/80 mb-8">
                {selectedUMKMData.description}
              </p>

              {/* Products */}
              <div className="bg-white rounded-2xl p-6 shadow-md mb-6">
                <h4 className="mb-4 text-[#7d2c2f]">Produk Unggulan</h4>
                <div className="grid grid-cols-2 gap-3">
                  {selectedUMKMData.products.map((product, index) => (
                    <div
                      key={index}
                      className="px-4 py-3 rounded-xl bg-[#faf7f2] border border-[#e8dcc4] text-center"
                    >
                      {product}
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonials */}
              <div className="bg-white rounded-2xl p-6 shadow-md">
                <h4 className="mb-4 text-[#7d2c2f]">Testimoni Pelanggan</h4>
                <div className="space-y-4">
                  {selectedUMKMData.testimonials.map((testimonial, index) => (
                    <div key={index} className="border-l-4 border-[#d4a574] pl-4">
                      <p className="text-[#2d2d2d] italic mb-2">"{testimonial.comment}"</p>
                      <p className="text-sm text-[#8b6f47]">- {testimonial.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf7f2]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#7a9b76] to-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="mb-6">Showcase UMKM</h1>
            <p className="text-xl text-white/90">
              Temukan berbagai UMKM unggulan dari Komunitas Kriya Ketupat Banjarmasin
            </p>
          </div>
        </div>
      </section>

      {/* Filter & Search */}
      <section className="py-8 bg-white border-b border-[#e8dcc4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b6f47]" size={20} />
              <input
                type="text"
                placeholder="Cari nama UMKM..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border-2 border-[#e8dcc4] focus:border-[#7d2c2f] outline-none transition-colors"
              />
            </div>

            {/* Sector Filter */}
            <div className="flex items-center gap-2">
              <Filter className="text-[#7d2c2f]" size={20} />
              <select
                value={selectedSector}
                onChange={(e) => setSelectedSector(e.target.value)}
                className="px-6 py-3 rounded-full border-2 border-[#e8dcc4] focus:border-[#7d2c2f] outline-none transition-colors cursor-pointer"
              >
                {sectors.map((sector) => (
                  <option key={sector} value={sector}>
                    {sector}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* UMKM Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <p className="text-[#8b6f47]">
              Menampilkan {filteredUMKM.length} UMKM
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredUMKM.map((umkm) => (
              <UMKMCard
                key={umkm.id}
                {...umkm}
                onClick={() => setSelectedUMKM(umkm.id)}
              />
            ))}
          </div>
          {filteredUMKM.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-[#8b6f47]">
                Tidak ada UMKM yang ditemukan
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
