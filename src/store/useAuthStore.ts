import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Notification = {
  id: string;
  title: string;
  message: string;
  read: boolean;
  date: string;
  link?: string;
};

export type CompanionRequest = {
  id: string;
  concept: string;
  hours: number;
  status: 'Fiyat Teklifi Bekleniyor' | 'Onay Bekliyor' | 'Eşleşti';
  date: string;
  details?: string;
  timeDetails?: string;
  createdAt: string;
};

export interface Review {
  id: string;
  authorName: string;
  rating: number; // 1 to 10
  comment: string;
  date: string;
  eventName: string;
}

export type User = {
  id: string;
  name: string;
  email: string;
  tckn?: string;
  points: number;
  isVerified: boolean;
  reviews: Review[];
  joinedEvents: number[];
  hobbies: string[];
  gender?: string;
  avatar?: string;
  notifications: Notification[];
  companionRequests: CompanionRequest[];
};

interface AuthState {
  usersDb: Record<string, User>;
  user: User | null;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  isSuccessModalOpen: boolean;
  successEventId: number | null;
  openSuccessModal: (eventId: number) => void;
  closeSuccessModal: () => void;
  isPointsModalOpen: boolean;
  openPointsModal: () => void;
  closePointsModal: () => void;
  joinEvent: (eventId: number) => void;
  login: (email: string) => boolean;
  register: (name: string, email: string) => { success: boolean; error?: string };
  logout: () => void;
  verifyAccount: (tckn: string) => void;
  deductPoints: (amount: number) => boolean;
  addPoints: (amount: number) => void;
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  updateProfile: (hobbies: string[], gender: string, avatar: string) => void;
  requestCompanion: (requestData: { concept: string; hours: number; date: string; details?: string; timeDetails?: string }) => boolean;
  addReview: (targetUserId: string, authorName: string, rating: number, comment: string, eventName: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      usersDb: {},
      user: null,
      isAuthenticated: false,
      isAuthModalOpen: false,
      isSuccessModalOpen: false,
      successEventId: null,
      isPointsModalOpen: false,
      
      openAuthModal: () => set({ isAuthModalOpen: true }),
      closeAuthModal: () => set({ isAuthModalOpen: false }),
      
      joinEvent: (eventId) => {
        const { user, usersDb } = get();
        if (!user) return;
        if (user.joinedEvents.includes(eventId)) return;
        
        const newNotif = {
          id: Date.now().toString(),
          title: 'Etkinlik Biletiniz Onaylandı',
          message: 'Harika! Etkinliğe başarıyla katıldınız. Bilet detaylarınızı Etkinliklerim sekmesinden görebilirsiniz.',
          read: false,
          date: new Date().toISOString(),
          link: '/etkinliklerim'
        };
        
        const updatedUser = { 
          ...user, 
          joinedEvents: [...user.joinedEvents, eventId],
          notifications: [newNotif, ...(user.notifications || [])]
        };
        set({
          user: updatedUser,
          usersDb: { ...usersDb, [user.email]: updatedUser }
        });
      },
      
      openSuccessModal: (eventId) => set({ isSuccessModalOpen: true, successEventId: eventId }),
      closeSuccessModal: () => set({ isSuccessModalOpen: false, successEventId: null }),

      openPointsModal: () => set({ isPointsModalOpen: true }),
      closePointsModal: () => set({ isPointsModalOpen: false }),

      login: (email) => {
        const { usersDb } = get();
        const existingUser = usersDb[email];
        
        if (existingUser) {
          set({ user: existingUser, isAuthenticated: true });
          return true;
        }
        
        return false;
      },
      
      register: (name, email) => {
        const { usersDb } = get();
        
        if (usersDb[email]) {
          return { success: false, error: "Bu e-posta adresiyle zaten bir hesap var." };
        }

        const newUser: User = { 
          id: Date.now().toString(), 
          name, 
          email, 
          points: 0, 
          isVerified: false,
          joinedEvents: [], 
          hobbies: [], 
          companionRequests: [],
          reviews: [],
          notifications: [{ id: 'welcome', title: 'Hoş Geldiniz!', message: 'Aramıza hoş geldiniz! Güvenli eşlikçi platformunun tadını çıkarın.', read: false, date: new Date().toISOString(), link: '/#group-events' }]
        };

        set({
          user: newUser,
          isAuthenticated: true,
          usersDb: { ...usersDb, [email]: newUser }
        });
        
        return { success: true };
      },

      verifyAccount: (tckn) => {
        const { user, usersDb } = get();
        if (!user) return;
        
        const updatedUser = {
          ...user,
          tckn,
          isVerified: true,
          points: user.points + 100,
          notifications: [{ id: 'verified', title: 'Hesabınız Doğrulandı!', message: 'Tebrikler, hesabınızı başarıyla doğruladınız. 100 Etkinlik Puanı kazandınız!', read: false, date: new Date().toISOString(), link: '/#group-events' }, ...(user.notifications || [])]
        };

        set({
          user: updatedUser,
          usersDb: { ...usersDb, [user.email]: updatedUser }
        });
      },

      addReview: (targetUserId, authorName, rating, comment, eventName) => {
        const { user, usersDb } = get();
        if (!user) return;

        const targetUser = usersDb[targetUserId];
        if (!targetUser) return;

        const newReview = { id: Date.now().toString(), authorName, rating, comment, eventName, date: new Date().toISOString() };
        
        const updatedTargetUser = {
          ...targetUser,
          reviews: [newReview, ...(targetUser.reviews || [])]
        };

        const newUsersDb = { ...usersDb, [targetUserId]: updatedTargetUser };

        // Eğer mevcut kullanıcı kendi kendine yorum atıyorsa (olmamalı ama) state'i de güncelle
        if (user.id === targetUserId) {
          set({ user: updatedTargetUser, usersDb: newUsersDb });
        } else {
          set({ usersDb: newUsersDb });
        }
      },
      
      logout: () => set({ user: null, isAuthenticated: false }),
      
      deductPoints: (amount) => {
        const { user, usersDb } = get();
        if (!user || user.points < amount) return false;
        
        const updatedUser = { ...user, points: user.points - amount };
        set({ 
          user: updatedUser,
          usersDb: { ...usersDb, [user.email]: updatedUser }
        });
        return true;
      },
      
      addPoints: (amount) => {
        const { user, usersDb } = get();
        if (!user) return;
        
        const newNotif = {
          id: Date.now().toString(),
          title: 'Ödeme Başarılı',
          message: `Hesabınıza ${amount} etkinlik puanı başarıyla yüklendi.`,
          read: false,
          date: new Date().toISOString(),
          link: '/abonelik'
        };
        
        const updatedUser = { 
          ...user, 
          points: user.points + amount,
          notifications: [newNotif, ...(user.notifications || [])]
        };
        set({ 
          user: updatedUser,
          usersDb: { ...usersDb, [user.email]: updatedUser }
        });
      },
      
      markNotificationAsRead: (id) => {
        const { user, usersDb } = get();
        if (!user) return;
        
        const updatedNotifs = user.notifications.map(n => n.id === id ? { ...n, read: true } : n);
        const updatedUser = { ...user, notifications: updatedNotifs };
        
        set({ user: updatedUser, usersDb: { ...usersDb, [user.email]: updatedUser } });
      },
      
      markAllNotificationsAsRead: () => {
        const { user, usersDb } = get();
        if (!user) return;
        
        const updatedNotifs = user.notifications.map(n => ({ ...n, read: true }));
        const updatedUser = { ...user, notifications: updatedNotifs };
        
        set({ user: updatedUser, usersDb: { ...usersDb, [user.email]: updatedUser } });
      },
      
      updateProfile: (hobbies, gender, avatar) => {
        const { user, usersDb } = get();
        if (!user) return;
        
        const updatedUser = { ...user, hobbies, gender, avatar };
        set({ user: updatedUser, usersDb: { ...usersDb, [user.email]: updatedUser } });
      },
      
      requestCompanion: (requestData) => {
        const { user, usersDb } = get();
        if (!user) return false;

        const newRequest: CompanionRequest = {
          id: `REQ-${Date.now()}`,
          ...requestData,
          status: 'Fiyat Teklifi Bekleniyor',
          createdAt: new Date().toISOString()
        };

        const newNotif: Notification = {
          id: Date.now().toString() + '_notif',
          title: 'Premium Eşlikçi Talebi',
          message: `${requestData.concept} konseptli talebiniz alındı. Size özel fiyat teklifimizle en kısa sürede dönüş yapacağız.`,
          read: false,
          date: new Date().toISOString(),
          link: '/profilim',
        };

        const updatedUser = {
          ...user,
          companionRequests: [newRequest, ...(user.companionRequests || [])],
          notifications: [newNotif, ...(user.notifications || [])],
        };

        set({
          user: updatedUser,
          usersDb: { ...usersDb, [user.email]: updatedUser }
        });

        // Kendi sunucumuz üzerinden güvenilir e-posta gönderimi
        fetch('/api/send-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ user: updatedUser, requestData }),
        }).catch(err => console.error("Mail isteği gönderilemedi", err));

        return true;
      }
    }),
    {
      name: 'auth-storage', // Tarayıcı hafızasında tutmak için
    }
  )
);
