# TAKMIL Teacher Picture Training (Vercel)

Urdu + English app. 14 sabaq (video, key points, wrong/right photos), 7 sawal ka quiz.
Koi Firebase nahi: login aur data Vercel par hi (Vercel Functions + Vercel Blob) save hota hai.

## Kaise chalta hai
- **Teacher login:** Teacher ID (phone number) + PIN. Yeh coordinator dashboard (`/admin`) se banai jati hain.
- **Coordinator dashboard:** `/admin`, ek admin password (Vercel Environment Variable `ADMIN_PASSWORD`).
  Wahan teachers add/import (CSV) hote hain, progress dikhta hai, PIN reset aur CSV download hota hai.
- **Offline:** Home screen par "Download for offline use" dabayen. Videos aur photos phone mein save ho jati hain.
  Uske baad app bina internet ke chalti hai. Progress phone mein save hota hai aur internet aate hi server par chala jata hai.
- **Language:** upar buttons se Urdu / Urdu + English / English.

## Vercel settings (ek baar)
Environment Variables: `ADMIN_PASSWORD`, `TOKEN_SECRET` (lambi random string), `BLOB_READ_WRITE_TOKEN`
(Vercel Storage > Blob store ko is project se connect karne par khud ban jata hai).

## Teachers ko kaise dein
1. `/admin` kholein, admin password se login.
2. "Add teacher" ya CSV import: `id,name,school,coordinator,pin` (pin khali ho to khud ban jata hai).
   Coordinator aur teacher ke naam English mein likhein.
3. Jo ID aur PIN ka table dikhe usay "Download credentials CSV" se save kar ke teachers ko bhejein.
4. Teachers ko app ka link bhejein. Chrome menu > **Add to Home screen** se app install ho jati hai.

## Content badalna
`assets/content.js` (Urdu + English text, quiz, video ke naam). Nayi videos `media/videos/` mein rakhein.
GitHub par file replace karte hi Vercel khud dobara deploy kar deta hai.

## Camera usool (app ke sabaq mein)
Aara (landscape) mobile, bache camera ki taraf munh kar ke aur banner unke peeche, samne se aur aankhon ki satah par,
bina crop aur bina filter. Photos sabaq mein poori dikhti hain, crop nahi hoti. Koi emoji istemal nahi hua.

## Hadein
- Teacher ka PIN bhoolne par admin `/admin` se "Reset PIN" kare.
- Videos ki awaz Urdu mein hai; English captions videos mein nahi hain.
- Data Vercel Blob mein hai (har teacher ki alag file, naam unguessable). Zyada hifazat chahiye to Vercel Blob ka private mode alag se lagana hoga.
