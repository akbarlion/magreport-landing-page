import { BsBarChartFill, BsFillStarFill } from "react-icons/bs";
import { PiGlobeFill } from "react-icons/pi";

import { IStats } from "@/types";

export const stats: IStats[] = [
    {
        title: "10K+",
        icon: <BsBarChartFill size={34} className="text-blue-500" />,
        description: "Mahasiswa telah menggunakan MagReport untuk mengelola laporan magang mereka."
    },
    {
        title: "4.8",
        icon: <BsFillStarFill size={34} className="text-yellow-500" />,
        description: "Rating bintang dari pengguna di Google Play Store dan App Store."
    },
    {
        title: "150+ ",
        icon: <PiGlobeFill size={34} className="text-green-600" />,
        description: "Universitas dan institusi pendidikan yang telah menggunakan MagReport."
    }
];