import { BookOpen, Home, Info, Mail, Package, type LucideIcon } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

interface NavItem {
    name: string;
    path: string;
    icon: LucideIcon;
    color: string;
}

// NAVBAR
export const navItems: NavItem[] = [
    { name: "Home", path: "/", icon: Home, color: "from-cyan-400 to-blue-500" },
    { name: "About", path: "/about", icon: Info, color: "from-purple-400 to-indigo-500" },
    { name: "Books", path: "/books", icon: BookOpen, color: "from-emerald-400 to-teal-500" },
    { name: "Contact", path: "/contact", icon: Mail, color: "from-rose-400 to-pink-600" },
    // Add My Orders directly to navItems
    {
        name: "My Orders",
        path: "/orders",
        icon: Package,
        color: "from-violet-500 to-purple-600"
    }
];

export const quickLinks = [
    { title: "Home", url: "/" },
    { title: "About", url: "/about" },
    { title: "Books", url: "/books" },
    { title: "Contact", url: "/contact" }
]



// FOOTER
export const socialLinks = [
    { Icon: FaFacebook, url: "https://facebook.com/" },
    { Icon: FaTwitter, url: "https://twitter.com/" },
    { Icon: FaInstagram, url: "https://instagram.com/" },
    { Icon: FaYoutube, url: "https://youtube.com/" },
]

