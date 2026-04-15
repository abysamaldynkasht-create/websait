/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Brain, 
  Cpu, 
  Globe, 
  Layers, 
  Mail, 
  MessageSquare, 
  Rocket, 
  Smartphone, 
  Terminal,
  Github,
  Twitter,
  Linkedin,
  Zap,
  TrendingUp,
  Users,
  Database,
  Cloud,
  Target,
  Lightbulb
} from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/80 backdrop-blur-md border-b border-border-dim">
    <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <motion.div 
          initial={{ rotate: -10 }}
          animate={{ rotate: 0 }}
          className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(197,160,89,0.3)]"
        >
          <Brain className="text-bg w-6 h-6" />
        </motion.div>
        <span className="font-bold text-2xl tracking-[2px] text-accent font-serif">AKASHA AI</span>
      </div>
      <div className="hidden md:flex items-center gap-10">
        <a href="#about" className="nav-link">عن الشركة</a>
        <a href="#products" className="nav-link">المنتجات</a>
        <a href="#tech" className="nav-link">التقنيات</a>
        <a href="#founder" className="nav-link">المؤسس</a>
        <button className="bg-accent text-bg px-6 py-2 text-[13px] font-bold uppercase tracking-[1px] hover:scale-105 transition-all shadow-[0_0_15px_rgba(197,160,89,0.2)]">
          تواصل معنا
        </button>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative pt-48 pb-32 px-8 overflow-hidden">
    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10" />
    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-[120px] -z-10" />
    
    <div className="max-w-7xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/20 text-accent text-xs font-bold mb-8 tracking-[2px] uppercase">
          <Zap className="w-3 h-3" />
          <span>مستقبل الذكاء الاصطناعي هنا</span>
        </div>
        <h1 className="text-6xl lg:text-9xl font-light text-text-main leading-tight mb-8">
          نحوّل الذكاء الاصطناعي <br /> 
          <span className="text-accent italic font-serif font-bold">إلى أسلوب حياة</span>
        </h1>
        <p className="text-xl text-text-dim mb-12 leading-relaxed max-w-2xl mx-auto">
          نحن في Akasha AI لا نبني مجرد أدوات، بل نصيغ رفيقاً ذكياً يفهمك، يدير حياتك، ويزيد من إنتاجيتك كل يوم.
        </p>
        <div className="flex flex-wrap gap-6 justify-center">
          <button className="px-12 py-5 bg-accent text-bg font-bold text-lg hover:shadow-[0_0_30px_rgba(197,160,89,0.4)] transition-all flex items-center gap-3">
            <Rocket className="w-5 h-5" />
            ابدأ الآن
          </button>
          <button className="px-12 py-5 border border-border-dim text-text-main font-bold text-lg hover:bg-white/5 transition-all flex items-center gap-3">
            <Layers className="w-5 h-5" />
            عرض المنتجات
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const AboutUs = () => (
  <section id="about" className="py-32 border-t border-border-dim px-8 bg-card/30">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="text-right">
          <span className="text-accent text-xs uppercase tracking-[4px] mb-4 block">من نحن</span>
          <h2 className="text-4xl lg:text-5xl font-light mb-8 leading-tight">
            Akasha AI: <br /> <span className="text-accent italic font-serif">ثورة في الإنتاجية البشرية</span>
          </h2>
          <p className="text-text-dim text-lg leading-relaxed mb-10">
            شركة تقنية ناشئة متخصصة في بناء أنظمة ذكاء اصطناعي متطورة تساعد الإنسان في إدارة حياته اليومية. نحن نؤمن بأن التكنولوجيا يجب أن تخدم الإنسان لا أن ترهقه.
          </p>
          <div className="space-y-6">
            {[
              { title: "تبسيط الحياة", desc: "استخدام الذكاء الاصطناعي لجعل المهام المعقدة بسيطة وتلقائية.", icon: Lightbulb },
              { title: "قرارات ذكية", desc: "تحويل البيانات الضخمة إلى رؤى وقرارات تدعم نجاحك.", icon: Target },
              { title: "مستقبل متكامل", desc: "بناء بيئة رقمية تتناغم مع احتياجاتك الشخصية والعملية.", icon: Globe }
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 justify-end">
                <div className="text-right">
                  <h4 className="text-text-main font-bold mb-1">{item.title}</h4>
                  <p className="text-text-dim text-sm">{item.desc}</p>
                </div>
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
                  <item.icon className="text-accent w-5 h-5" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="relative">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="aspect-square bg-accent/5 border border-accent/20 rounded-[3rem] overflow-hidden rotate-3 shadow-2xl"
          >
            <img 
              src="https://i.postimg.cc/RVrx8hyb/IMG-20260313-WA0021.jpg" 
              alt="Akasha Vision" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>
          <div className="absolute -bottom-10 -left-10 bg-card p-8 border border-border-dim shadow-2xl rounded-2xl max-w-xs backdrop-blur-xl">
            <p className="text-accent font-serif italic text-xl mb-2">"الذكاء الاصطناعي ليس مجرد أداة، بل هو رفيق درب."</p>
            <span className="text-text-dim text-xs uppercase tracking-widest">— رؤية عكاشه</span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Products = () => (
  <section id="products" className="py-32 px-8">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-20">
        <span className="text-accent text-xs uppercase tracking-[4px] mb-4 block">منتجاتنا</span>
        <h2 className="text-4xl lg:text-6xl font-light">حلول ذكية <span className="text-accent italic font-serif">لكل احتياج</span></h2>
      </div>
      
      <div className="grid lg:grid-cols-2 gap-12">
        <motion.div 
          whileHover={{ y: -10 }}
          className="bg-card p-12 border border-border-dim relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl group-hover:bg-accent/10 transition-colors" />
          <div className="flex items-center gap-4 mb-8 justify-end">
            <h3 className="text-3xl font-bold text-accent font-serif">Akasha AI</h3>
            <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center">
              <MessageSquare className="text-bg w-6 h-6" />
            </div>
          </div>
          <p className="text-text-dim text-right mb-8 leading-relaxed">
            مساعد ذكي عام مخصص للمستخدمين العرب والعالم. يتفوق في فهم السياق الثقافي واللغوي لتقديم إجابات دقيقة ومبدعة.
          </p>
          <ul className="grid grid-cols-2 gap-4 text-right mb-10">
            {["محادثة ذكية", "كتابة محتوى", "مساعدة دراسية", "دعم البرمجة", "توليد أفكار"].map((feat, i) => (
              <li key={i} className="flex items-center gap-2 justify-end text-sm text-text-main">
                {feat}
                <div className="w-1.5 h-1.5 bg-accent rounded-full" />
              </li>
            ))}
          </ul>
          <button className="w-full py-4 border border-accent/30 text-accent font-bold hover:bg-accent hover:text-bg transition-all">
            استكشف Akasha AI
          </button>
        </motion.div>

        <motion.div 
          whileHover={{ y: -10 }}
          className="bg-accent p-12 relative overflow-hidden group"
        >
          <div className="absolute top-0 left-0 w-48 h-48 bg-white/10 blur-3xl" />
          <div className="flex items-center gap-4 mb-8 justify-end">
            <h3 className="text-3xl font-bold text-bg font-serif">Your Akasha</h3>
            <div className="w-12 h-12 bg-bg rounded-xl flex items-center justify-center">
              <Brain className="text-accent w-6 h-6" />
            </div>
          </div>
          <div className="inline-block bg-bg text-accent text-[10px] font-bold px-3 py-1 rounded-full mb-4 float-right">المنتج الأقوى</div>
          <div className="clear-both" />
          <p className="text-bg/80 text-right mb-8 leading-relaxed font-medium">
            "مدير الحياة الذكي" - تطبيق يعمل كعقل ثانٍ لك. ينظم يومك، يحلل عاداتك، ويضمن لك أعلى مستويات الإنتاجية.
          </p>
          <ul className="grid grid-cols-2 gap-4 text-right mb-10">
            {["تنظيم تلقائي", "تحليل العادات", "خطط يومية", "متابعة الأهداف", "تحسين الإنتاجية"].map((feat, i) => (
              <li key={i} className="flex items-center gap-2 justify-end text-sm text-bg font-bold">
                {feat}
                <div className="w-1.5 h-1.5 bg-bg rounded-full" />
              </li>
            ))}
          </ul>
          <button className="w-full py-4 bg-bg text-accent font-bold hover:opacity-90 transition-all">
            احصل على عقلك الثاني
          </button>
        </motion.div>
      </div>
    </div>
  </section>
);

const Stats = () => (
  <section className="py-24 bg-card border-y border-border-dim px-8">
    <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
      {[
        { label: "المستخدمين", value: "10,000+", icon: Users },
        { label: "المشاريع", value: "25+", icon: Rocket },
        { label: "نماذج AI", value: "5+", icon: Cpu },
        { label: "نمو شهري", value: "35%", icon: TrendingUp }
      ].map((stat, i) => (
        <div key={i} className="text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <stat.icon className="text-accent w-6 h-6" />
          </div>
          <div className="text-4xl font-bold text-text-main mb-2 font-serif tracking-tighter">{stat.value}</div>
          <div className="text-accent text-xs uppercase tracking-[2px]">{stat.label}</div>
        </div>
      ))}
    </div>
  </section>
);

const TechStack = () => {
  const techs = [
    { name: "AI Models", icon: Brain },
    { name: "NLP", icon: MessageSquare },
    { name: "Machine Learning", icon: Cpu },
    { name: "Cloud APIs", icon: Cloud },
    { name: "React / Flutter", icon: Smartphone },
    { name: "Node.js / FastAPI", icon: Terminal },
    { name: "Firebase / MongoDB", icon: Database },
    { name: "AWS / Google Cloud", icon: Globe }
  ];

  return (
    <section id="tech" className="py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-accent text-xs uppercase tracking-[4px] mb-4 block">البنية التحتية</span>
          <h2 className="text-4xl font-light">تقنيات <span className="text-accent italic font-serif">بمستوى عالمي</span></h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {techs.map((tech, i) => (
            <div key={i} className="p-8 bg-card border border-border-dim rounded-2xl hover:border-accent/50 transition-all group text-center">
              <tech.icon className="text-text-dim w-8 h-8 mx-auto mb-6 group-hover:text-accent transition-colors" />
              <span className="text-text-main font-bold block text-sm">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Founder = () => (
  <section id="founder" className="py-32 bg-card border-y border-border-dim px-8">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-20 items-center">
        <div className="order-2 lg:order-1 text-right">
          <span className="text-accent text-xs uppercase tracking-[4px] mb-4 block">المؤسس</span>
          <h2 className="text-5xl font-light mb-8">عكاشه <span className="text-accent italic font-serif">Akasha</span></h2>
          <div className="space-y-6 mb-10">
            <div className="flex items-center gap-4 justify-end">
              <span className="text-text-main font-bold">18 سنة</span>
              <span className="text-text-dim">:العمر</span>
            </div>
            <div className="flex items-center gap-4 justify-end">
              <span className="text-text-main font-bold">السودان 🇸🇩 / سلطنة عمان 🇴🇲</span>
              <span className="text-text-dim">:المنشأ والإقامة</span>
            </div>
            <div className="flex items-center gap-4 justify-end">
              <span className="text-text-main font-bold">المؤسس والمطور الرئيسي</span>
              <span className="text-text-dim">:الدور</span>
            </div>
          </div>
          <p className="text-text-dim text-lg leading-relaxed italic border-r-4 border-accent pr-6">
            "بدأت Akasha AI كحلم لتبسيط الحياة المعقدة. اليوم، نحن نبني التكنولوجيا التي ستغير كيف يتفاعل البشر مع العالم الرقمي للأبد."
          </p>
        </div>
        <div className="order-1 lg:order-2 flex justify-center">
          <div className="relative group">
            <motion.div 
              whileHover={{ rotate: 5, scale: 1.05 }}
              className="w-80 h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-8 border-accent/10 p-4 relative z-10 bg-bg transition-all duration-500"
            >
              <div className="w-full h-full rounded-full overflow-hidden shadow-2xl">
                <img 
                  src="https://i.postimg.cc/MHsj7p3h/1776194095649.png" 
                  alt="Akasha Founder" 
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700"
                />
              </div>
            </motion.div>
            {/* Background Decorative Element */}
            <div className="absolute -inset-4 bg-accent/20 rounded-full blur-2xl -z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="absolute -bottom-6 -right-6 bg-accent text-bg p-6 rounded-2xl shadow-2xl font-bold z-20">
              <div className="text-sm uppercase tracking-widest mb-1">Lead Developer</div>
              <div className="text-2xl font-serif italic">Visionary</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "mailto:akasha249@gmail.com?subject=Contact from Akasha AI Website";
  };

  return (
    <section className="py-32 bg-card border-t border-border-dim px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <div className="text-right">
            <h2 className="text-4xl font-light mb-8">دعنا نبني <span className="text-accent italic font-serif">المستقبل معاً</span></h2>
            <p className="text-text-dim mb-12">نحن دائماً منفتحون على التعاون، الاستثمار، أو حتى مجرد دردشة تقنية ذكية.</p>
            <div className="space-y-8">
              <div className="flex items-center gap-6 justify-end">
                <div className="text-right">
                  <div className="text-accent text-xs uppercase tracking-widest mb-1">Email</div>
                  <div className="text-text-main font-bold">akasha249@gmail.com</div>
                </div>
                <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Mail className="text-accent w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <input type="text" required placeholder="الاسم" className="bg-bg border border-border-dim p-4 text-right focus:border-accent outline-none transition-colors text-text-main" />
              <input type="email" required placeholder="البريد الإلكتروني" className="bg-bg border border-border-dim p-4 text-right focus:border-accent outline-none transition-colors text-text-main" />
            </div>
            <textarea required placeholder="رسالتك" rows={5} className="w-full bg-bg border border-border-dim p-4 text-right focus:border-accent outline-none transition-colors text-text-main" />
            <button type="submit" className="w-full py-5 bg-accent text-bg font-bold text-lg hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] transition-all">
              إرسال الرسالة
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-bg py-20 px-8 border-t border-border-dim">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Brain className="text-bg w-5 h-5" />
          </div>
          <span className="font-bold text-xl tracking-[2px] text-accent font-serif">AKASHA AI</span>
        </div>
        <div className="flex gap-10">
          <a href="#" className="nav-link">الرئيسية</a>
          <a href="#about" className="nav-link">عن الشركة</a>
          <a href="#products" className="nav-link">المنتجات</a>
          <a href="#tech" className="nav-link">التقنيات</a>
        </div>
        <div className="flex gap-6">
          <Github className="w-5 h-5 text-text-dim hover:text-accent cursor-pointer transition-colors" />
          <Linkedin className="w-5 h-5 text-text-dim hover:text-accent cursor-pointer transition-colors" />
          <Twitter className="w-5 h-5 text-text-dim hover:text-accent cursor-pointer transition-colors" />
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-text-dim text-[11px] uppercase tracking-[2px]">
        <div>© 2026 AKASHA AI. جميع الحقوق محفوظة.</div>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-bg font-sans selection:bg-accent/20 selection:text-accent" dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <AboutUs />
        <Products />
        <Stats />
        <TechStack />
        <Founder />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}