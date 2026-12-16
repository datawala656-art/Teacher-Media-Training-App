// All text lives here in two languages: {ur, en}. Edit text, videos or photos in this file only.
const v = n => `/media/videos/${n}.mp4`, i = n => `/media/img/${n}.jpg`;
const t = (ur, en) => ({ ur, en });
export const LESSONS = {
  ang: {title:t('کیمرہ پکڑنے کا طریقہ اور زاویہ','Holding the camera and the angle'), video:v('ang'), good:i('g_book'), bad:i('b_book'),
    goodNote:t('سامنے سے سیدھی تصویر','Straight, from the front'), badNote:t('سائیڈ سے لی گئی، ٹیڑھی تصویر','Taken from the side, tilted'),
    points:[t('موبائل ہمیشہ آڑا (لینڈ اسکیپ) پکڑیں','Always hold the phone sideways (landscape)'),t('بچے کیمرے کی طرف منہ کریں اور بینر ان کے پیچھے ہو','Children face the camera and the banner is behind them'),t('کیمرہ سامنے سے اور آنکھوں کی سطح پر رکھیں','Camera in front, at eye level'),t('اتنا پیچھے ہٹیں کہ بینر اور سب بچے فریم میں آ جائیں','Step back so the banner and all children fit in the frame'),t('تصویر کاٹیں (crop) نہیں اور فلٹر نہ لگائیں','Do not crop the picture and do not use filters')]},
  banner: {title:t('بینر درست لگائیں','Fix the banner correctly'), video:v('banner'), good:i('g_students'), bad:i('b_stat'),
    goodNote:t('بینر پورا اور صاف','Banner full and clear'), badNote:t('بینر ایک طرف سے کٹا ہوا','Banner cut off on one side'),
    points:[t('TAKMIL کا بینر بچوں کے پیچھے دیوار پر سیدھا لگائیں','Hang the TAKMIL banner straight on the wall behind the children'),t('بینر پورا اور صاف پڑھا جائے','The banner must be fully visible and readable'),t('بچے بینر کے آگے نہ آئیں','Children must not stand in front of the banner'),t('بینر کا اوپر والا حصہ بھی فریم میں ہو','Keep the top of the banner in the frame')]},
  rows: {title:t('بچوں کی قطاریں بنائیں','Make rows of children'), video:v('rows'), good:i('g_stat'), bad:i('b_students'),
    goodNote:t('تین صاف قطاریں','Three clear rows'), badNote:t('بچوں کی پیٹھ کیمرے کی طرف','Children have their backs to the camera'),
    points:[t('پیچھے کھڑے، درمیان اور آگے بیٹھے بچے: تین قطاریں','Three rows: back standing, middle and front sitting'),t('لمبے بچے پیچھے، چھوٹے بچے آگے','Tall children at the back, small children in front'),t('ہر بچے کا چہرہ نظر آئے','Every face must be visible'),t('تصویر سے پہلے سب کو کیمرے کی طرف دیکھنے کو کہیں','Ask everyone to look at the camera before you click')]},
  items: {title:t('چیز ہاتھ میں اوپر پکڑیں','Hold the item up'), video:v('items'), good:i('g_cert'), bad:i('b_cert'),
    goodNote:t('چیز سینے کے برابر، چہرہ کھلا','Item at chest level, face visible'), badNote:t('چیز چہرے کے سامنے، چہرے چھپ گئے','Item in front of faces, faces hidden'),
    points:[t('کتاب، کاپی یا سرٹیفکیٹ سینے کے برابر پکڑیں','Hold the book, copy or certificate at chest level'),t('چیز کا رخ کیمرے کی طرف رکھیں','Face the item toward the camera'),t('چیز چہرے کے سامنے نہ آئے','The item must not cover the face')]},
  camera: {title:t('کیمرہ صحیح پکڑیں','Hold the camera correctly'), video:v('camera'), good:i('g_book'), bad:i('b_tech'),
    goodNote:t('روشن اور صاف','Bright and clear'), badNote:t('بہت اندھیری تصویر','Too dark'),
    points:[t('موبائل آڑا اور آنکھوں کی سطح پر','Phone sideways, at eye level'),t('روشنی بچوں کے چہروں پر ہو، کھڑکی بچوں کے پیچھے نہ ہو','Light on the children\'s faces; no window behind them'),t('دونوں ہاتھ سے پکڑیں اور ایک سیکنڈ رکیں','Hold with both hands and wait one second'),t('لینس صاف کریں، کوئی فلٹر نہ لگائیں','Clean the lens and use no filter')]},
  assess: {title:t('ٹیسٹ اور ٹیکنالوجی کی تصویر','Assessment and technology pictures'), video:v('assess'), good:i('g_assess'), bad:i('b_assess'),
    goodNote:t('سامنے سے، بینر نظر آ رہا ہے','From the front, banner visible'), badNote:t('پیچھے سے، چہرے اور بینر غائب','From behind: faces and banner missing'),
    points:[t('تصویر ہمیشہ بچوں کے سامنے سے لیں','Always take the picture from the front of the children'),t('بچے لکھتے ہوئے یا اسکرین دیکھتے ہوئے نظر آئیں','Children should be seen writing or looking at the screen'),t('بینر یا اسکرین فریم میں ہو','Keep the banner or screen in the frame')]},
  check: {title:t('تصویر بھیجنے سے پہلے جانچ','Check before you send'), video:v('check'), good:i('g_act'), bad:i('b_act'),
    goodNote:t('جانچ میں کامیاب','Passes the check'), badNote:t('جانچ میں ناکام، دوبارہ لیں','Fails the check: retake'),
    points:[t('کیا بینر صاف نظر آ رہا ہے؟','Is the banner clear?'),t('کیا سب بچوں کے چہرے نظر آ رہے ہیں؟','Are all faces visible?'),t('کیا چیزیں ہاتھ میں اوپر ہیں؟','Are the items held up?'),t('کیا تصویر روشن، آڑی اور بغیر کاٹے ہے؟','Is the picture bright, landscape and uncropped?'),t('کسی جواب میں "نہیں" ہو تو دوبارہ تصویر لیں','If any answer is "no", take the picture again')]},
  pic1: {title:t('اسکول اسٹوڈنٹس','School Students'), video:v('pic1'), good:i('g_students'), bad:i('b_students'),
    goodNote:t('پوری کلاس، صاف چہرے','Whole class, clear faces'), badNote:t('چہرے نظر نہیں آ رہے','Faces not visible'),
    points:[t('پوری کلاس تین قطاروں میں','Whole class in three rows'),t('استاد پیچھے یا ایک طرف','Teacher at the back or to one side'),t('بینر بچوں کے بالکل پیچھے','Banner directly behind the children'),t('ایک یا دو بہترین تصویریں بھیجیں','Send the best one or two pictures')]},
  pic2: {title:t('بکس ڈسٹری بیوشن','Books Distribution'), video:v('pic2'), good:i('g_book'), bad:i('b_book'),
    goodNote:t('سب کتابیں سامنے','All books in front'), badNote:t('بینر نہیں، کتابوں سے چہرے چھپے','No banner, books hide faces'),
    points:[t('ہر بچہ اپنی کتاب پکڑے','Every child holds their own book'),t('سرورق کیمرے کی طرف، سینے کے برابر','Cover facing the camera, at chest level'),t('بینر بچوں کے پیچھے','Banner behind the children')]},
  pic3: {title:t('اسٹیشنری ڈسٹری بیوشن','Stationary Distribution'), video:v('pic3'), good:i('g_bag'), bad:i('b_stat'),
    goodNote:t('سامان اوپر، بینر پورا','Items up, banner full'), badNote:t('بینر کٹا، سامان نیچے','Banner cut, items held low'),
    points:[t('کاپیاں، پنسل یا بیگ ہر بچے کے ہاتھ میں','Copies, pencils or bags in every child\'s hands'),t('سامان سینے کے برابر اوپر','Items held up at chest level'),t('تین قطاریں اور پورا بینر','Three rows and the full banner')]},
  pic4: {title:t('اسیسمنٹ','Assessment'), video:v('pic4'), good:i('g_assess'), bad:i('b_assess'),
    goodNote:t('بچے لکھتے ہوئے، بینر نظر آ رہا','Children writing, banner visible'), badNote:t('پیچھے سے تصویر','Picture from behind'),
    points:[t('ہر بچے کے پاس پرچہ ہو','Every child has a paper'),t('کیمرہ سامنے سے','Camera in front of the class'),t('بینر یا بورڈ فریم میں','Banner or board in the frame'),t('چھوٹے کمرے میں کونے سے سامنے کا رخ لیں','In a small room, stand in a corner facing the front')]},
  pic5: {title:t('ٹیکنالوجی کا استعمال','Technology Usage'), video:v('pic5'), good:i('g_tech'), bad:i('b_tech'),
    goodNote:t('اسکرین، بچے اور بینر نظر آ رہے ہیں','Screen, children and banner visible'), badNote:t('اندھیرا، پیٹھ کیمرے کی طرف','Dark, backs to the camera'),
    points:[t('پروجیکٹر، اسکرین یا ڈیوائس کا استعمال نظر آئے','Show the projector, screen or device in use'),t('بچے اور اسکرین دونوں فریم میں','Children and screen both in the frame'),t('کمرہ اندھیرا ہو تو کھڑکی کھولیں یا لائٹ جلائیں','If the room is dark, open a window or switch on a light')]},
  pic6: {title:t('سرٹیفکیٹ ڈسٹری بیوشن','Certificate Distribution'), video:v('pic6'), good:i('g_cert'), bad:i('b_cert'),
    goodNote:t('سرٹیفکیٹ سینے پر، چہرہ کھلا','Certificate at chest, face clear'), badNote:t('چہرے چھپے، بینر نہیں','Faces covered, no banner'),
    points:[t('سرٹیفکیٹ سینے کے برابر پکڑیں','Hold the certificate at chest level'),t('رخ کیمرے کی طرف، چہرہ کھلا','Face it to the camera, keep the face clear'),t('بینر پیچھے','Banner behind')]},
  pic7: {title:t('دوسری سرگرمیاں','Other Activities'), video:v('pic7'), good:i('g_act'), bad:i('b_act'),
    goodNote:t('کام اور بینر دونوں نظر آ رہے ہیں','Work and banner both visible'), badNote:t('بچے بکھرے، بینر آدھا چھپا','Scattered, banner half hidden'),
    points:[t('بچوں کا کام یا سرگرمی کیمرے کی طرف','Children show their work or activity to the camera'),t('بینر برابر میں پورا نظر آئے','Banner fully visible beside them'),t('پس منظر صاف ہو','Keep the background clean'),t('ہر سرگرمی کی ایک یا دو تصویریں','One or two pictures per activity')]}
};
export const SECTIONS = [
  {title:t('کیمرہ اور زاویہ','Camera and angle'), sub:t('سب سے پہلے یہ دیکھیں','Start here'), ids:['ang']},
  {title:t('بنیادی تربیت','Basic training'), sub:t('چھ بنیادی سبق','Six basic lessons'), ids:['banner','rows','items','camera','assess','check']},
  {title:t('سات اقسام کی تصاویر','The 7 picture types'), sub:t('ہر قسم کی تصویر کیسے لینی ہے','How to take each type of picture'), ids:['pic1','pic2','pic3','pic4','pic5','pic6','pic7']}
];
export const ALL_IDS = SECTIONS.flatMap(s => s.ids);
const GENERAL = [
  {q:t('موبائل کیسے پکڑنا ہے؟','How should the phone be held?'), o:[t('کھڑا (پورٹریٹ)','Upright (portrait)'),t('آڑا (لینڈ اسکیپ)','Sideways (landscape)'),t('الٹا','Upside down')], a:1},
  {q:t('بینر کہاں ہونا چاہیے؟','Where should the banner be?'), o:[t('بچوں کے پیچھے، پورا نظر آئے','Behind the children, fully visible'),t('ہاتھ میں پکڑا ہو','In their hands'),t('بینر کی ضرورت نہیں','No banner needed')], a:0},
  {q:t('بچوں کا رخ کس طرف ہو؟','Which way should the children face?'), o:[t('بینر کی طرف','Toward the banner'),t('کیمرے کی طرف','Toward the camera'),t('دیوار کی طرف','Toward the wall')], a:1},
  {q:t('سرٹیفکیٹ کہاں پکڑنا ہے؟','Where should the certificate be held?'), o:[t('چہرے کے سامنے','In front of the face'),t('سینے کے برابر','At chest level'),t('زمین پر','On the ground')], a:1},
  {q:t('تصویر کہاں سے لینی ہے؟','Where should the picture be taken from?'), o:[t('بچوں کے پیچھے سے','From behind the children'),t('سامنے سے، آنکھوں کی سطح پر','From the front, at eye level'),t('بہت اوپر سے','From very high up')], a:1},
  {q:t('تصویر بھیجنے سے پہلے کیا کرنا ہے؟','What should you do before sending a picture?'), o:[t('اسے کاٹ کر (crop) چھوٹا کرنا','Crop it smaller'),t('فلٹر لگانا','Add a filter'),t('اصل تصویر ہی بھیجنا','Send the original picture')], a:2},
  {q:t('اگر تصویر دھندلی یا اندھیری ہو تو؟','If the picture is blurry or dark?'), o:[t('وہی بھیج دیں','Send it anyway'),t('دوبارہ تصویر لیں','Take it again'),t('ایڈیٹ کر کے روشن کریں','Brighten it by editing')], a:1}
];
const PICTURES = [
  {q:t('اسکول اسٹوڈنٹس کی تصویر میں کیا نظر آنا چاہیے؟','What must be visible in the School Students picture?'), o:[t('صرف استاد','Only the teacher'),t('پوری کلاس تین قطاروں میں اور بینر','The whole class in three rows, and the banner'),t('صرف فرش','Only the floor')], a:1},
  {q:t('بکس ڈسٹری بیوشن میں کتاب کیسے پکڑنی ہے؟','How should the book be held in a Books Distribution picture?'), o:[t('گود میں کھلی ہوئی','Open on the lap'),t('پیٹھ کے پیچھے','Behind the back'),t('سرورق کیمرے کی طرف، سینے کے برابر','Cover facing the camera, at chest level')], a:2},
  {q:t('اسٹیشنری ڈسٹری بیوشن میں سامان کہاں ہو؟','Where should the items be in a Stationary Distribution picture?'), o:[t('بیگ کے اندر','Inside the bag'),t('ہاتھ میں سینے کے برابر اوپر','Held up at chest level'),t('زمین پر','On the floor')], a:1},
  {q:t('اسیسمنٹ کی تصویر کہاں سے لیں؟','Where should an Assessment picture be taken from?'), o:[t('کلاس کے سامنے سے، بچے لکھتے ہوئے نظر آئیں','From the front, with children seen writing'),t('بچوں کے پیچھے سے','From behind the children'),t('کمرے کے باہر سے','From outside the room')], a:0},
  {q:t('ٹیکنالوجی کی تصویر میں کیا دکھانا ہے؟','What must the Technology Usage picture show?'), o:[t('صرف دیوار','Only the wall'),t('صرف پروجیکٹر','Only the projector'),t('اسکرین یا ڈیوائس کا استعمال اور بچے','The screen or device in use, and the children')], a:2},
  {q:t('سرٹیفکیٹ کی تصویر میں سرٹیفکیٹ کہاں ہو؟','Where should the certificate be in a Certificate Distribution picture?'), o:[t('چہرے کے سامنے','In front of the face'),t('سینے کے برابر، چہرہ کھلا','At chest level, face clear'),t('جیب میں','In the pocket')], a:1},
  {q:t('دوسری سرگرمیوں کی تصویر میں کیا ہونا چاہیے؟','What should an Other Activities picture have?'), o:[t('بچے اپنا کام دکھا رہے ہوں اور بینر نظر آئے','Children showing their work, with the banner visible'),t('بینر آدھا چھپا ہوا','The banner half hidden'),t('صرف کمرہ','Only the room')], a:0}
];
export const QUIZZES = {
  general: {title:t('کوئز 1: کیمرہ اور بنیادی تربیت','Quiz 1: Camera and basic training'), qs: GENERAL},
  pictures: {title:t('کوئز 2: تصاویر کی اقسام','Quiz 2: The 7 picture types'), qs: PICTURES}
};
export const GEN_IDS = SECTIONS[0].ids.concat(SECTIONS[1].ids), PIC_IDS = SECTIONS[2].ids;
export const PASS_MARK = 5;
