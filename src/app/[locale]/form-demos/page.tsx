import { TypeformStyle } from "@/components/forms/TypeformStyle";
import { WizardStyle } from "@/components/forms/WizardStyle";
import { FloatingStyle } from "@/components/forms/FloatingStyle";
import { BentoStyle } from "@/components/forms/BentoStyle";

export default function FormDemosPage() {
  return (
    <div className="min-h-screen bg-sand-50 py-20 px-4 font-sans">
      <div className="max-w-5xl mx-auto text-center mb-20">
        <h1 className="text-5xl font-display font-bold text-ink mb-6">Modern Başvuru Formu Testleri</h1>
        <p className="text-xl text-ink-muted">Aşağıda 4 farklı konseptte hazırlanmış "Başvuru Formu" bulunmaktadır.<br/> En beğendiğiniz konsepti seçtiğinizde, onu ana sitemize entegre edeceğim.</p>
      </div>

      <div className="space-y-32">
        {/* Konsept 1 */}
        <section>
          <div className="text-center mb-8">
            <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">Konsept 1</span>
            <h2 className="text-3xl font-bold text-ink mt-4">Typeform Tarzı (Sohbet)</h2>
            <p className="text-slate-500 mt-2">Kullanıcıyla sohbet ediyormuş gibi, tek tek soru soran interaktif deneyim.</p>
          </div>
          <TypeformStyle />
        </section>

        {/* Konsept 2 */}
        <section>
          <div className="text-center mb-8">
            <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">Konsept 2</span>
            <h2 className="text-3xl font-bold text-ink mt-4">Multi-Step Sihirbaz</h2>
            <p className="text-slate-500 mt-2">Formu 3 küçük ve yormayan parçaya bölen sihirbaz.</p>
          </div>
          <WizardStyle />
        </section>

        {/* Konsept 3 */}
        <section>
          <div className="text-center mb-8">
            <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">Konsept 3</span>
            <h2 className="text-3xl font-bold text-ink mt-4">Floating Labels (Modern Minimal)</h2>
            <p className="text-slate-500 mt-2">Google Material tarzı, çizgileri gizlenmiş, yazı yazdıkça başlıkları havaya kalkan tertemiz form.</p>
          </div>
          <FloatingStyle />
        </section>

        {/* Konsept 4 */}
        <section>
          <div className="text-center mb-8">
            <span className="bg-brand-100 text-brand-700 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide uppercase">Konsept 4</span>
            <h2 className="text-3xl font-bold text-ink mt-4">Bento Box İnteraktif Form</h2>
            <p className="text-slate-500 mt-2">Açılır listeler yerine kocaman, tıklanabilir dokunmatik odaklı kartların olduğu lüks yapı.</p>
          </div>
          <BentoStyle />
        </section>
      </div>
    </div>
  )
}
