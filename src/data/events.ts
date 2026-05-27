export interface ClubEvent {
  id: number;
  title: string;
  date: string;
  location: string;
  category: string;
  totalSpots: number;
  filledSpots: number;
  avatars: string[];
  isPast?: boolean;
}

export const eventsData: ClubEvent[] = [
  {
    id: 1,
    title: "Okey 4'lüsü Aranıyor",
    date: "Pazartesi, 20:00",
    location: "Lara Sahil Cafe",
    category: "Oyun & Eğlence",
    totalSpots: 4,
    filledSpots: 0,
    isPast: true,
    avatars: []
  },
  {
    id: 2,
    title: "Kaleiçi Tarih Yürüyüşü",
    date: "Çarşamba, 18:30",
    location: "Kaleiçi, Antalya",
    category: "Kültür & Sosyal",
    totalSpots: 8,
    filledSpots: 0,
    avatars: []
  },
  {
    id: 3,
    title: "Açık Hava Sineması",
    date: "Cuma, 21:00",
    location: "Konyaaltı Açıkhava",
    category: "Sanat",
    totalSpots: 6,
    filledSpots: 0,
    avatars: []
  }
];
