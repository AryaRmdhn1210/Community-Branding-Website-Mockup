import { Mail, MapPin, Phone, Facebook, Instagram, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#7a9b76] to-[#7d2c2f] flex items-center justify-center">
                <span className="text-white text-xl font-bold">KK</span>
              </div>
              <div>
                <div className="font-bold">Komunitas Kriya Ketupat</div>
                <div className="text-sm text-[#d4a574]">Banjarmasin</div>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              Mewujudkan UMKM yang inovatif dan berkelanjutan melalui pemberdayaan
              pengrajin lokal Banjarmasin.
            </p>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-4 text-[#d4a574]">Kontak Kami</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-1 flex-shrink-0 text-[#d4a574]" />
                <span className="text-sm">
                  Jalan Sungai Baru RT.02 RW. 01 No. 69 <br />
                  Banjarmasin Tengah Kalimantan Selatan 70233
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="flex-shrink-0 text-[#d4a574]" />
                <span className="text-sm">+62 811 5018 869</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="flex-shrink-0 text-[#d4a574]" />
                <span className="text-sm">dangsanakkriyakatupat@gmail.com</span>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div>
            <h4 className="mb-4 text-[#d4a574]">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4a574] transition-colors flex items-center justify-center"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4a574] transition-colors flex items-center justify-center"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#d4a574] transition-colors flex items-center justify-center"
              >
                <Youtube size={20} />
              </a>
            </div>
            <div className="mt-6">
              <p className="text-xs text-gray-400">
                Jam Operasional:<br />
                Senin - Jumat: 08.00 - 17.00 WITA<br />
                Sabtu: 08.00 - 14.00 WITA
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-sm text-gray-400">
            © 2025 Komunitas Kriya Katupat Banjarmasin. Semua hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}
