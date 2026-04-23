import { IPricing } from "@/types";

export const tiers: IPricing[] = [
    {
        name: 'Basic',
        price: 0,
        features: [
            'Template laporan harian',
            'Export PDF basic',
            'Penyimpanan 50MB',
            'Email support',
        ],
    },
    {
        name: 'Premium',
        price: 49000,
        features: [
            'Template laporan lengkap',
            'Export multi-format',
            'Penyimpanan 5GB',
            'Priority support',
            'Analytics progress',
            'Reminder otomatis',
        ],
    },
    {
        name: 'University',
        price: 'Custom',
        features: [
            'Lisensi kampus',
            'Dashboard admin',
            'Penyimpanan unlimited',
            'Dedicated support',
            'Custom branding',
            'Training & onboarding',
        ],
    },
]