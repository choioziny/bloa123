/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  Calendar, 
  MapPin, 
  Mail, 
  Phone, 
  Star, 
  ArrowLeft, 
  ArrowRight, 
  MousePointer2, 
  Circle, 
  Store,
  Instagram,
  Pin,
  MessageCircle,
  Flower,
  ChevronUp,
  ChevronDown
} from "lucide-react";

const Navbar = () => (
  <header className="fixed top-0 left-0 w-full z-50 glass-nav border-b border-outline-variant/15">
    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3 group cursor-pointer">
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shadow-sm group-hover:bg-primary group-hover:text-on-primary transition-all duration-300">
          <Flower className="w-5 h-5 transition-transform group-hover:scale-110" strokeWidth={1.5} />
        </div>
        <h1 className="text-2xl tracking-tighter text-on-surface font-logo font-normal">Bloa</h1>
      </div>
      <nav className="hidden md:flex items-center gap-10">
        {["블로아", "주문", "클래스", "갤러리", "문의"].map((item) => (
          <a
            key={item}
            href={`#${item === "블로아" ? "introduction" : item === "주문" ? "order" : item === "클래스" ? "class" : item === "갤러리" ? "gallery" : "contact"}`}
            className="text-sm uppercase tracking-widest font-medium hover:text-primary transition-colors"
          >
            {item}
          </a>
        ))}
      </nav>
      <button className="bg-primary text-on-primary px-6 py-2 rounded-full font-bold text-sm hover:opacity-90 transition-opacity">
        예약하기
      </button>
    </div>
  </header>
);

const Hero = () => (
  <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
    <div className="absolute inset-0 z-0">
      <img
        className="w-full h-full object-cover"
        src="https://cdn.midjourney.com/7470eab5-e0b5-4a88-841f-7fd7d539fda5/0_3.png"
        alt="Elegant minimalist flower arrangement"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 hero-gradient"></div>
    </div>
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="relative z-10 text-center text-white px-4 max-w-3xl"
    >
      <h1 className="text-5xl md:text-7xl font-logo font-light tracking-tight mb-10">Bloa</h1>
      <p className="text-base md:text-xl font-medium mb-12 leading-relaxed tracking-tight drop-shadow-md">
        일상 속 작은 감동을 전하는<br />
        프리미엄 플라워 스튜디오
      </p>
      <button className="bg-white/20 backdrop-blur-md border border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-on-surface transition-all">
        꽃 주문하기
      </button>
    </motion.div>
  </section>
);

const Philosophy = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto" id="introduction">
    <div className="grid lg:grid-cols-2 gap-16 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-8"
      >
        <h2 className="text-4xl md:text-5xl font-body font-semibold leading-tight tracking-tight">
          당신의 마음을 <br />
          가장 아름답게 <br />
          표현하는 방법
        </h2>
        <p className="text-on-surface-variant text-lg leading-relaxed max-w-md">
          기념일, 선물, 그리고 평범한 하루까지<br />
          블로아의 꽃다발로 특별하게 만들어보세요.<br /><br />
          원하시는 분위기와 용도를 선택하면<br />
          정성스럽게 제작해드립니다.
        </p>
        <div className="pt-4 border-t border-outline-variant/30 flex gap-12">
          {[
            { num: "01", label: "기념일" },
            { num: "02", label: "감성 디자인" },
            { num: "03", label: "큐레이션" }
          ].map((item) => (
            <div key={item.num}>
              <span className="block text-2xl font-headline text-primary">{item.num}</span>
              <span className="text-xs uppercase tracking-wider font-bold">{item.label}</span>
            </div>
          ))}
        </div>
      </motion.div>
      <div className="relative">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="aspect-[4/5] rounded-xl overflow-hidden shadow-2xl"
        >
          <img
            className="w-full h-full object-cover"
            src="https://cdn.midjourney.com/c03de446-0ce4-4d7b-8712-0d8f4c5eefc1/0_1.png"
            alt="Beautiful flower bouquet"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

const OrderSteps = () => (
  <section className="bg-surface-container-low py-24 px-6" id="order">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-headline mb-4">꽃다발 예약 주문</h2>
        <p className="text-on-surface-variant text-lg leading-relaxed">당신의 마음을 가장 아름답게 표현하는 방법</p>
      </div>
      <div className="grid md:grid-cols-4 gap-8">
        {[
          { icon: MousePointer2, title: "스타일 선택", desc: "시그니처 꽃다발이나 시즌 컬렉션 중 선택하세요." },
          { icon: Circle, title: "맞춤 제작", desc: "선호하는 색상과 특별히 원하는 꽃을 골라보세요." },
          { icon: Calendar, title: "일정 예약", desc: "픽업 또는 배송 날짜와 시간을 선택하세요." },
          { icon: Store, title: "수령", desc: "아뜰리에 픽업 또는 정성스러운 배송 중 선택하세요." }
        ].map((step, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-background p-8 rounded-xl space-y-4 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="text-primary">
              <step.icon className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold">{step.title}</h3>
            <p className="text-sm text-on-surface-variant">{step.desc}</p>
          </motion.div>
        ))}
      </div>
      <div className="mt-16 text-center">
        <button className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-lg hover:opacity-90 transition-all">
          주문 시작하기
        </button>
      </div>
    </div>
  </section>
);

const FloralClass = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto" id="class">
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1 }}
      className="grid lg:grid-cols-2 gap-12 bg-secondary-container/30 rounded-[4rem] overflow-hidden items-center p-8 md:p-20"
    >
      <div className="aspect-square rounded-full overflow-hidden border-4 border-white shadow-xl">
        <img
          className="w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1484639726803-f17534cedb15?q=80&w=721&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Floral design workshop"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="space-y-6 px-4">
        <h2 className="text-4xl md:text-5xl font-headline">원데이 플라워 <br />디자인 클래스</h2>
        <p className="text-on-surface-variant text-lg leading-relaxed">
          누구나 쉽게 참여할 수 있는<br />
          블로아의 플라워 클래스<br /><br />
          직접 꽃을 만지고 완성하는 경험으로<br />
          일상에 작은 여유와 힐링을 더해보세요.
        </p>
        <ul className="space-y-4 pt-4">
          <li className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-secondary" />
            <span className="text-sm font-medium">토 & 일 | 오전 11:00 - 오후 1:00</span>
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-secondary" />
            <span className="text-sm font-medium">블로아 아뜰리에, 성수동</span>
          </li>
        </ul>
        <button className="bg-secondary text-white px-8 py-3 rounded-full font-bold text-sm mt-4 hover:opacity-90 transition-all">
          수강 신청하기
        </button>
      </div>
    </motion.div>
  </section>
);

const Testimonials = () => (
  <section className="bg-background py-24">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex justify-between items-end mb-16">
        <div>
          <h2 className="text-4xl md:text-5xl font-headline mt-2">고객후기</h2>
        </div>
        <div className="hidden md:flex gap-4">
          <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-surface-container transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-surface-container transition-colors">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          {
            quote: "단순한 꽃다발 그 이상이었어요. 결혼기념일을 위한 하나의 예술 작품을 선물 받은 기분이었습니다.",
            name: "김희진",
            loc: "서울",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfhhxawQoQD2ZJ_behCHSJ6qiURjnCmt0ABED_ma7kdilVZ4lMmaVFLpgtrjR6weVN5lKByEo8nCIVJ8hEdb-YLpyf-nnSy6-6dBnJQwqpRG8SeoC2cK_1YP4sKUHRa-WmF0eJHs_OLCKRIGDG0BzP7nADeYy4moOkZLg2JzxejB8owuH6u6-ZZhwWYtBKanMRmt95Kqc6UzkpW_NNJB2Zy7W4XqJ4FoJurdOZ7Df4smx_D8c7O2qH1fCW_VGkHkM_Lg1bI8y3IE2f"
          },
          {
            quote: "원데이 클래스에 참여했는데 정말 힐링되는 시간이었어요. 선생님의 섬세한 감각이 정말 독보적입니다.",
            name: "정민수",
            loc: "인천",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2zj0KwRgY-QkT7jYTzHmdkwom8lG-kPB_wVNhBIxRXGWbZufGN5z2biNGsVLdIvlOQZj0BJmI-HXaqHjDUKhjySw4fKJZBnPTPa0IQc-5AESVdXP5z8kOsaRCuV-qn3EIpdZ0s9DXXwjT052dRlt6n1aEm2eu_yY_YYaOdteXVAI71pRD-SVLQoYQBQihhmYgyDqg1WgOMbt910Y6WpdzoJg97oZmwhJw4LxtUQBOSIsZTPqL_6oy3iUe2RL20utiwAmhPjve7cms"
          },
          {
            quote: "Bloa의 미니멀리즘이 제가 딱 찾던 스타일이에요. 화려한 장식 없이도 식물 본연의 아름다움이 느껴집니다.",
            name: "이지원",
            loc: "경기",
            img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC2S5k0nV9f-xfim0GqVY8tynHXoVUONenJgmnrr31q-IPJ6DlVJcWug8R-0WaoTDxvzTZes-YuXKhaCOXhg5etvJzI9_X3tDEfY6sn0-Ys9pm6fr6AQnLIDKakqrPINXx2p3dTd7vXE2LeSsN4XdBjKU01x_Lq-hwSRTpMzkyYM_5_y7JMgaY6SC4PvS0R10mKWMIaAhKsz9b0xsj4P1BRgCO4YhSeiavR6jdc59XnD_A8fgH9u4wTIemuhd9P67dqOjupZYVSPRAT"
          }
        ].map((rev, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-surface-container-low p-8 rounded-xl space-y-6 shadow-sm hover:shadow-xl transition-shadow duration-300"
          >
            <div className="flex gap-1 text-primary">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
            <p className="text-on-surface-variant font-headline text-lg">"{rev.quote}"</p>
            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img className="w-full h-full object-cover" src={rev.img} alt={rev.name} referrerPolicy="no-referrer" />
              </div>
              <div>
                <h4 className="font-bold text-sm">{rev.name}</h4>
                <p className="text-xs text-outline">{rev.loc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Gallery = () => (
  <section className="py-24 px-6 bg-surface-container-lowest" id="gallery">
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-5xl font-logo font-normal tracking-tight">Gallery</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="overflow-hidden group aspect-square">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            src="https://cdn.midjourney.com/1e98e63f-dd39-4bf6-ae62-2a122173884a/0_1.png"
            alt="Flower bouquets"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="overflow-hidden group aspect-square">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            src="https://cdn.midjourney.com/f2f82c81-7c24-444e-8041-0ba9d5bd05bf/0_2.png"
            alt="Beautiful pink floral arrangement"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="overflow-hidden group aspect-square">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            src="https://cdn.midjourney.com/c03de446-0ce4-4d7b-8712-0d8f4c5eefc1/0_0.png"
            alt="Exquisite floral bouquet"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="overflow-hidden group aspect-square">
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            src="https://cdn.midjourney.com/c03de446-0ce4-4d7b-8712-0d8f4c5eefc1/0_2.png"
            alt="Lavender arrangement"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section className="py-24 px-6 max-w-7xl mx-auto" id="contact">
    <div className="grid lg:grid-cols-2 gap-16">
      <div className="space-y-12">
        <div>
          <h2 className="text-5xl font-headline mb-8">상담 및 문의</h2>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <MapPin className="w-6 h-6 text-primary" />
              <div>
                <h4 className="font-bold">아뜰리에 위치</h4>
                <p className="text-on-surface-variant text-lg">서울특별시 성동구 성수동2가 321-1</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Mail className="w-6 h-6 text-primary" />
              <div>
                <h4 className="font-bold">이메일 문의</h4>
                <p className="text-on-surface-variant text-lg">hello@bloa-flower.com</p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <Phone className="w-6 h-6 text-primary" />
              <div>
                <h4 className="font-bold">전화번호</h4>
                <p className="text-on-surface-variant text-lg">+82 02-1234-5678</p>
              </div>
            </div>
          </div>
        </div>
        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold mb-4">SNS</h4>
          <div className="flex gap-4">
            {[
              { name: "Instagram", label: "인스타그램", icon: <Instagram className="w-5 h-5" /> },
              { name: "Pinterest", label: "핀터레스트", icon: <Pin className="w-5 h-5" /> },
              { name: "KakaoTalk", label: "카카오톡", icon: <MessageCircle className="w-5 h-5" /> }
            ].map((social) => (
              <a 
                key={social.name} 
                href="#" 
                className="relative group w-10 h-10 rounded-full flex items-center justify-center border border-outline-variant/30 text-on-surface-variant hover:bg-primary hover:text-on-primary hover:border-primary transition-all duration-300 shadow-sm"
                aria-label={social.name}
              >
                {social.icon}
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-on-surface text-surface text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none transform translate-y-2 group-hover:translate-y-0">
                  {social.label}
                  <span className="absolute top-full left-1/2 -translate-x-1/2 border-[4px] border-transparent border-t-on-surface"></span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-8">
        <a 
          href="https://share.google/YERH7VW4nILZLcVyx" 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full aspect-video rounded-xl bg-surface-container-highest overflow-hidden relative shadow-inner block group"
        >
          <img
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            src="https://postfiles.pstatic.net/MjAyNjA0MjVfMjI1/MDAxNzc3MTAyOTkwOTg0.zqVtMlehart60N_pb6ttffr_1np3Uw5vPQb_oWIWFHIg.h2l_f0U3xs9_nnNySo573JKg3sBbVq_N_ppz50fblJ4g.PNG/Gemini_Generated_Image_337xr9337xr9337x.png?type=w966"
            alt="Bloa Atelier Interior"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/5 transition-colors group-hover:bg-black/20 flex flex-col items-start justify-end p-8">
            <div className="bg-white/95 backdrop-blur-sm px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 transform transition-all duration-500 group-hover:-translate-y-2">
              <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                <MapPin className="w-4 h-4" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-outline">Atelier</span>
                <span className="text-sm font-bold text-on-surface">공간 둘러보기</span>
              </div>
            </div>
          </div>
        </a>
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary outline-none"
              placeholder="이름"
              type="text"
            />
            <input
              className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary outline-none"
              placeholder="이메일"
              type="email"
            />
          </div>
          <textarea
            className="w-full bg-surface-container-low border-none rounded-xl p-4 focus:ring-1 focus:ring-primary outline-none"
            placeholder="문의 내용을 입력해주세요..."
            rows={4}
          ></textarea>
          <button className="w-full bg-primary text-on-primary font-bold py-4 rounded-full hover:opacity-90 transition-all">
            메시지 보내기
          </button>
        </form>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-surface-container py-12 px-6 border-t border-outline-variant/15">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 shadow-sm">
          <Flower className="w-4 h-4 text-primary" strokeWidth={1.5} />
        </div>
        <h2 className="text-xl tracking-tighter text-on-surface font-logo font-normal">Bloa</h2>
      </div>
      <p className="text-sm text-outline">© 2026 Bloa Floral Atelier. All rights reserved.</p>
      <div className="flex gap-8 text-xs uppercase tracking-widest font-bold">
        <a href="#" className="hover:text-primary transition-colors">개인정보처리방침</a>
        <a href="#" className="hover:text-primary transition-colors">이용약관</a>
      </div>
    </div>
  </footer>
);

const ScrollNav = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  const scrollToBottom = () => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" });

  return (
    <div className="fixed right-6 bottom-10 z-[60] flex flex-col gap-2">
      <button
        onClick={scrollToTop}
        className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-outline-variant/30 flex items-center justify-center text-on-surface shadow-lg hover:bg-primary hover:text-on-primary transition-all duration-300 group"
        aria-label="Scroll to top"
      >
        <ChevronUp className="w-5 h-5 transition-transform group-hover:-translate-y-1" />
      </button>
      <button
        onClick={scrollToBottom}
        className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-md border border-outline-variant/30 flex items-center justify-center text-on-surface shadow-lg hover:bg-primary hover:text-on-primary transition-all duration-300 group"
        aria-label="Scroll to bottom"
      >
        <ChevronDown className="w-5 h-5 transition-transform group-hover:translate-y-1" />
      </button>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <ScrollNav />
      <main>
        <Hero />
        <Philosophy />
        <OrderSteps />
        <FloralClass />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
