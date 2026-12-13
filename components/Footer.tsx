import Link from 'next/link';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-slate-800">
          {/* Institutional Identity */}
          <div className="md:col-span-5 space-y-3">
            <p className="text-xs font-semibold tracking-wide text-[#F59E0B]">
              Lembaga Legislatif Mahasiswa
            </p>
            <h2 className="font-serif text-xl sm:text-2xl font-semibold text-white">
              Dewan Perwakilan Mahasiswa HIMA IPAI Universitas Pendidikan
              Indonesia.
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Melaksanakan Fungsi Legislasi, Pengawasan, dan Penyaluran Aspirasi
              seluruh Warga Himpunan Mahasiswa Islam
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Navigasi Portal
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#beranda"
                  className="hover:text-white transition-colors"
                >
                  Beranda &amp; Statistik
                </Link>
              </li>
              <li>
                <Link
                  href="/jdih"
                  className="hover:text-white transition-colors"
                >
                  JDIH Kampus
                </Link>
              </li>
              <li>
                <Link
                  href="/#agenda"
                  className="hover:text-white transition-colors"
                >
                  Agenda Sidang Paripurna
                </Link>
              </li>
              <li>
                <Link
                  href="/alat-kelengkapan-dewan"
                  className="hover:text-white transition-colors"
                >
                  Profil Alat Kelengkapan
                </Link>
              </li>
              <li>
                <Link
                  href="/e-aspirasi"
                  className="hover:text-white transition-colors"
                >
                  Kanal E-Aspirasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Secretariat & Official Contacts */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Sekretariat Parlemen
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Gedung Geugeut Winda Ruang Sekretariat HIMA IPAI, Jl. Dr.
                  Setiabudi No.229, Sukasari, Bandung Jawa Barat.
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#F59E0B] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="mailto:sekretariat@dpm.unusantara.ac.id"
                  className="hover:text-white transition-colors"
                >
                  sekretariat@dpm.unusantara.ac.id
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#F59E0B] shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-nums">
                  (021) 555-0194 · Senin–Jumat, 09.00–16.30 WIB
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © 2026 DPM HIMA IPAI. Seluruh hak cipta dilindungi.
          </p>
          <p>
            Pusat Data, Informasi Hukum, dan Transparansi Parlemen Mahasiswa
          </p>
        </div>
      </div>
    </footer>
  );
}
