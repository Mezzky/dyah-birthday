import React, { useState, useEffect, useRef, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, Music, Music2, Play, Pause, ChevronDown, 
  Star, Sparkles, Camera, Video, Gift, ArrowLeft, 
  Image as ImageIcon, Smile, Zap, Calendar, MapPin,
  MessageCircle, Coffee, Moon, Sun, ArrowRight,
  ChevronLeft, ChevronRight, X
} from 'lucide-react';
import confetti from 'canvas-confetti';

// --- Types & Data ---

const t = {
  heroTitle: "Happy Birthday,",
  heroName: "Dyah Aprilia!",
  heroSub: "A digital story made just for you.",
  startBtn: "Start Our Story",
  chapter: "Chapter",
  introTitle: "Where it all began",
  introText: "Hi Dyah Aprilia, sayangku ❤️\nHappy Birthday yaa, wanita paling spesial di hidup aku.\n\nKamu inget ngga? dulu kita cuma ketemu di dalam map Indo Voice di Roblox. Dari yang cuma ngobrol biasa, lanjut chatan, mabar, saling kabarin… sampai akhirnya kita bisa sedekat ini sekarang. Siapa sangka ya, dari dunia game sederhana itu, aku bisa ketemu seseorang yang sekarang jadi bagian penting di hidup aku.\n\nWalaupun kita LDR, tapi rasanya ngga pernah hambar. Justru seru, karena kita sama-sama berjuang buat hubungan ini. Dan dari semua yang aku lihat, aku bisa bilang… kamu adalah perempuan terkuat dan terkeren yang pernah aku kenal.\n\nKamu bisa berdiri di kaki kamu sendiri, kamu kuat, kamu sabar, kamu cantik, kamu pintar, dan kamu punya hati yang besar. Aku bangga banget sama kamu. Terima kasih ya sayang, sudah bertahan sejauh ini, pasti versi kecil kamu yang dulu sangat bangga sama kamu yang sekarang, sudah tetap kuat, dan aku juga sangat berterimakasih karena kamu sudah hadir di hidup aku. Kamu benar-benar keren, dan aku tahu ke depannya kamu akan jadi versi yang lebih hebat lagi, aku bersyukur banget punya kamu.",
  memoriesTitle: "Our Favorite Moments",
  memoriesSub: "The snapshots of us that I carry in my heart.",
  showMore: "See All Memories",
  reasonsTitle: "Why I Love You",
  reasonsSub: "Just a few of the million things...",
  videoTitle: "My Favorite Moments.",
  videoSub: "From me, to you.",
  finalTitle: "The Best is Yet to Come",
  finalSub: "I'm so lucky to have you by my side. Happy Birthday, my love.",
  surpriseBtn: "Unlock Final Surprise",
  surpriseMsg: "I Love You Forever, Dyah! 💖",
  secretGiftBtn: "A Special Flower for You 🌸",
  giftsBtn: "Open your Gifts 🎁",
  giftsTitle: "Special Gifts for You",
  footer: "Made with ❤️ by Ryan",
  backBtn: "Back Home",
  galleryTitle: "Our Gallery",
  daysTogether: "Days Together",
  coffeeDates: "Coffee Dates",
  memoriesMade: "Memories Made",
  mood: "Current Mood",
  moodVal: "100% In Love",
  noteTitle: "A Little Note",
  noteText: "Dyah, you're the kind of person who makes my life feel like a movie. Every moment with you is a scene I want to replay forever. Thank you for being my partner in everything.",
  introBox2Title: "The First Impression",
  introBox2Text: "Kalau ngomongin first impression kita… aku punya 3 momen yang ngga akan pernah aku lupain.\n\nYang pertama, waktu kita masih di Roblox. Dari suara kamu aja aku sudah ngerasa kamu itu lucu dan fun banget, ditambah avatar kamu yang gemes itu, bener-bener menggambarkan kamu.\n\nYang kedua, waktu pertama kali kita video call. Di situ aku cuma bisa mikir, “oh… ternyata kamu emang selucu ini ya.”\n\nDan yang ketiga… yang paling aku ingat selamanya. Waktu kita ketemu langsung di bandara.\n\nJujur, aku kagum banget sama kamu. Kamu lebih dari yang aku bayangkan. Cantik, lucu, hangat… rasanya waktu itu aku cuma pengen peyuk dan tiyumm kamu terus dan ngga gamau lepas. Suara kamu yang langsung aku dengar juga… lembut banget, nenangin, dan bikin aku makin jatuh cinta sama kamu.\n\nAku suka semua yang ada di kamu, tanpa terkecuali.",
  introBox3Title: "Our Little World",
  introBox3Text: "Sayangku, princessku… ❤️\nAku cuma mau bilang, kamu harus tetap kuat yaa. Kamu sudah melakukan semuanya dengan baik kok. Banyak orang sayang sama kamu, tapi di antara semuanya… aku yang paling sayang sama kamu.\n\nAku doakan kamu selalu sehat, semua doa kamu dikabulkan, langkah kamu selalu dimudahkan, rezeki kamu dilancarkan, dan kamu selalu diberi kesabaran seluas langit dan samudra. Semoga kamu selalu jadi manusia yang baik, yang bermanfaat, dan kelak jadi wanita hebat yang insyaAllah menjadi penghuni surga.\n\nDan nanti… kamu juga harus jadi istri yang baik. Istrinya aku. ❤️\n\nKita jaga hubungan ini sama-sama yaa…\nSaling sayang, saling jaga, saling effort, saling menguatkan, dan saling mengingatkan.\n\nAku bener-bener sayang banget sama kamu.\nTo infinity and beyond 🚀\nHappy Birthday, my love. The one and only.",
  countdownTitle: "Something special is coming...",
  countdownReady: "Your surprise is ready!",
  clickCake: "Click the cake to open",
  days: "Days",
  hours: "Hours",
  minutes: "Minutes",
  seconds: "Seconds",
  cat1: "My Favorite Picts",
  cat1Sub: "My Favorite Picts",
  cat2: "Your Silly Faces",
  cat2Sub: "The funniest you",
  cat3: "Our Moments Together",
  cat3Sub: "Us, forever"
};

// --- Components ---

interface FloatingEmojiProps {
  key?: number | string;
  emoji: string;
  delay?: number;
  x?: string;
}

const FloatingEmoji = ({ emoji, delay = 0, x = '50%' }: FloatingEmojiProps) => (
  <motion.div
    initial={{ y: '110vh', opacity: 0, left: x }}
    animate={{ 
      y: '-10vh', 
      opacity: [0, 1, 1, 0],
      x: [0, 25, -25, 0] 
    }}
    transition={{ 
      y: { duration: 10, repeat: Infinity, delay, ease: 'linear' },
      opacity: { duration: 10, repeat: Infinity, delay, ease: 'linear' },
      x: { duration: 5, repeat: Infinity, ease: 'easeInOut' }
    }}
    className="fixed pointer-events-none text-2xl z-0"
  >
    {emoji}
  </motion.div>
);

const BentoCard = ({ 
  children, 
  className = "", 
  title, 
  icon: Icon,
  color = "bg-white"
}: { 
  key?: number | string;
  children: ReactNode; 
  className?: string; 
  title?: string;
  icon?: any;
  color?: string;
}) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    className={`bento-card p-6 md:p-8 ${color} ${className}`}
  >
    {title && (
      <div className="flex items-center gap-3 mb-4 md:mb-6">
        {Icon && <div className="p-2 bg-black/5 rounded-xl"><Icon size={18} /></div>}
        <h3 className="font-display font-bold text-lg md:text-xl tracking-tight">{title}</h3>
      </div>
    )}
    {children}
  </motion.div>
);

const Countdown = ({ targetDate, onFinish, t }: { targetDate: Date, onFinish: () => void, t: any }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    finished: false
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        setTimeLeft(prev => ({ ...prev, finished: true }));
        onFinish();
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
        finished: false
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate, onFinish]);

  if (timeLeft.finished) return null;

  return (
    <div className="flex gap-4 md:gap-8 justify-center items-center">
      {[
        { label: t.days, value: timeLeft.days },
        { label: t.hours, value: timeLeft.hours },
        { label: t.minutes, value: timeLeft.minutes },
        { label: t.seconds, value: timeLeft.seconds },
      ].map((item, i) => (
        <div key={i} className="text-center">
          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-3 md:p-5 min-w-[70px] md:min-w-[100px] shadow-lg border border-white/30">
            <span className="text-2xl md:text-4xl font-display font-black text-white">{item.value}</span>
          </div>
          <p className="text-white/70 text-[10px] md:text-xs font-bold uppercase tracking-widest mt-2">{item.label}</p>
        </div>
      ))}
    </div>
  );
};

const HeroAnimation = () => (
  <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
    {/* Left side sprouting */}
    {Array.from({ length: 12 }).map((_, i) => (
      <motion.div
        key={`left-${i}`}
        initial={{ left: '-5%', top: `${20 + Math.random() * 60}%`, opacity: 0, scale: 0 }}
        animate={{ 
          left: ['0%', `${35 + Math.random() * 15}%`], 
          top: [`${30 + Math.random() * 40}%`, `${10 + Math.random() * 80}%`],
          opacity: [0, 1, 1, 0],
          scale: [0, 1, 0.8, 0],
          rotate: [0, 180, 360]
        }}
        transition={{ 
          duration: 4 + Math.random() * 3, 
          repeat: Infinity, 
          delay: Math.random() * 5,
          ease: "easeOut"
        }}
        className="absolute text-2xl md:text-3xl"
      >
        {['🦋', '✨', '🌸', '🎊', '💖'][i % 5]}
      </motion.div>
    ))}
    {/* Right side sprouting */}
    {Array.from({ length: 12 }).map((_, i) => (
      <motion.div
        key={`right-${i}`}
        initial={{ right: '-5%', top: `${20 + Math.random() * 60}%`, opacity: 0, scale: 0 }}
        animate={{ 
          right: ['0%', `${35 + Math.random() * 15}%`], 
          top: [`${30 + Math.random() * 40}%`, `${10 + Math.random() * 80}%`],
          opacity: [0, 1, 1, 0],
          scale: [0, 1, 0.8, 0],
          rotate: [0, -180, -360]
        }}
        transition={{ 
          duration: 4 + Math.random() * 3, 
          repeat: Infinity, 
          delay: Math.random() * 5,
          ease: "easeOut"
        }}
        className="absolute text-2xl md:text-3xl"
      >
        {['🦋', '✨', '🌸', '🎊', '💖'][i % 5]}
      </motion.div>
    ))}
  </div>
);

export default function App() {
  const [hasOpened, setHasOpened] = useState(false);
  const [isCountdownFinished, setIsCountdownFinished] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showSurprise, setShowSurprise] = useState(false);
  const [view, setView] = useState<'main' | 'gallery' | 'gifts'>('main');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [lightboxImages, setLightboxImages] = useState<any[]>([]);

  const openLightbox = (images: any[], index: number) => {
    setLightboxImages(images);
    setSelectedImageIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImageIndex(null);
  };

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex + 1) % lightboxImages.length);
    }
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (selectedImageIndex !== null) {
      setSelectedImageIndex((selectedImageIndex - 1 + lightboxImages.length) % lightboxImages.length);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedImageIndex === null) return;
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
      if (e.key === 'Escape') closeLightbox();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImageIndex, lightboxImages]);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const targetDate = new Date('2026-04-17T00:00:00');
  const [daysTogether, setDaysTogether] = useState(0);

  useEffect(() => {
    const calculateDays = () => {
      const now = new Date();
      const start = new Date('2025-07-17T00:00:00');
      const diff = now.getTime() - start.getTime();
      // Math.floor gives completed days, +1 counts the current day as well
      const days = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
      setDaysTogether(days);
    };
    
    calculateDays();
    // Update every hour to keep it dynamic if the tab stays open
    const interval = setInterval(calculateDays, 3600000);
    return () => clearInterval(interval);
  }, []);

  // Check if time has already passed
  useEffect(() => {
    if (new Date() >= targetDate) {
      setIsCountdownFinished(true);
    }
  }, []);

  const handleOpenSite = () => {
    if (!isCountdownFinished) return;
    
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#7209b7', '#4cc9f0', '#fee440']
    });
    
    setTimeout(() => {
      setHasOpened(true);
      if (audioRef.current && isMuted) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
        setIsMuted(false);
      }
    }, 500);
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMuted) {
        audioRef.current.play().catch(e => console.log("Audio play blocked", e));
      } else {
        audioRef.current.pause();
      }
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };

  const handleSurprise = () => {
    setShowSurprise(true);
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#7209b7', '#4cc9f0', '#fee440']
    });
  };

  const reasons = [
    { text: "Your smile is my favorite thing.", icon: Smile, color: "bg-pink-50" },
    { text: "You make my day always colorful.", icon: Zap, color: "bg-yellow-50" },
    { text: "Your my endless support.", icon: Star, color: "bg-blue-50" },
    { text: "Our chit chat and deeptalks.", icon: Coffee, color: "bg-orange-50" },
  ];

  const memories = [
    // Indices 0, 1, 2: Gallery Thumbnails (Hidden from home page)
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqnqC5qXOH2kVNaAYKlb05R8Zd94P1nSjmqgGW", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqj6dfEmie0iNos5ZyWr7XIOpghSKdMRv4bfU6", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqfpdfyF2L5Psv4ew6WC3EZjyomzuNdMx1rtTB", caption: "", category: "moments" },

    // Indices 3-8: Shown on Home Page (6 images)
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqphaiPs78EeJfVb3L5t02TH49l7CyMQpYaOvh", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqnes67gOH2kVNaAYKlb05R8Zd94P1nSjmqgGW", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqtmg0GeZCPDHSK0aE7vy5nuG8XL3oxwfMig6R", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqr5TmXFXyDmXcZlCz1vkKB70U5dG4woWpF3nx", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqWhTGRmtnd0CKE8WtUpyZFNBhvuDAGVgoY9xS", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqQVaMETFVfEKCrO9RPGxIZT7cH84s3zMbpN6B", caption: "", category: "moments" },

    // Our Moments Together (25 items)
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqfpdfyF2L5Psv4ew6WC3EZjyomzuNdMx1rtTB", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqWhTGRmtnd0CKE8WtUpyZFNBhvuDAGVgoY9xS", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqQVaMETFVfEKCrO9RPGxIZT7cH84s3zMbpN6B", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqCScJrF3A7TR6dkWgBcZbQPwYGE8O4Ki2ezfV", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqtmg0GeZCPDHSK0aE7vy5nuG8XL3oxwfMig6R", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqnVeY75OH2kVNaAYKlb05R8Zd94P1nSjmqgGW", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqZwf5F0lYkFAw2KdDTCi3v6OG0jJ9xyWe8rSl", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqUYqBptXvNm3ZFrbRlU4cXksnxDQ1IC6Pw5BJ", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqbJCzkOMOQZCfH7oeEFxa3tIU2gAJwKujiW8T", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqf1LEK82L5Psv4ew6WC3EZjyomzuNdMx1rtTB", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqWFnRMgtnd0CKE8WtUpyZFNBhvuDAGVgoY9xS", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqr5TmXFXyDmXcZlCz1vkKB70U5dG4woWpF3nx", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqnes67gOH2kVNaAYKlb05R8Zd94P1nSjmqgGW", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqLj3I2TSxwlaXpZSyNO7b8MfPYotGiCIhWdgB", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqc1N8jebmQu7zEReIvUOYsafVn6d4hjTkFJPS", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqfh4Y1M32L5Psv4ew6WC3EZjyomzuNdMx1rtT", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqGINjeKpiJkzOtyqD49dWUeYELVXGmofnZN7I", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqCJTQEp3A7TR6dkWgBcZbQPwYGE8O4Ki2ezfV", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqphaiPs78EeJfVb3L5t02TH49l7CyMQpYaOvh", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqlvgtUAp04rNFYZPXtafMKkpyIQSiA97qHBnl", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqRncjuhQXfhmEWQun1kUsPgRr0AiGKlwe8CoB", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqjRRRmgie0iNos5ZyWr7XIOpghSKdMRv4bfU6", caption: "", category: "moments" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqvP8slZSdsy8RAwTmuXMLDHQWGZNpJanOekgt", caption: "", category: "moments" },

    // My Favorite Picts (35 items)
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqbC70T2MOQZCfH7oeEFxa3tIU2gAJwKujiW8T", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq3PITyjUibOGk2qR91uNAtsMfWP7XoynhB4rF", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqNQKQdpG8FbRIJcDHvlEj9mPK5YUgA12zwiMr", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqxEt81B9J2mIlsUkKAipt1eycXNdHwMEQRPh5", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqxKtWwt9J2mIlsUkKAipt1eycXNdHwMEQRPh5", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqv4LgLGdsy8RAwTmuXMLDHQWGZNpJanOekgtd", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqHTS8CShrVl48acYXH1jLFJ05EfAPxnKhwiZz", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq4J1El9exoT9LiCa5QOMtcV8xhp34P6kEnGKZ", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqneD7keOH2kVNaAYKlb05R8Zd94P1nSjmqgGW", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqQNYN4wFVfEKCrO9RPGxIZT7cH84s3zMbpN6B", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqnh79o2OH2kVNaAYKlb05R8Zd94P1nSjmqgGW", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqGIZS18UpiJkzOtyqD49dWUeYELVXGmofnZN7", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqaEE0DtRk2ROu6A0BnJ5lIzTypbhSKH9jfPCk", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqpmilwv78EeJfVb3L5t02TH49l7CyMQpYaOvh", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqE59DCkj3BG9zDyoNVp5HwPejSaU1YZgTEht0", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqLJvvChSxwlaXpZSyNO7b8MfPYotGiCIhWdgB", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqphzMsh78EeJfVb3L5t02TH49l7CyMQpYaOvh", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq5UGL2hxCrw6Ge2dNITtMZusEU4fF8YAoHx5g", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqdgVuzcem5qT3iZHbNucRmFvP7lDSzJt6I09w", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq6P55IOaecqfD9VOvQWtz0AGwHsrx7jKMdiuC", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqFfz9BMfnI0sS3RDJwqblu8ZMOxo7TWBkYphC", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq0WpW9IzoXlCaiDzm41u0VAhg8PfwkKj5NqsT", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq03VeebzoXlCaiDzm41u0VAhg8PfwkKj5NqsT", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq2dnLIWHfTUS9mrL5Kez0wVNWck4Ouh6EvXgZ", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqP4xRZqPgd7XriaqKLkQ16sw9ucxMWghABpo3", caption: "", category: "favorite" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqZGEVnblYkFAw2KdDTCi3v6OG0jJ9xyWe8rSl", caption: "", category: "favorite" },

    // Your Silly Faces (36 items)
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqc6IAUikbmQu7zEReIvUOYsafVn6d4hjTkFJP", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqpoFjcxT78EeJfVb3L5t02TH49l7CyMQpYaOv", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqLnqxIFSxwlaXpZSyNO7b8MfPYotGiCIhWdgB", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqW40484tnd0CKE8WtUpyZFNBhvuDAGVgoY9xS", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq3xm9ABUibOGk2qR91uNAtsMfWP7XoynhB4rF", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqpTIkaV78EeJfVb3L5t02TH49l7CyMQpYaOvh", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqOu9i8OfRQm8Eq5LhDxTzkS17KyGnc4MBrZHI", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqSJCBOvAb3J2L8HXdCZkjW6ATG0f4Mlymxa9n", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqDKr8PU613swLMCgUfeIzT6EQdcjiqhY2GbRV", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqSj4K5HAb3J2L8HXdCZkjW6ATG0f4Mlymxa9n", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqyCUk9Shqu0jrh1obXcqwpOt9I4dHRsKBz5fa", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqTo7GppEi4t6Or58FzWGm1SCIfke9ahbuZXgN", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqj5ZQMgie0iNos5ZyWr7XIOpghSKdMRv4bfU6", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqWI3ee0tnd0CKE8WtUpyZFNBhvuDAGVgoY9xS", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqqQxXlG51QgiftpUa46XBxrn5K3wGjF89loAH", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqgEkX6n8Fqr32PdVThbsjckO9plnvMHtIKuLe", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqP4wHHpqgd7XriaqKLkQ16sw9ucxMWghABpo3", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqMkNL5XO6NQTw7xisEXKWekZ1lBfCuaoFHdGv", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqNFMc1CG8FbRIJcDHvlEj9mPK5YUgA12zwiMr", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqZs9iiXlYkFAw2KdDTCi3v6OG0jJ9xyWe8rSl", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq3ccYsGCUibOGk2qR91uNAtsMfWP7XoynhB4r", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqWTCwbAtnd0CKE8WtUpyZFNBhvuDAGVgoY9xS", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq37vqGeUibOGk2qR91uNAtsMfWP7XoynhB4rF", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqP4Ys5amgd7XriaqKLkQ16sw9ucxMWghABpo3", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqH2pFO4hrVl48acYXH1jLFJ05EfAPxnKhwiZz", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq6Jl4NMaecqfD9VOvQWtz0AGwHsrx7jKMdiuC", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq5RWLbRCrw6Ge2dNITtMZusEU4fF8YAoHx5gk", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqfh076Oy2L5Psv4ew6WC3EZjyomzuNdMx1rtT", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqJsuowAzDVf2SrYEBW1kM9aCm6dF87qsNi5jy", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqnRoXkMOH2kVNaAYKlb05R8Zd94P1nSjmqgGW", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqQIhJEnFVfEKCrO9RPGxIZT7cH84s3zMbpN6B", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqjGhyZvrie0iNos5ZyWr7XIOpghSKdMRv4bfU", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYq0gfXWtzoXlCaiDzm41u0VAhg8PfwkKj5NqsT", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqAqMFXeUrQSNVTJha5AysW0MnBDR3cFlkPOKd", caption: "", category: "silly" },
    { url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqgxVgYHw8Fqr32PdVThbsjckO9plnvMHtIKuL", caption: "", category: "silly" },
  ];

  const galleryCategories = [
    { id: 'favorite', title: t.cat1, image: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqnqC5qXOH2kVNaAYKlb05R8Zd94P1nSjmqgGW" },
    { id: 'silly', title: t.cat2, image: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqj6dfEmie0iNos5ZyWr7XIOpghSKdMRv4bfU6" },
    { id: 'moments', title: t.cat3, image: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqfpdfyF2L5Psv4ew6WC3EZjyomzuNdMx1rtTB" },
  ];

  const gifts = [
    { 
      url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqfbO9fl2L5Psv4ew6WC3EZjyomzuNdMx1rtTB", 
      title: "Blindbox Noomi & Muslim Robe", 
      desc: "A cute surprise and something elegant for you to wear." 
    },
    { 
      url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqEstVMEj3BG9zDyoNVp5HwPejSaU1YZgTEht0", 
      title: "Hijabi Gym Outfit", 
      desc: "Stay active and comfortable while keeping your style." 
    },
    { 
      url: "https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqhVLN00WKdg4R7YlvaP2j0Acq6Ntw5JFHfxCr", 
      title: "Hand Glove for Gym", 
      desc: "To protect your hands during your workout sessions." 
    },
  ];

  const currentYear = new Date().getFullYear();
  const footerText = `Made with 100% ❤️ by Ryan Sahadha the Greatest Man you ever have © ${currentYear}`;
  const spotifyLink = "https://open.spotify.com/track/2x3vwXWuecPrRqgEUuSUJA?si=5ced4ea44175445a";

  return (
    <div className="min-h-screen selection:bg-brand-pink selection:text-white overflow-x-hidden">
      <audio 
        ref={audioRef} 
        loop 
        onError={(e) => console.error("Audio failed to load", e)}
      >
        <source src="https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqE8gkOOj3BG9zDyoNVp5HwPejSaU1YZgTEht0" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>
      
      <AnimatePresence mode="wait">
        {!hasOpened ? (
          <motion.div
            key="entry"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: 'blur(20px)' }}
            className="fixed inset-0 z-[100] modern-gradient flex flex-col items-center justify-center p-6 text-center"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-12"
            >
              <h2 className="font-display font-black text-2xl md:text-4xl text-white mb-8 drop-shadow-lg">
                {isCountdownFinished ? t.countdownReady : t.countdownTitle}
              </h2>
              
              <Countdown 
                targetDate={targetDate} 
                onFinish={() => setIsCountdownFinished(true)} 
                t={t} 
              />
            </motion.div>

            <motion.div
              whileHover={isCountdownFinished ? { scale: 1.1 } : {}}
              whileTap={isCountdownFinished ? { scale: 0.9 } : {}}
              onClick={handleOpenSite}
              className={`relative transition-all duration-500 ${isCountdownFinished ? 'cursor-pointer hover:drop-shadow-[0_0_30px_rgba(255,255,255,0.5)]' : 'cursor-not-allowed opacity-80'}`}
            >
              <div className="text-8xl md:text-[12rem] select-none">
                {isCountdownFinished ? '🎂' : '🎁'}
              </div>
              {isCountdownFinished && (
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="absolute -top-4 -right-4 bg-brand-yellow text-slate-900 font-black px-4 py-2 rounded-full text-sm shadow-xl rotate-12"
                >
                  OPEN!
                </motion.div>
              )}
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-white font-bold mt-8 animate-pulse"
            >
              {isCountdownFinished ? t.clickCake : "Wait for the special moment..."}
            </motion.p>
          </motion.div>
        ) : (
          <motion.div key="content" className="relative">
            {/* Floating Emojis */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
              {['❤️', '✨', '🎂', '💖', '🎈', '🌸', '🌟', '🍭', '🎀', '🧸', '🌈', '🍦'].map((emoji, i) => (
                <FloatingEmoji 
                  key={i} 
                  emoji={emoji} 
                  delay={Math.random() * 10} 
                  x={`${(i / 12) * 100}%`} 
                />
              ))}
              {['❤️', '✨', '💖', '🌸'].map((emoji, i) => (
                <FloatingEmoji 
                  key={`extra-${i}`} 
                  emoji={emoji} 
                  delay={Math.random() * 10 + 5} 
                  x={`${Math.random() * 100}%`} 
                />
              ))}
            </div>

            {/* Modern Nav */}
            <nav className="fixed top-0 left-0 right-0 z-[100] glass-nav px-4 md:px-6 py-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 md:w-10 md:h-10 bg-brand-pink rounded-full flex items-center justify-center text-white">
                  <Heart size={16} fill="currentColor" />
                </div>
                <span className="font-display font-extrabold text-lg md:text-xl tracking-tight">DYAH.</span>
              </div>
              <div className="flex items-center gap-2">
                {!isMuted && (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="hidden lg:flex items-center gap-2 mr-2 px-3 py-1.5 bg-brand-pink/10 rounded-full border border-brand-pink/20"
                  >
                    <div className="flex gap-0.5">
                      {[1, 2, 3].map(i => (
                        <motion.div
                          key={i}
                          animate={{ height: [4, 12, 4] }}
                          transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                          className="w-0.5 bg-brand-pink"
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-brand-pink uppercase tracking-widest">Semua Aku Dirayakan</span>
                  </motion.div>
                )}
                <button
                  onClick={toggleMusic}
                  className="p-2 md:p-3 rounded-xl bg-slate-100 hover:bg-slate-200 transition-colors text-slate-600"
                >
                  {isMuted ? <Music size={18} /> : <Music2 size={18} className="text-brand-pink animate-pulse" />}
                </button>
              </div>
            </nav>

            <div className="relative">
              <AnimatePresence mode="wait">
              {view === 'main' ? (
                <motion.main
                  key="main"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="relative z-10"
                >
                  {/* Hero Section */}
                  <section className="story-section hero-section modern-gradient text-white text-center">
                    <HeroAnimation />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 1 }}
                      className="relative z-10"
                    >
                      <div className="sticker bg-white/20 mb-4 w-fit mx-auto">Birthday Edition</div>
                      <h1 className="font-display font-extrabold text-4xl md:text-7xl leading-tight mb-4">
                        {t.heroTitle} <br />
                        <span className="text-brand-yellow">{t.heroName}</span>
                      </h1>
                      <p className="text-white/80 text-lg md:text-xl mb-10 font-medium">
                        {t.heroSub}
                      </p>
                      <motion.a
                        href="#chapter1"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-4 bg-white text-brand-purple rounded-2xl font-bold shadow-xl flex items-center gap-2 mx-auto w-fit"
                      >
                        {t.startBtn} <ArrowRight size={20} />
                      </motion.a>
                    </motion.div>
                  </section>

                  {/* Chapter 1: Intro */}
                  <section id="chapter1" className="story-section bg-white">
                    <div className="chapter-number">01</div>
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className="max-w-4xl mx-auto grid grid-cols-1 gap-8 w-full"
                    >
                      <BentoCard title={t.introTitle} icon={MapPin} className="bg-slate-50">
                        <p className="text-slate-600 text-lg md:text-xl leading-relaxed whitespace-pre-wrap">
                          {t.introText}
                        </p>
                      </BentoCard>
                      
                      <BentoCard title={t.introBox2Title} icon={Sparkles} className="bg-brand-pink/5">
                        <p className="text-slate-600 text-lg md:text-xl leading-relaxed whitespace-pre-wrap">
                          {t.introBox2Text}
                        </p>
                      </BentoCard>
 
                      <BentoCard title={t.introBox3Title} icon={Coffee} className="bg-brand-yellow/10">
                        <p className="text-slate-600 text-lg md:text-xl leading-relaxed whitespace-pre-wrap">
                          {t.introBox3Text}
                        </p>
                      </BentoCard>
                    </motion.div>
                  </section>

                  {/* Chapter 2: Memories */}
                  <section className="story-section bg-slate-50">
                    <div className="chapter-number text-slate-200">02</div>
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className="max-w-6xl mx-auto w-full"
                    >
                      <div className="text-center mb-12">
                        <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-4">{t.memoriesTitle}</h2>
                        <p className="text-slate-500 text-lg md:text-xl">{t.memoriesSub}</p>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
                        {memories.slice(3, 9).map((m, i) => (
                          <motion.div 
                            key={i}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => openLightbox(memories.slice(3, 9), i)}
                            className="aspect-square rounded-[1.5rem] overflow-hidden shadow-sm cursor-pointer"
                          >
                            <img src={m.url} alt={m.caption} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          </motion.div>
                        ))}
                      </div>

                      <div className="text-center">
                        <button 
                          onClick={() => setView('gallery')}
                          className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-brand-pink transition-all"
                        >
                          {t.showMore}
                        </button>
                      </div>
                    </motion.div>
                  </section>

                  {/* Chapter 3: Stats & Note */}
                  <section className="story-section bg-white">
                    <div className="chapter-number">03</div>
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 w-full"
                    >
                      <BentoCard title={t.daysTogether} icon={Calendar} className="bg-pink-50">
                        <div className="flex items-end gap-2">
                          <span className="text-5xl font-display font-black text-brand-pink">{daysTogether}+</span>
                          <span className="text-slate-400 font-bold pb-1">Days</span>
                        </div>
                        <div className="mt-6 space-y-4">
                          <div className="flex justify-between items-center text-sm font-bold text-slate-500">
                            <span>{t.memoriesMade}</span>
                            <span className="text-brand-purple text-3xl leading-none">∞</span>
                          </div>
                        </div>
                      </BentoCard>

                      <BentoCard title={t.noteTitle} icon={MessageCircle} className="bg-white text-slate-900">
                        <p className="italic text-slate-600 text-lg md:text-xl leading-relaxed">
                          "{t.noteText}"
                        </p>
                        <div className="mt-8 flex items-center gap-3">
                          <div className="w-10 h-10 bg-brand-pink text-white rounded-full flex items-center justify-center font-bold">R</div>
                          <div>
                            <p className="font-bold text-slate-900">Ryan</p>
                            <p className="text-xs text-slate-400">Your #1 Fan</p>
                          </div>
                        </div>
                      </BentoCard>
                    </motion.div>
                  </section>

                  {/* Chapter 4: Reasons */}
                  <section className="story-section bg-slate-50">
                    <div className="chapter-number text-slate-200">04</div>
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className="max-w-5xl mx-auto w-full"
                    >
                      <div className="text-center mb-12">
                        <h2 className="font-display font-extrabold text-3xl md:text-5xl mb-4">{t.reasonsTitle}</h2>
                        <p className="text-slate-500 text-lg md:text-xl">{t.reasonsSub}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {reasons.map((r, i) => (
                          <BentoCard key={i} color={r.color} className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shrink-0 shadow-sm">
                              <r.icon size={24} className="text-slate-700" />
                            </div>
                            <p className="font-bold text-slate-800">{r.text}</p>
                          </BentoCard>
                        ))}
                      </div>
                    </motion.div>
                  </section>

                  {/* Chapter 5: Video */}
                  <section className="story-section bg-white">
                    <div className="chapter-number">05</div>
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.8 }}
                      className="max-w-md mx-auto w-full"
                    >
                      <BentoCard title={t.videoTitle} icon={Video} className="bg-slate-50">
                        <div className="relative aspect-[9/16] rounded-3xl overflow-hidden group shadow-xl">
                          <video
                            ref={videoRef}
                            className="w-full h-full object-cover"
                            loop
                            playsInline
                            muted
                            onError={(e) => console.error("Video failed to load", e)}
                          >
                            <source src="https://9qw845bekg.ufs.sh/f/8rOnxF43ANYqPqFNFcgd7XriaqKLkQ16sw9ucxMWghABpo3T" type="video/mp4" />
                            Your browser does not support the video tag.
                          </video>
                          <div className={`absolute inset-0 bg-black/30 flex items-center justify-center transition-opacity ${isVideoPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
                            <button 
                              onClick={toggleVideo}
                              className="w-16 h-16 md:w-20 md:h-20 bg-brand-pink rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform"
                            >
                              {isVideoPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                            </button>
                          </div>
                        </div>
                      </BentoCard>
                    </motion.div>
                  </section>

                  {/* Final Surprise */}
                  <section className="story-section bg-brand-yellow/10">
                    <div className="max-w-2xl mx-auto text-center">
                      <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        className="mb-8"
                      >
                        <div className="text-7xl mb-6 animate-bounce-subtle">🎂</div>
                        <h2 className="font-display font-black text-4xl md:text-6xl text-slate-900 mb-6">
                          {t.finalTitle}
                        </h2>
                        <p className="text-slate-600 text-lg md:text-xl font-medium mb-12">
                          {t.finalSub}
                        </p>

                         {!showSurprise ? (
                          <motion.button
                            onClick={handleSurprise}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-5 bg-brand-pink text-white rounded-[2rem] font-extrabold text-xl shadow-2xl hover:bg-brand-purple transition-all flex items-center gap-3 mx-auto"
                          >
                            {t.surpriseBtn} <Gift size={24} />
                          </motion.button>
                        ) : (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="space-y-8"
                          >
                            <div className="font-script text-5xl md:text-7xl text-brand-pink">{t.surpriseMsg}</div>
                            
                            <motion.div className="flex flex-col gap-4 items-center">
                              <motion.a
                                href="https://mezzky.github.io/Hello/birthday/flower.html"
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-3 px-8 py-4 bg-white border-2 border-brand-pink text-brand-pink rounded-2xl font-bold text-lg shadow-xl hover:bg-brand-pink hover:text-white transition-all mx-auto"
                              >
                                <Sparkles size={20} />
                                {t.secretGiftBtn}
                                <ArrowRight size={20} />
                              </motion.a>

                              <motion.button
                                onClick={() => setView('gifts')}
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-3 px-8 py-4 bg-brand-purple text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-brand-pink transition-all mx-auto"
                              >
                                <Gift size={20} />
                                {t.giftsBtn}
                                <ArrowRight size={20} />
                              </motion.button>
                            </motion.div>
                          </motion.div>
                        )}
                      </motion.div>
                    </div>
                  </section>

                  <footer className="py-12 text-center text-slate-400 font-bold text-sm space-y-4">
                    <p>{footerText}</p>
                    <a 
                      href={spotifyLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full hover:bg-brand-pink/10 hover:text-brand-pink transition-all"
                    >
                      <Music size={14} />
                      <span>Listen "Semua Aku Dirayakan" on Spotify</span>
                    </a>
                  </footer>
                </motion.main>
              ) : view === 'gifts' ? (
                <motion.div
                  key="gifts"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-24 pb-12 relative z-10"
                >
                  <div className="flex items-center justify-between mb-8 md:mb-12">
                    <button 
                      onClick={() => setView('main')}
                      className="flex items-center gap-2 font-bold text-slate-900 hover:text-brand-pink transition-colors text-sm md:text-base"
                    >
                      <ArrowLeft size={20} /> {t.backBtn}
                    </button>
                    <h2 className="font-display font-extrabold text-xl md:text-2xl">
                      {t.giftsTitle}
                    </h2>
                    <div className="w-12 md:w-24" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {gifts.map((gift, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bento-card bg-white group overflow-hidden p-5 md:p-6"
                      >
                        <div className="aspect-square overflow-hidden rounded-2xl mb-4">
                          <img 
                            src={gift.url} 
                            alt={gift.title} 
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <h3 className="font-display font-bold text-xl mb-2">{gift.title}</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">{gift.desc}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="gallery"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  className="max-w-7xl mx-auto px-4 md:px-6 pt-24 md:pt-24 pb-12 relative z-10"
                >
                  <div className="flex items-center justify-between mb-8 md:mb-12">
                    <button 
                      onClick={() => {
                        if (selectedCategory) {
                          setSelectedCategory(null);
                        } else {
                          setView('main');
                        }
                      }}
                      className="flex items-center gap-2 font-bold text-slate-900 hover:text-brand-pink transition-colors text-sm md:text-base"
                    >
                      <ArrowLeft size={20} /> {t.backBtn}
                    </button>
                    <h2 className="font-display font-extrabold text-2xl md:text-4xl">
                      {selectedCategory ? galleryCategories.find(c => c.id === selectedCategory)?.title : t.galleryTitle}
                    </h2>
                    <div className="w-12 md:w-24" />
                  </div>

                  {!selectedCategory ? (
                    <div className="grid grid-cols-1 gap-6 max-w-3xl mx-auto">
                      {galleryCategories.map((cat, i) => (
                        <motion.div
                          key={cat.id}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.1 }}
                          onClick={() => setSelectedCategory(cat.id)}
                          className="relative h-64 md:h-80 rounded-3xl overflow-hidden cursor-pointer group shadow-xl"
                        >
                          <img 
                            src={cat.image} 
                            alt={cat.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                          <div className="absolute bottom-0 left-0 p-8 w-full">
                            <h3 className="text-white text-3xl md:text-4xl font-display font-black mb-2">{cat.title}</h3>
                          </div>
                          <div className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <ArrowRight size={24} />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
                      {memories.filter(m => m.category === selectedCategory).map((m, i, arr) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          whileHover={{ y: -5 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => openLightbox(arr, i)}
                          className="bento-card group cursor-pointer"
                        >
                          <div className="aspect-square overflow-hidden">
                            <img 
                              src={m.url} 
                              alt={m.caption} 
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          {m.caption && (
                            <div className="p-4">
                              <p className="font-bold text-slate-900 text-xs md:text-sm">{m.caption}</p>
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 flex items-center justify-center p-4 md:p-10"
            onClick={closeLightbox}
          >
            <button 
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-[210] p-2"
            >
              <X size={32} />
            </button>

            <button 
              onClick={prevImage}
              className="absolute left-4 md:left-10 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-[210]"
            >
              <ChevronLeft size={32} />
            </button>

            <button 
              onClick={nextImage}
              className="absolute right-4 md:right-10 top-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white transition-all z-[210]"
            >
              <ChevronRight size={32} />
            </button>

            <motion.div
              key={selectedImageIndex}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              className="relative max-w-5xl w-full h-full flex flex-col items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={lightboxImages[selectedImageIndex].url} 
                alt={lightboxImages[selectedImageIndex].caption}
                className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
                referrerPolicy="no-referrer"
              />
              {lightboxImages[selectedImageIndex].caption && (
                <div className="mt-6 text-center">
                  <p className="text-white text-xl font-bold">{lightboxImages[selectedImageIndex].caption}</p>
                </div>
              )}
              <div className="mt-4 text-white/50 font-bold">
                {selectedImageIndex + 1} / {lightboxImages.length}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
