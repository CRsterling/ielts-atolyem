# IELTS Atölyem

Türkçe kişisel IELTS çalışma planı, günlük takip ve bağlam içinde kelime tekrarları.

## Başlat

Repoyu klonla veya **Code → Download ZIP** ile indirip çıkart.
**IELTS-Atolyem.html** dosyasını Chrome veya Edge ile aç. Kullanım için kurulum ve sunucu gerekmez.

- Günlük görevler, tamamlanma durumu ve açılabilir çalışma ayrıntıları.
- Kelime, Türkçe anlam, collocation ve örnek cümle deposu.
- Boşluk doldurma oyunu ve aralıklı tekrar.
- Bölüm denemeleri, Writing metinleri ve Koç raporu.
- JSON yedeği indirme ve geri yükleme.

## Kendi Codex'inle kullan

1. Bağımsız geliştirmek istiyorsan önce repoyu kendi GitHub hesabına **Fork** et, sonra kendi kopyanı klonla.
2. Codex'te klonladığın klasörü çalışma klasörü olarak aç.
3. [CODEX_KURULUM_VE_TAKIP.txt](CODEX_KURULUM_VE_TAKIP.txt) içindeki başlangıç metnini kendi bilgilerinle doldurup sohbete yapıştır.
4. Kitaplarını `kaynaklar/` içine koy. PDF kitaplar bu repoda bulunmuyor.
5. Takip için uygulamadan JSON yedeği indir, `kayitlar/` içine koy ve Codex'ten dosyayı değerlendirmesini iste; alternatif olarak Koç raporunu sohbete yapıştır.

**Tarayıcı kayıtları Codex'e otomatik aktarılmaz.** Kayıtlar aynı dosya konumu ve tarayıcı profilinde tutulur. Düzenli yedek al; gizli sekme kullanma. `kayitlar/` ve `kaynaklar/` içerikleri Git tarafından varsayılan olarak dışlanır.

## Şablon plan

Başlangıç 1 Aralık 2026, sınav 1 Ocak 2027; Academic IELTS'te her bölümde en az 7.
Günlük 150 dakika, 31 Aralık 60 dakika hafif tekrar. Bunlar örnek ayarlardır; kendi tarih ve hedefin için Codex'e uyarlat.

Mindset for IELTS Level 2 ana kaynak; Grammar in Use ve 4000 Essential English Words 3 destek kaynaklarıdır. Vocabulary for IELTS, Atlas ve Engnovate çalışma planında destek olarak yer alır. Kitap içerikleri bu repoya dahil değildir.

## Geliştirme

Node.js 24+ gerekir. Ek paket kurulumu gerekmez.

```sh
cd kaynak
node --test scripts/learning.test.mjs
node scripts/build-offline.mjs
```

İkinci komut kökteki HTML'i günceller. `lib/learning.mjs` planı, `public/app.mjs` arayüzü, `scripts/offline-store.js` yerel kayıtları yönetir.

İsteğe bağlı sunucu kodu da kaynaklarda bulunur; bu repo bir çevrimiçi siteye bağlı değildir. Çevrimiçi yayın ayrı bir proje ve kurulum gerektirir.

Daha fazla bilgi: [BASLA.txt](BASLA.txt) ve [teknik açıklamalar](kaynak/README.md).
