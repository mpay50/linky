/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Share2, 
  MoreHorizontal, 
  Globe, 
  MessageSquare, 
  Phone, 
  Music2, 
  Instagram, 
  MapPin,
  ChevronLeft,
  User
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const links = [
    {
      id: 'website',
      label: 'منصة المتاجر الالكترونية',
      icon: <img src="https://cdn.simpleicons.org/internetarchive/0056D2" className="w-5 h-5" alt="Website" referrerPolicy="no-referrer" />,
      color: 'bg-blue-500/10 text-blue-600',
      href: 'https://mbuy.pro'
    },
    {
      id: 'profile',
      label: 'البروفايل',
      icon: <User className="w-5 h-5" />,
      color: 'bg-indigo-500/10 text-indigo-600',
      href: 'https://profile.mbuy.pro'
    },
    {
      id: 'snapchat',
      label: 'سناب شات',
      icon: <img src="https://cdn.simpleicons.org/snapchat/000000" className="w-5 h-5" alt="Snapchat" referrerPolicy="no-referrer" />,
      color: 'bg-[#FFFC00]/20 text-[#000000]',
      href: 'https://snapchat.com/add/mueadht'
    },
    {
      id: 'whatsapp',
      label: 'واتساب',
      icon: <img src="https://cdn.simpleicons.org/whatsapp/25D366" className="w-5 h-5" alt="WhatsApp" referrerPolicy="no-referrer" />,
      color: 'bg-[#25D366]/10 text-[#128C7E]',
      href: 'https://wa.me/966540268868'
    },
    {
      id: 'tiktok',
      label: 'تيك توك',
      icon: <img src="https://cdn.simpleicons.org/tiktok/000000" className="w-5 h-5" alt="TikTok" referrerPolicy="no-referrer" />,
      color: 'bg-black/10 text-black',
      href: 'https://tiktok.com/@mouath501'
    },
    {
      id: 'instagram',
      label: 'إنستقرام',
      icon: <img src="https://cdn.simpleicons.org/instagram/white" className="w-5 h-5" alt="Instagram" referrerPolicy="no-referrer" />,
      color: 'bg-gradient-to-tr from-[#f09433] via-[#e6683c] via-[#dc2743] via-[#cc2366] to-[#bc1888] text-white',
      href: 'https://instagram.com/mbuy501'
    }
  ];

  return (
    <div className="min-h-screen w-full flex flex-col items-center p-6 max-w-md mx-auto" dir="rtl">
      {/* Top Bar */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex w-full items-center justify-between mb-8"
      >
        <button id="more-btn" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/50 shadow-sm hover:bg-white/80 transition-colors">
          <MoreHorizontal className="w-5 h-5 text-indigo-600" />
        </button>
        <button id="share-btn" className="w-10 h-10 flex items-center justify-center rounded-full bg-white/50 shadow-sm hover:bg-white/80 transition-colors">
          <Share2 className="w-5 h-5 text-indigo-600" />
        </button>
      </motion.div>

      {/* Profile Section */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col items-center gap-6 mb-10 text-center"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl scale-110"></div>
          <div className="relative w-32 h-32 rounded-full border-4 border-white bg-cover bg-center shadow-xl overflow-hidden">
            <img 
              src="https://picsum.photos/seed/muath/300/300" 
              alt="Profile" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute bottom-1 right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full"></div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">معاذ</h1>
          <p className="text-indigo-600 font-medium">مطور برمجيات ومصمم UI UX</p>
          <p className="max-w-[280px] text-slate-600 text-sm leading-relaxed">
            متخصص في بناء الهويات البصرية والواجهات الرقمية الحديثة. شغوف بالتقنية والإبداع الرقمي.
          </p>
        </div>

        {/* Quick Icons */}
        <div className="flex flex-wrap justify-center gap-4 mt-4">
          {links.map((link, index) => (
            <motion.a
              key={link.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.05 }}
              href={link.href}
              className={`w-10 h-10 flex items-center justify-center rounded-full ${link.color} border border-current/10 shadow-sm hover:scale-110 transition-transform`}
            >
              {link.icon}
            </motion.a>
          ))}
        </div>
      </motion.div>

      {/* Links Section */}
      <div className="w-full flex flex-col gap-4">
        {links.map((link, index) => (
          <motion.a
            key={link.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            href={link.href}
            className="glass-button flex items-center justify-between w-full h-16 px-6 rounded-full group"
          >
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${link.color}`}>
                {link.icon}
              </div>
              <span className="text-lg font-bold text-slate-800">{link.label}</span>
            </div>
            <ChevronLeft className="w-5 h-5 text-slate-400 group-hover:-translate-x-1 transition-transform" />
          </motion.a>
        ))}
      </div>

      {/* Location Badge */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-12 flex items-center gap-2 px-4 py-2 bg-indigo-500/5 rounded-full border border-indigo-500/10"
      >
        <MapPin className="w-4 h-4 text-indigo-600" />
        <span className="text-sm font-medium text-slate-600">الرياض، المملكة العربية السعودية</span>
      </motion.div>

      {/* Footer */}
      <footer className="mt-auto pt-16 pb-8 text-center">
        <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
          صنع بكل حب بواسطة أحمد
        </p>
      </footer>
    </div>
  );
}
