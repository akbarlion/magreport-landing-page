import { IFAQ } from "@/types";
import { siteDetails } from "./siteDetails";

export const faqs: IFAQ[] = [
    {
        question: `Apakah data laporan di ${siteDetails.siteName} aman?`,
        answer: 'Tentu saja! Kami menggunakan enkripsi tingkat militer untuk melindungi data Anda dan tidak pernah menyimpan informasi pribadi yang sensitif.',
    },
    {
        question: `Bisakah saya menggunakan ${siteDetails.siteName} di berbagai perangkat?`,
        answer: 'Absolutely! Akun MagReport Anda tersinkronisasi dengan sempurna di semua perangkat - smartphone, tablet, dan komputer.',
    },
    {
        question: 'Bisakah saya mengekspor laporan dalam format PDF?',
        answer: `Ya! ${siteDetails.siteName} mendukung ekspor laporan dalam berbagai format termasuk PDF, Word, dan Excel untuk memudahkan penyerahan ke pembimbing.`
    },
    {
        question: 'Apakah saya perlu pengalaman khusus untuk menggunakan aplikasi ini?',
        answer: 'Tidak sama sekali! Interface MagReport dirancang user-friendly dengan tutorial lengkap yang memudahkan mahasiswa dari berbagai jurusan.',
    },
    {
        question: 'Bagaimana jika saya butuh bantuan menggunakan aplikasi?',
        answer: 'Tim support kami tersedia 24/7 melalui chat atau email. Plus, kami menyediakan tutorial lengkap dan knowledge base untuk membantu Anda memaksimalkan penggunaan MagReport.'
    }
];