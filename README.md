# TAKMIL Teacher Picture Training (Vercel)

Urdu + English app. 14 sabaq (video, key points, wrong/right photos), 7 sawal ka quiz.
Koi Firebase nahi: login aur data Vercel par hi (Vercel Functions + Vercel Blob) save hota hai.

## Kaise chalta hai
- **Login:** Username + password (sab ke liye ek hi password ho sakta hai). Users `/admin` se bulk upload hote hain: CSV mein 3 columns `name, role, username`.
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
2. "Bulk upload users": CSV (name, role, username) paste ya file chunein, password box mein sab ka password likhein, Upload dabayen.
   Role: Teacher, Coordinator ya Regional Coordinator. Naam English mein likhein.
3. Dashboard mein charts, role-wise progress, lesson-wise watch count, aur har user ki detail (kon se sabaq dekhe, quiz diya ya nahi) dikhti hai.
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
