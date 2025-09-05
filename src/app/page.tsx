import { Inter } from "next/font/google";
import Link from "next/link";
import {
  FaWhatsapp,
  FaInstagram,
  FaFacebook,
  FaTiktok,
  FaYoutube,
  FaCheckCircle,
  FaBroom,
  FaTools,
  FaWrench,
  FaPaintRoller,
  FaBuilding,
  FaHandshake,
  FaStar,
  FaMapMarkerAlt,
} from "react-icons/fa";

const inter = Inter({ subsets: ["latin"] });

const SERVICES = [
  {
    title: "Cleaning",
    desc:
      "Pembersihan rumah, kantor, kos; general cleaning; cuci AC; poles lantai; deep cleaning area sulit.",
    icon: <FaBroom className="text-2xl" />,
  },
  {
    title: "Maintenance",
    desc:
      "Perawatan gedung & fasilitas: perapihan kabel, cek instalasi listrik & AC, plumbing, perbaikan ringan.",
    icon: <FaTools className="text-2xl" />,
  },
  {
    title: "Service",
    desc:
      "Antar/ambil barang, servis elektronik ringan, bantu servis kendaraan ringan, errand harian fleksibel.",
    icon: <FaWrench className="text-2xl" />,
  },
  {
    title: "Renovasi",
    desc:
      "Cat ulang, pasang keramik, perbaikan atap, partisi, kusen; dari minor refresh sampai renovasi besar.",
    icon: <FaPaintRoller className="text-2xl" />,
  },
  {
    title: "Pembangunan",
    desc:
      "Rumah, kos, toko, aula; perencanaan, material, eksekusi; timeline jelas & pengawasan terukur.",
    icon: <FaBuilding className="text-2xl" />,
  },
  {
    title: "Kerja Sama",
    desc:
      "Vendor proyek, partnership bisnis, joint development; sistem kontrak atau retainer; laporan transparan.",
    icon: <FaHandshake className="text-2xl" />,
  },
  {
    title: "Permintaan Khusus (Sesuai Request)",
    desc:
      "Unik & out of the box: nemenin kondangan, mantau pasangan, nangkep tokek/ular/biawak, nguburin anjing ketabrak, jagain orang sakit, bodyguard dadakan, belanja subuh-subuh, bayar pajak kendaraan, nangkep kucing di plafon, pasang gas kompor, hingga hal-hal tak terpikirkan sebelumnya (selagi masuk akal & tidak kriminal).",
    icon: <FaStar className="text-2xl" />,
  },
];

const PROJECTS = [
  {
    title: "Vendor Perawatan, Renovasi & Pembangunan – Gedung PT OFI",
    desc:
      "Menjadi vendor untuk perawatan rutin, pekerjaan renovasi, hingga pembangunan di fasilitas PT OFI.",
  },
  {
    title:
      "Pengelolaan & Pengembangan Villa Beach Homestay – Pantai Ketapang, Padang Cermin",
    desc:
      "Operasional, pengembangan fasilitas, dan experience tamu pada properti tepi pantai.",
  },
  {
    title: "Pemindahan Brankas Antar Bank – BCA",
    desc: "Koordinasi, keamanan, dan eksekusi pemindahan brankas antar cabang bank.",
  },
  {
    title: "Pembangunan Kos-kosan – Area Bataranila",
    desc: "Dari persiapan lahan, struktur, finishing, hingga serah terima siap huni.",
  },
  {
    title:
      "Pembangunan Rumah, Toko & Penambahan Area Gedung – Bandar Lampung & Sekitarnya",
    desc:
      "Proyek konstruksi beragam skala dengan pengawasan kualitas dan timeline yang disiplin.",
  },
];

const CITIES = [
  "Jakarta",
  "Yogyakarta",
  "Medan",
  "Surabaya",
  "Bali",
  "Palembang",
  "Bandung",
  "Lampung",
  "Batam",
  "Makassar",
  "Malang",
  "Semarang",
  "Pekanbaru",
  "Banjarmasin",
  "Balikpapan",
];

export default function Home() {
  return (
    <main
      className={`${inter.className} relative min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-black text-white`}
    >
      {/* Decorative glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-[520px] w-[520px] rounded-full bg-blue-600/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[520px] w-[520px] rounded-full bg-purple-600/30 blur-3xl" />

      {/* Navbar */}
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-black/30 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <Link href="#" className="text-lg font-bold tracking-wide">
            Jasa Suruh
          </Link>
          <div className="hidden gap-6 text-sm md:flex">
            <a href="#layanan" className="hover:text-blue-300">Layanan</a>
            <a href="#projects" className="hover:text-blue-300">Project</a>
            <a href="#jangkauan" className="hover:text-blue-300">Jangkauan</a>
            <a href="#tim" className="hover:text-blue-300">Tim</a>
            <a href="#kontak" className="hover:text-blue-300">Kontak</a>
          </div>
          <a
            href="https://wa.me/62887437167598?text=Halo%20Jasa%20Suruh%2C%20saya%20ingin%20konsultasi"
            target="_blank"
            className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-2 text-sm font-medium shadow-lg transition-all hover:scale-105"
          >
            WhatsApp
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
        <h1 className="mb-4 text-5xl font-extrabold tracking-tight md:text-7xl">
          Jasa Suruh
        </h1>
        <p className="mb-6 text-base text-blue-300 md:text-lg font-medium">
          Siap disuruh apa saja selagi masuk akal & tidak kriminal
        </p>
        <p className="mx-auto max-w-3xl text-balance text-gray-200 md:text-xl leading-relaxed">
          Di balik hidup yang ribet, selalu ada yang bisa disederhanakan. Kamu
          nggak harus tanggung semuanya. Kami siap jadi partner yang bikin
          hidupmu lebih ringan. Karena tenang itu juga kebutuhan.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://wa.me/62887437167598?text=Halo%20Jasa%20Suruh%2C%20saya%20butuh%20bantuan"
            target="_blank"
            className="rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 font-medium shadow-lg transition-all hover:scale-105 hover:shadow-blue-500/40"
          >
            💬 Konsultasi via WA
          </a>
          <a
            href="#layanan"
            className="rounded-2xl border border-white/20 px-6 py-3 font-medium backdrop-blur-sm transition-all hover:border-white/40"
          >
            Lihat Layanan
          </a>
        </div>
      </section>

      {/* About Us */}
      <section id="aboutus" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-6 text-center text-3xl font-bold md:text-5xl">Tentang Kami</h2>
        <p className="mx-auto mb-4 max-w-4xl text-center text-gray-200 md:text-lg leading-relaxed">
          Jasa Suruh adalah unit usaha resmi dari Jasa Suruh Group yang bergerak di bidang jasa fleksibel dan profesional. Kami hadir sebagai partner solusi—bukan sekadar penyedia jasa. Dengan semangat kebersamaan dan kepercayaan, kami membantu setiap konsumen menemukan solusi tepat, cepat, dan amanah.
        </p>
        <p className="mx-auto mb-4 max-w-4xl text-center text-gray-400 md:text-base italic">
          Slogan kami: “Siap Disuruh Apa Saja — Selagi Masuk Akal & Tidak Kriminal”
        </p>
        <p className="mx-auto max-w-4xl text-center text-gray-300 md:text-base leading-relaxed">
          Kami memberdayakan tim lintas keahlian: teknisi, tukang, driver, cleaning service, hingga manajer proyek. Semua layanan dijalankan dengan prosedur profesional, kepatuhan hukum, dan etika tinggi.
        </p>
      </section>

      {/* Layanan */}
      <section id="layanan" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-5xl">Layanan Kami</h2>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg backdrop-blur-md transition-all hover:-translate-y-1 hover:bg-white/10"
            >
              <div className="mb-3 inline-flex items-center gap-3 text-blue-300">
                {s.icon}
                <h3 className="text-xl font-semibold text-white">{s.title}</h3>
              </div>
              <p className="text-sm text-gray-300">{s.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex items-start gap-2 text-xs text-gray-400">
          <FaCheckCircle className="mt-0.5" />
          <p>
            Semua layanan dilakukan sesuai prosedur keselamatan, hukum yang
            berlaku, dan etika profesional. Permintaan khusus harus tetap
            masuk akal & tidak melanggar hukum.
          </p>
        </div>
      </section>

      {/* Project */}
      <section id="projects" className="bg-gradient-to-r from-blue-950/40 to-purple-950/40 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-12 text-center text-3xl font-bold md:text-5xl">Project Kami</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <div
                key={i}
                className="overflow-hidden rounded-xl border border-white/10 bg-white/5 shadow-lg transition-all hover:-translate-y-1 hover:bg-white/10"
              >
                <div className="flex h-40 items-center justify-center bg-black/30 text-gray-400">
                  📸 Dokumentasi {i + 1}
                </div>
                <div className="p-5">
                  <h3 className="mb-1 font-semibold">{p.title}</h3>
                  <p className="text-sm text-gray-300">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Jangkauan */}
      <section id="jangkauan" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="mb-6 text-center text-3xl font-bold md:text-5xl">Jangkauan Layanan</h2>
        <p className="mx-auto mb-8 max-w-3xl text-center text-gray-300">
          Kami hadir di kota-kota besar untuk membantu Anda dan orang-orang
          terdekat: fleksibel, cepat tanggap, dan amanah.
        </p>
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-3 text-sm text-gray-200 sm:grid-cols-3 md:grid-cols-5">
          {CITIES.map((c) => (
            <div
              key={c}
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center"
            >
              <span className="inline-flex items-center justify-center gap-2">
                <FaMapMarkerAlt className="opacity-70" /> {c}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Tim & Jaringan */}
      <section id="tim" className="bg-white/5 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="mb-6 text-center text-3xl font-bold md:text-5xl">Tim & Jaringan</h2>
          <p className="mx-auto mb-8 max-w-3xl text-center text-gray-200">
            Tim dan jaringan kami tersebar, lintas kalangan dan keahlian:
            kontraktor, teknisi, tukang, tenaga kebersihan, driver, hingga
            project manager. Kami menyatukan keterampilan praktis dengan
            manajemen yang rapi untuk hasil yang dapat diandalkan.
          </p>
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-2">
            <ul className="space-y-3 text-sm text-gray-200">
              <li className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-blue-300" /> Teknis: listrik, AC, plumbing, welding, finishing bangunan</li>
              <li className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-blue-300" /> Konstruksi: pondasi, struktur, arsitektur, interior</li>
              <li className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-blue-300" /> Kebersihan & perawatan fasilitas skala rumah hingga gedung</li>
              <li className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-blue-300" /> Logistik & pengantaran aman untuk barang sensitif</li>
            </ul>
            <ul className="space-y-3 text-sm text-gray-200">
              <li className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-blue-300" /> Respons cepat, komunikasi jelas, dokumentasi berkala</li>
              <li className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-blue-300" /> Kontrak fleksibel: harian, per proyek, atau retainer</li>
              <li className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-blue-300" /> Jaminan etika kerja & kepatuhan hukum</li>
              <li className="flex items-start gap-2"><FaCheckCircle className="mt-1 text-blue-300" /> Siap menangani permintaan unik & situasi tak terduga</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Kontak */}
      <section id="kontak" className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h2 className="mb-4 text-3xl font-bold md:text-5xl">Konsultasi & Kontak</h2>
        <p className="mx-auto mb-8 max-w-2xl text-gray-300">
          Ceritakan kebutuhan Anda. Kami akan bantu memetakan solusi yang
          efisien dan sesuai anggaran.
        </p>
        <div className="mb-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://wa.me/62887437167598?text=Halo%20Jasa%20Suruh%2C%20saya%20ingin%20konsultasi"
            target="_blank"
            className="rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 px-6 py-3 font-medium shadow-lg transition-all hover:scale-105"
          >
            💬 WhatsApp
          </a>
          <a href="https://instagram.com/jasasuruh_bdl" target="_blank" className="rounded-2xl border border-white/20 px-6 py-3 font-medium backdrop-blur-sm transition-all hover:border-white/40">
            Instagram
          </a>
          <a href="https://facebook.com/JasaSuruhGroup" target="_blank" className="rounded-2xl border border-white/20 px-6 py-3 font-medium backdrop-blur-sm transition-all hover:border-white/40">
            Facebook
          </a>
          <a href="https://tiktok.com/@jasasuruh_bdl" target="_blank" className="rounded-2xl border border-white/20 px-6 py-3 font-medium backdrop-blur-sm transition-all hover:border-white/40">
            TikTok
          </a>
          <a href="https://youtube.com/@JASASURUHGROUP" target="_blank" className="rounded-2xl border border-white/20 px-6 py-3 font-medium backdrop-blur-sm transition-all hover:border-white/40">
            YouTube
          </a>
        </div>

        <div className="flex items-center justify-center gap-6 text-3xl">
          <a href="https://wa.me/62887437167598" target="_blank" aria-label="WhatsApp" className="transition hover:text-green-400"><FaWhatsapp /></a>
          <a href="https://instagram.com/jasasuruh_bdl" target="_blank" aria-label="Instagram" className="transition hover:text-pink-400"><FaInstagram /></a>
          <a href="https://facebook.com/JasaSuruhGroup" target="_blank" aria-label="Facebook" className="transition hover:text-blue-400"><FaFacebook /></a>
          <a href="https://tiktok.com/@jasasuruh_bdl" target="_blank" aria-label="TikTok" className="transition hover:text-white"><FaTiktok /></a>
          <a href="https://youtube.com/@JASASURUHGROUP" target="_blank" aria-label="YouTube" className="transition hover:text-red-500"><FaYoutube /></a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Jasa Suruh. Semua hak cipta dilindungi.
      </footer>
    </main>
  );
}
