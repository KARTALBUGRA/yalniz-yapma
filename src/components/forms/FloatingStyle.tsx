"use client";

export function FloatingStyle() {
  return (
    <div className="w-full max-w-xl mx-auto bg-white p-10 rounded-3xl shadow-xl shadow-brand-900/5">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-display font-bold text-ink mb-2">Başvuru Formu</h2>
        <p className="text-slate-500">Antalya lansmanı için yerinizi ayırtın.</p>
      </div>

      <form className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative group">
            <input type="text" id="fname" required className="block w-full px-4 pt-6 pb-2 text-ink bg-transparent border-b-2 border-slate-200 appearance-none focus:outline-none focus:border-brand-500 peer" placeholder=" " />
            <label htmlFor="fname" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-brand-500 font-medium">İsim</label>
          </div>
          <div className="relative group">
            <input type="text" id="lname" required className="block w-full px-4 pt-6 pb-2 text-ink bg-transparent border-b-2 border-slate-200 appearance-none focus:outline-none focus:border-brand-500 peer" placeholder=" " />
            <label htmlFor="lname" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-brand-500 font-medium">Soyisim</label>
          </div>
        </div>

        <div className="relative group">
          <input type="email" id="femail" required className="block w-full px-4 pt-6 pb-2 text-ink bg-transparent border-b-2 border-slate-200 appearance-none focus:outline-none focus:border-brand-500 peer" placeholder=" " />
          <label htmlFor="femail" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-brand-500 font-medium">E-posta Adresi</label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="relative group">
            <input type="text" id="factivity" required className="block w-full px-4 pt-6 pb-2 text-ink bg-transparent border-b-2 border-slate-200 appearance-none focus:outline-none focus:border-brand-500 peer" placeholder=" " />
            <label htmlFor="factivity" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-brand-500 font-medium">Etkinlik Türü</label>
          </div>
          <div className="relative group">
            <input type="datetime-local" id="fdate" required className="block w-full px-4 pt-6 pb-2 text-ink bg-transparent border-b-2 border-slate-200 appearance-none focus:outline-none focus:border-brand-500 peer" placeholder=" " />
            <label htmlFor="fdate" className="absolute text-sm text-slate-400 duration-300 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] left-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-brand-500 font-medium">Tarih ve Saat</label>
          </div>
        </div>

        <div className="pt-4">
          <label className="block text-sm text-slate-500 font-medium mb-3">Partner Cinsiyet Tercihi</label>
          <div className="flex gap-4">
            {["Kadın", "Erkek", "Farketmez"].map(g => (
               <label key={g} className="flex-1 text-center cursor-pointer">
                 <input type="radio" name="fgender" className="peer sr-only" />
                 <div className="py-2.5 rounded-lg bg-sand-50 border border-slate-200 peer-checked:bg-brand-600 peer-checked:text-white peer-checked:border-brand-600 transition font-medium text-slate-600">
                    {g}
                 </div>
               </label>
            ))}
          </div>
        </div>

        <button type="submit" className="w-full mt-8 bg-ink text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition">
          Gönder
        </button>
      </form>
    </div>
  )
}
