import { IMenuItem, ISocials } from "@/types";

export const footerDetails: {
    subheading: string;
    quickLinks: IMenuItem[];
    email: string;
    telephone: string;
    socials: ISocials;
} = {
    subheading: "Membantu mahasiswa Indonesia mengelola laporan magang dengan mudah dan profesional.",
    quickLinks: [
        {
            text: "Fitur",
            url: "#features"
        },
        {
            text: "Harga",
            url: "#pricing"
        },
        {
            text: "Testimoni",
            url: "#testimonials"
        }
    ],
    email: 'support@magreport.id',
    telephone: '+62 21 1234-5678',
    socials: {
        // github: 'https://github.com',
        // x: 'https://twitter.com/x',
        twitter: 'https://twitter.com/MagReport',
        facebook: 'https://facebook.com/MagReport',
        // youtube: 'https://youtube.com',
        linkedin: 'https://www.linkedin.com/company/magreport',
        // threads: 'https://www.threads.net',
        instagram: 'https://www.instagram.com/magreport.id',
    }
}