import { Mail, MapPin, Phone, Clock, Send } from "lucide-react";
import { Button } from "../components/Button";
import { useState } from "react";

export function KontakPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    alert("Terima kasih! Pesan Anda telah terkirim. Kami akan segera menghubungi Anda.");
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#7a9b76] to-[#1e3a5f] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="mb-6">Hubungi Kami</h1>
            <p className="text-xl text-white/90">
              Punya pertanyaan atau ingin bergabung? Kami siap membantu Anda
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 bg-[#faf7f2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Contact Information */}
            <div className="lg:col-span-2">
              <h2 className="mb-6 text-[#7d2c2f]">Informasi Kontak</h2>
              <p className="text-lg text-[#2d2d2d]/80 mb-8">
                Kami siap melayani dan menjawab pertanyaan Anda seputar komunitas,
                keanggotaan, dan kemitraan UMKM.
              </p>
              <br />

              <div className="space-y-6">
                {/* Address */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7a9b76] to-[#628a5d] flex items-center justify-center">
                      <MapPin className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#2d2d2d] mb-1">Alamat</div>
                    <p className="text-[#8b6f47]">
                      Jalan Sungai Baru RT.02 RW. 01 No. 69<br />
                      Banjarmasin Tengah <br />
                      Kalimantan Selatan 70233
                    </p>
                  </div>
                </div>
                {/* Phone */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#d4a574] to-[#c39563] flex items-center justify-center">
                      <Phone className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#2d2d2d] mb-1">Telepon</div>
                    <p className="text-[#8b6f47]">+62 821 5678 9012</p>
                    <p className="text-[#8b6f47]">+62 511 3344 567</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#7d2c2f] to-[#6b2427] flex items-center justify-center">
                      <Mail className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#2d2d2d] mb-1">Email</div>
                    <p className="text-[#8b6f47]">info@kriyaketupat-bjm.id</p>
                    <p className="text-[#8b6f47]">kemitraan@kriyaketupat-bjm.id</p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#1e3a5f] to-[#152a47] flex items-center justify-center">
                      <Clock className="text-white" size={24} />
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-[#2d2d2d] mb-1">Jam Operasional</div>
                    <p className="text-[#8b6f47]">Senin - Jumat: 08.00 - 17.00 WITA</p>
                    <p className="text-[#8b6f47]">Sabtu: 08.00 - 14.00 WITA</p>
                    <p className="text-[#8b6f47]">Minggu & Libur: Tutup</p>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 aspect-video rounded-2xl overflow-hidden shadow-lg">
                <div className="w-full h-full bg-gradient-to-br from-[#7a9b76] to-[#1e3a5f] flex items-center justify-center text-white">
                  <div className="text-center">
                    <MapPin size={48} className="mx-auto mb-4 opacity-50" />
                    <p className="opacity-75">Peta Lokasi</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-3xl shadow-xl p-8">
                <h3 className="mb-6 text-[#7d2c2f]">Kirim Pesan</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-[#2d2d2d] mb-2">
                      Nama Lengkap *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#e8dcc4] focus:border-[#7d2c2f] outline-none transition-colors"
                      placeholder="Masukkan nama lengkap Anda"
                    />
                  </div>

                  {/* Email & Phone */}
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#2d2d2d] mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#e8dcc4] focus:border-[#7d2c2f] outline-none transition-colors"
                        placeholder="nama@email.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-[#2d2d2d] mb-2">
                        Nomor Telepon *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#e8dcc4] focus:border-[#7d2c2f] outline-none transition-colors"
                        placeholder="+62 xxx xxxx xxxx"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-[#2d2d2d] mb-2">
                      Perihal *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#e8dcc4] focus:border-[#7d2c2f] outline-none transition-colors cursor-pointer"
                    >
                      <option value="">Pilih perihal</option>
                      <option value="keanggotaan">Pendaftaran Keanggotaan</option>
                      <option value="kemitraan">Kemitraan UMKM</option>
                      <option value="pelatihan">Informasi Pelatihan</option>
                      <option value="produk">Pembelian Produk</option>
                      <option value="lainnya">Lainnya</option>
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-[#2d2d2d] mb-2">
                      Pesan *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#e8dcc4] focus:border-[#7d2c2f] outline-none transition-colors resize-none"
                      placeholder="Tulis pesan Anda di sini..."
                    />
                  </div>

                  {/* Submit Button */}
                  <Button size="lg" className="w-full">
                    <Send size={20} className="mr-2" />
                    Kirim Pesan
                  </Button>

                  <p className="text-sm text-[#8b6f47] text-center">
                    * Wajib diisi. Kami akan merespons dalam 1-2 hari kerja.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#7d2c2f]">Pertanyaan Umum</h2>
            <p className="text-lg text-[#2d2d2d]/70">
              Beberapa pertanyaan yang sering diajukan
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-[#faf7f2] rounded-2xl p-6 border-2 border-[#e8dcc4]">
              <h4 className="mb-2 text-[#7d2c2f]">
                Bagaimana cara bergabung dengan komunitas?
              </h4>
              <p className="text-[#8b6f47]">
                Anda dapat menghubungi kami melalui formulir di atas atau datang
                langsung ke sekretariat kami. Tim kami akan membantu proses
                pendaftaran dan memberikan informasi lengkap tentang program komunitas.
              </p>
            </div>

            <div className="bg-[#faf7f2] rounded-2xl p-6 border-2 border-[#e8dcc4]">
              <h4 className="mb-2 text-[#7d2c2f]">
                Apakah ada biaya keanggotaan?
              </h4>
              <p className="text-[#8b6f47]">
                Keanggotaan di komunitas kami bersifat gratis. Kami percaya bahwa
                pemberdayaan UMKM harus terbuka untuk semua. Namun, untuk beberapa
                program pelatihan khusus mungkin ada biaya operasional yang ringan.
              </p>
            </div>

            <div className="bg-[#faf7f2] rounded-2xl p-6 border-2 border-[#e8dcc4]">
              <h4 className="mb-2 text-[#7d2c2f]">
                Pelatihan apa saja yang tersedia?
              </h4>
              <p className="text-[#8b6f47]">
                Kami menyediakan berbagai pelatihan seperti branding digital, fotografi
                produk, e-commerce, manajemen keuangan, dan pengembangan produk. Jadwal
                pelatihan diumumkan secara berkala melalui website dan media sosial
                kami.
              </p>
            </div>

            <div className="bg-[#faf7f2] rounded-2xl p-6 border-2 border-[#e8dcc4]">
              <h4 className="mb-2 text-[#7d2c2f]">
                Bagaimana cara memesan produk dari pengrajin?
              </h4>
              <p className="text-[#8b6f47]">
                Anda dapat menghubungi langsung pengrajin melalui informasi kontak yang
                tertera di halaman showcase UMKM, atau hubungi sekretariat kami untuk
                bantuan pemesanan produk.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
