export const BRAND_DISPLAY = "Yalnız Yapma";
export const BRAND_LEGAL = "YALNIZ YAPMA";
export const BRAND_LOGO = "YY";
export const SERVICE_CITY = "Antalya";

export type Locale = "tr" | "en";

export const locales: Locale[] = ["tr", "en"];
export const defaultLocale: Locale = "tr";

export type Translation = {
  meta: { title: string; description: string };
  nav: { how: string; useCases: string; safety: string; faq: string; cta: string };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    cardWhen: string;
    cardActivity: string;
  };
  how: {
    title: string;
    subtitle: string;
    steps: { title: string; body: string }[];
  };
  useCases: {
    title: string;
    subtitle: string;
    items: { title: string; body: string }[];
  };
  marquee: {
    title: string;
    subtitle: string;
    items: string[];
  };
  safety: {
    title: string;
    subtitle: string;
    points: { title: string; body: string }[];
    disclaimer: string;
  };
  groupEvents: {
    title: string;
    subtitle: string;
    joinFree: string;
    spotsLeft: string;
  };
  bento: {
    title: string;
    subtitle: string;
    premium: { title: string; desc: string };
    subscription: { title: string; desc: string };
    safety: { title: string; desc: string };
  };
  cta: {
    title: string;
    subtitle: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  footer: {
    tagline: string;
    serviceNote: string;
    rights: string;
  };
};

export const translations: Record<Locale, Translation> = {
  tr: {
    meta: {
      title: "YALNIZ YAPMA — Antalya Sosyal Kulübü",
      description: "Antalya'da artık yalnız değilsiniz. İster özel eşlikçi çağırın, ister toplu etkinliklere katılın.",
    },
    nav: {
      how: "Nasıl Çalışır",
      useCases: "Toplu Etkinlikler",
      safety: "Premium Hizmet",
      faq: "SSS",
      cta: "Bize Katıl",
    },
    hero: {
      badge: "Antalya · Türkiye'nin İlk Gerçek Sosyal Kulübü",
      title: "Antalya'da artık yalnız değilsiniz.",
      subtitle:
        "İster kendi kurallarınızla özel bir etkinliğe premium eşlikçi çağırın, ister kulübümüze abone olup haftalık toplu okey, sinema ve konser etkinliklerine katılarak yeni arkadaşlar edinin. İlk toplu etkinliğiniz bizden!",
      primaryCta: "Topluluğa Katıl (Ücretsiz Dene)",
      secondaryCta: "Özel Eşlikçi Çağır",
      cardWhen: "Bu Akşam · 20:00",
      cardActivity: "Akşam Yürüyüşü",
    },
    how: {
      title: "Nasıl Çalışır?",
      subtitle: "Sadece 3 adımda yepyeni bir sosyal çevre edin veya özel eşlikçini çağır.",
      steps: [
        { title: "Profilini Oluştur", body: "Kısa bir form doldurarak bize kendinden bahset." },
        { title: "Hesabını Doğrula", body: "Güvenlik için TCKN veya Kredi Kartı ile %100 güvenli doğrulama yap." },
        { title: "Paketini Seç", body: "İster aylık abone ol, ister tek seferlik premium eşlikçi talep et." },
        { title: "Sosyalleş", body: "Kuralları sen koy, güvenle sosyalleşmenin tadını çıkar." }
      ]
    },
    useCases: {
      title: "Hangi Durumlarda Bizi Tercih Edebilirsiniz?",
      subtitle: "Yalnız kalmak istemediğiniz her an, güvenilir eşlikçilerimiz ve topluluğumuz yanınızda.",
      items: [
        { title: "Konser ve Etkinlikler", body: "En sevdiğiniz sanatçının konserine tek gitmek istemediğinizde." },
        { title: "Akşam Yemekleri", body: "Yeni bir mekanı keşfederken size eşlik edecek kaliteli bir sohbet aradığınızda." },
        { title: "Spor ve Doğa", body: "Yürüyüş, tenis veya doğa gezilerinde motivasyon ve yol arkadaşı aradığınızda." },
        { title: "Özel Davetler", body: "Düğün, nişan veya şirket yemeklerinde yanınızda profesyonel bir eşlikçi istediğinizde." },
        { title: "Hobi Grupları", body: "Okey, kutu oyunları veya atölye çalışmalarına katılacak ekip eksik olduğunda." },
        { title: "Şehir Keşfi", body: "Şehre yeni geldiğinizde size rehberlik edecek güvenilir bir yerel dosta ihtiyaç duyduğunuzda." }
      ]
    },
    marquee: {
      title: "Genişleyen Ailemiz",
      subtitle: "Her gün büyüyen ve sosyalleşen elit üyelerimizle tanışın.",
      items: ["Sosyalleşen Bireyler", "Mutlu Çiftler", "Toplu Etkinlikler", "Güvenilir Platform", "Premium Hizmet", "7/24 Destek"]
    },
    safety: {
      title: "Güvenliğiniz Önceliğimiz",
      subtitle: "Platformumuz %100 güvenli, saygılı ve platonik sosyal etkinlikler için tasarlanmıştır.",
      points: [
        { title: "Kimlik Doğrulaması", body: "Tüm üyelerimiz T.C. Kimlik numarasıyla doğrulanır." },
        { title: "Platonik Ortam", body: "Etkinliklerimiz arkadaşlık ve sosyalleşme amaçlıdır." }
      ],
      disclaimer: "Herhangi bir rahatsız edici durumda 7/24 destek hattımıza ulaşabilirsiniz."
    },
    groupEvents: {
      title: "Bu Haftanın Toplu Etkinlikleri",
      subtitle: "Hafta başı topluluk tarafından oylanan güncel etkinlikler. Kontenjan dolmadan yerini ayırt!",
      joinFree: "İlk Katılım Ücretsiz",
      spotsLeft: "Son {n} Yer",
    },
    bento: {
      title: "Size Uygun Olanı Seçin",
      subtitle: "Her bütçeye ve yaşam tarzına uygun bir sosyal çözümümüz var.",
      premium: {
        title: "Bireysel Premium Eşlikçi",
        desc: "Senin seçtiğin mekan, senin kuralların. Sadece sana özel, güvenlik onayı alınmış etkinlik partneri.",
      },
      subscription: {
        title: "Sosyal Kulüp Aboneliği",
        desc: "Aylık sabit ücretle haftalık toplu etkinliklere (okey, halı saha, sinema) katıl, yepyeni bir çevre edin.",
      },
      safety: {
        title: "Doğrulanmış ve Güvenilir Topluluk",
        desc: "Sisteme katılan herkes kimlik doğrulamasından ve mülakattan geçer. %100 Platonik, %100 Güvenli.",
      },
    },
    cta: {
      title: "Özel Etkinliğiniz İçin Başvurun",
      subtitle: "Kendi etkinliğiniz için profesyonel partnerinizi hemen rezerve edin.",
    },
    faq: {
      title: "Sık sorulan sorular",
      items: [
        {
          q: "Toplu etkinlik aboneliği nasıl çalışıyor?",
          a: "Aylık abonelik sistemimize dahil olduğunuzda, her hafta üyelerimiz arasında oylanan (örneğin Okey 4'lüsü, Kadınlar Matinesi, Halı Saha) 3-4 farklı etkinliğe katılma hakkı kazanırsınız. İlk etkinliğe katılım tamamen ücretsizdir!",
        },
        {
          q: "Premium Eşlikçi hizmeti nedir?",
          a: "Toplu etkinlikler yerine sadece kendi belirlediğiniz bir saatte, kendi belirlediğiniz mekanda size özel birinin eşlik etmesini isterseniz, güvenlik onayı alınmış kadromuzdan size özel bir partner atanır.",
        },
        {
          q: "Diğer katılımcıların profilini görebilir miyim?",
          a: "Toplu etkinliklerde gizlilik esastır. Sadece etkinliğe katılan diğer kişilerin onaylanmış yuvarlak profil fotoğraflarını görebilirsiniz, detaylı kişisel bilgilerine erişim kapalıdır.",
        },
        {
          q: "Bu bir flört uygulaması mı?",
          a: "Kesinlikle hayır. Biz profesyonel bir sosyal etkinlik kulübüyüz. Bireysel eşlikçi hizmetimizde ve toplu etkinliklerimizde kurallar nettir ve platoniktir.",
        },
      ],
    },
    footer: {
      tagline: "Antalya'da etkinliğe yalnız gitmeyin — sosyalleşin.",
      serviceNote: "YALNIZ YAPMA şu an yalnızca Antalya'da hizmet vermektedir.",
      rights: "Tüm hakları saklıdır.",
    },
  },
  en: {
    // English translations abbreviated for time, maintaining structure
    meta: {
      title: "YALNIZ YAPMA — Antalya Social Club",
      description: "You are never alone in Antalya.",
    },
    nav: {
      how: "How it Works",
      useCases: "Group Events",
      safety: "Premium Service",
      faq: "FAQ",
      cta: "Join Us",
    },
    hero: {
      badge: "Antalya · Turkey's First Social Club",
      title: "You are no longer alone in Antalya.",
      subtitle: "Hire a premium companion for your private event, or subscribe to our club to join weekly group events.",
      primaryCta: "Join the Community",
      secondaryCta: "Hire Premium Companion",
      cardWhen: "Tonight · 20:00",
      cardActivity: "Evening Walk",
    },
    how: {
      title: "How it Works?",
      subtitle: "Get a new social circle or a private companion in just 3 steps.",
      steps: [
        { title: "Create Profile", body: "Tell us about yourself." },
        { title: "Verify Account", body: "100% safe verification for security." },
        { title: "Choose Package", body: "Subscribe monthly or request a one-time companion." },
        { title: "Socialize", body: "Enjoy safe socialization on your own terms." }
      ]
    },
    useCases: {
      title: "When to Choose Us?",
      subtitle: "Whenever you don't want to be alone, our trusted companions and community are with you.",
      items: [
        { title: "Concerts & Events", body: "When you don't want to go to your favorite artist's concert alone." },
        { title: "Dinners", body: "When you are looking for quality conversation to accompany you while discovering a new place." },
        { title: "Sports & Nature", body: "When you are looking for motivation and a companion in trekking, tennis or nature trips." },
        { title: "Private Invitations", body: "When you want a professional companion with you at weddings, engagements or corporate dinners." },
        { title: "Hobby Groups", body: "When the team is missing to participate in Okey, board games or workshops." },
        { title: "City Discovery", body: "When you need a reliable local friend to guide you when you are new to the city." }
      ]
    },
    marquee: {
      title: "Our Growing Family",
      subtitle: "Meet our elite members who grow and socialize every day.",
      items: ["Social Individuals", "Happy Couples", "Group Events", "Trusted Platform", "Premium Service", "24/7 Support"]
    },
    safety: {
      title: "Your Safety is Our Priority",
      subtitle: "Our platform is designed for 100% safe, respectful and platonic social events.",
      points: [
        { title: "ID Verification", body: "All our members are ID verified." },
        { title: "Platonic Environment", body: "Our events are for friendship and socialization." }
      ],
      disclaimer: "In any uncomfortable situation, you can reach our 24/7 support line."
    },
    groupEvents: {
      title: "This Week's Group Events",
      subtitle: "Voted by the community every week. Grab your spot before it's full!",
      joinFree: "First Event is Free",
      spotsLeft: "{n} Spots Left",
    },
    bento: {
      title: "Choose What Fits You",
      subtitle: "We have a social solution for every budget.",
      premium: {
        title: "Premium 1-on-1 Companion",
        desc: "Your place, your rules. A vetted partner just for you.",
      },
      subscription: {
        title: "Social Club Subscription",
        desc: "Join weekly group events with a monthly fee and meet new people.",
      },
      safety: {
        title: "Vetted and Safe Community",
        desc: "Everyone is ID verified. 100% Platonic, 100% Safe.",
      },
    },
    cta: {
      title: "Apply for a Private Event",
      subtitle: "Reserve your professional partner for your own event.",
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        {
          q: "Is this a dating app?",
          a: "No. We are a professional social event club.",
        },
      ],
    },
    footer: {
      tagline: "Don't do it alone in Antalya.",
      serviceNote: "Currently available only in Antalya.",
      rights: "All rights reserved.",
    },
  },
};
