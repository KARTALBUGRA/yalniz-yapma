import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { tckn, birthYear } = await request.json();

    if (!tckn || !birthYear) {
      return NextResponse.json({ success: false, message: 'Eksik bilgi' }, { status: 400 });
    }

    // TCKN Algoritmik Doğrulaması (Checksum)
    const isTcknValid = (tc: string) => {
      if (tc.length !== 11) return false;
      if (tc[0] === '0') return false;
      
      const arr = tc.split('').map(Number);
      
      const oddSum = arr[0] + arr[2] + arr[4] + arr[6] + arr[8];
      const evenSum = arr[1] + arr[3] + arr[5] + arr[7];
      
      let digit10 = (oddSum * 7 - evenSum) % 10;
      if (digit10 < 0) digit10 += 10;
      
      if (digit10 !== arr[9]) return false;
      
      const sum10 = arr.slice(0, 10).reduce((a, b) => a + b, 0);
      if (sum10 % 10 !== arr[10]) return false;
      
      return true;
    };

    // Doğum yılı format ve mantık kontrolü
    const isBirthYearValid = (yearStr: string) => {
      const year = parseInt(yearStr, 10);
      const currentYear = new Date().getFullYear();
      // 18 yaşından büyük ve mantıklı bir yıl olmalı
      return year > 1900 && year <= currentYear - 18;
    };

    const isValid = isTcknValid(tckn) && isBirthYearValid(birthYear);

    // İnternet üzerinden sorgu hissi vermek için 1 saniyelik bekleme süresi
    await new Promise(resolve => setTimeout(resolve, 1000));

    return NextResponse.json({ success: isValid });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json({ success: false, message: 'Doğrulama servisine ulaşılamadı.' }, { status: 500 });
  }
}
