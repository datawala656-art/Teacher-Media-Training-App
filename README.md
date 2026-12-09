# TAKMIL Teacher Picture Training (Vercel + Firebase)

Urdu training app. 14 sabaq (har sabaq mein video, nukte, sahi/ghalat photo), 7 sawal ka quiz,
aur coordinator dashboard (`/admin`). Koi build step nahi: yeh seedha static website hai.

## Folder
    index.html            teacher app          admin.html      coordinator dashboard (/admin)
    assets/content.js     saara text, video aur quiz yahan hai (sirf yeh file badalni parti hai)
    assets/firebase.js    Firebase config (yahan apni keys paste karni hain)
    media/videos/         14 mp4 videos       media/img/      sahi/ghalat photos
    firestore.rules       Firebase security   vercel.json     Vercel settings
    docs/                 voice-over scripts

## Step 1: Firebase (15 minute, ek baar)
1. https://console.firebase.google.com par "Add project" karein.
2. Build > Authentication > Sign-in method: **Anonymous** aur **Email/Password** dono Enable karein.
3. Build > Firestore Database > Create database (Production mode).
4. Firestore > Rules mein `firestore.rules` ka content paste karke **Publish** karein.
5. Project settings > Your apps > Web (`</>`) > app register karein. Jo `firebaseConfig` mile
   woh `assets/firebase.js` mein paste karein.
6. Coordinator banana: Authentication > Users > Add user (email + password). Us user ka **UID** copy karein.
   Firestore mein collection `admins` banayein, Document ID = woh UID, ek field `ok` = true.

## Step 2: GitHub par upload
1. https://github.com par naya repository banayein (Private theek hai).
2. Is poore folder ko upload karein. Browser mein sirf 100 files tak upload hoti hain;
   zyada ho to GitHub Desktop ya `git push` use karein. Folder ka size takreeban 24 MB hai.

## Step 3: Vercel par deploy
1. https://vercel.com par GitHub se login karein > **Add New > Project** > apna repository Import karein.
2. Framework Preset: **Other**. Build Command aur Output Directory khali chhor dein. **Deploy** dabayen.
3. 1 minute mein link mil jata hai, jaise `https://your-app.vercel.app`.
4. **Zaroori:** Firebase Console > Authentication > Settings > **Authorized domains** mein
   apna Vercel domain (`your-app.vercel.app`) add karein, warna login nahi chalega.

## Step 4: Istemal
- Teachers ko link WhatsApp par bhejein. Phone mein Chrome menu > **Add to Home screen** se yeh app jaisi
  install ho jati hai. APK ki zaroorat nahi. Phir bhi APK chahiye ho to https://www.pwabuilder.com
  mein apna Vercel link daal kar Android package bana sakte hain.
- Coordinator dashboard: `https://your-app.vercel.app/admin`. Search, status/coordinator filter aur CSV download maujood hai.

## Content badalna
`assets/content.js` mein sabaq ka text, video ka naam, photo aur quiz ke sawal badle ja sakte hain.
Naye video `media/videos/` mein rakhein. Har badlav ke baad GitHub par push karein, Vercel khud dobara deploy kar deta hai.

## Camera aur photo ke usool (app mein shamil)
- Video `ang.mp4`: aara (landscape) mobile, bacchon ka rukh camera ki taraf, saamne se aur aankhon ki satah par, bina crop.
- Sabaq ke andar sahi/ghalat photos poori dikhai jati hain (crop nahi hoti), taake bacche poora frame dekh sakein.
- App mein koi emoji istemal nahi hua; sirf saaf icons hain.

## Awaz (voice-over)
`ang.mp4` abhi khamosh hai. `docs/ang_video_script_urdu.md` parh kar audio record karein, phir:

    ffmpeg -i ang.mp4 -i ang_audio.mp3 -map 0:v -map 1:a -c:v copy -c:a aac -af apad -shortest ang_voice.mp4

Naya file `media/videos/ang.mp4` ke naam se replace kar dein. Baqi 13 videos mein awaz pehle se hai.

## Zaroori hadein
- Teacher ki pehchan us phone ke browser mein save hoti hai. Browser data saaf ho ya doosra phone ho to naya record banta hai (phone number se pehchan lein).
- Registration mein password nahi hai. Chahein to "training code" ka field add kiya ja sakta hai.
- Jo teacher app kholta hi nahi, woh dashboard mein nahi aata.
