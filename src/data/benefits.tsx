import { FiBarChart2, FiBriefcase, FiDollarSign, FiLock, FiPieChart, FiShield, FiTarget, FiTrendingUp, FiUser } from "react-icons/fi";

import { IBenefit } from "@/types"

export const benefits: IBenefit[] = [
    {
        title: "Laporan Magang",
        description: "Catat dan kelola laporan magang Anda secara full di tangan Anda.",
        bullets: [
            {
                title: "Laporan Harian Otomatis",
                description: "Catat aktivitas magang harian dengan template yang mudah digunakan.",
                icon: <FiBarChart2 size={26} />
            },
            {
                title: "Progress Tracking",
                description: "Pantau pencapaian target dan milestone magang secara real-time.",
                icon: <FiTarget size={26} />
            },
            {
                title: "Export & Share",
                description: "Ekspor laporan dalam format PDF untuk diserahkan ke pembimbing.",
                icon: <FiTrendingUp size={26} />
            }
        ],
        imageSrc: "/images/mockup-1.webp"
    },
    {
        title: "Template Profesional",
        description: "Akses berbagai template laporan yang sudah disesuaikan dengan standar industri dan akademik.",
        bullets: [
            {
                title: "Template Beragam",
                description: "Pilihan template untuk berbagai jenis magang dan jurusan.",
                icon: <FiDollarSign size={26} />
            },
            {
                title: "Format Standar",
                description: "Template mengikuti format standar yang diterima universitas.",
                icon: <FiBriefcase size={26} />
            },
            {
                title: "Customizable",
                description: "Sesuaikan template dengan kebutuhan spesifik perusahaan Anda.",
                icon: <FiPieChart size={26} />
            }
        ],
        imageSrc: "/images/mockup-2.webp"
    },
    {
        title: "Keamanan Data Terjamin",
        description: "Data laporan magang Anda tersimpan aman dengan enkripsi tingkat militer dan backup otomatis.",
        bullets: [
            {
                title: "Enkripsi End-to-End",
                description: "Semua data dienkripsi dengan standar keamanan tertinggi.",
                icon: <FiLock size={26} />
            },
            {
                title: "Backup Otomatis",
                description: "Data Anda di-backup secara otomatis ke cloud storage.",
                icon: <FiUser size={26} />
            },
            {
                title: "Access Control",
                description: "Kontrol akses yang ketat untuk melindungi privasi laporan Anda.",
                icon: <FiShield size={26} />
            }
        ],
        imageSrc: "/images/mockup-1.webp"
    },
]