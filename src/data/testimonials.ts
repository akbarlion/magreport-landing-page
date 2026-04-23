import { ITestimonial } from "@/types";
import { siteDetails } from "./siteDetails";

export const testimonials: ITestimonial[] = [
    {
        name: 'Andi Pratama',
        role: 'Mahasiswa Teknik Informatika',
        message: `${siteDetails.siteName} sangat membantu saya dalam mengorganisir laporan magang. Template yang disediakan sangat lengkap dan mudah digunakan.`,
        avatar: '/images/testimonial-1.webp',
    },
    {
        name: 'Sari Dewi',
        role: 'Mahasiswa Manajemen',
        message: `Sebagai mahasiswa yang sibuk, ${siteDetails.siteName} memudahkan saya membuat laporan harian tanpa ribet. Fitur reminder-nya juga sangat membantu!`,
        avatar: '/images/testimonial-2.webp',
    },
    {
        name: 'Budi Santoso',
        role: 'Mahasiswa Akuntansi',
        message: `${siteDetails.siteName} mengubah cara saya mendokumentasikan kegiatan magang. Export PDF-nya professional banget, pembimbing juga puas dengan hasilnya.`,
        avatar: '/images/testimonial-3.webp',
    },
];