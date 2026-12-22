/* ============================================================
   Basira — English / Arabic switch
   ------------------------------------------------------------
   The pages are written in Arabic. With ?lang=en (kept in
   localStorage "basira_lang") this file turns the page left to
   right and translates every UI text it knows, including text
   the dashboard renders later (MutationObserver). Customer data
   (product names, messages) stays as it is.
   Load it in <head> before the page's own scripts.
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'basira_lang';
  var q = new URLSearchParams(location.search).get('lang');
  if (q === 'en' || q === 'ar') { try { localStorage.setItem(KEY, q); } catch (e) {} }
  var lang = q || (function () { try { return localStorage.getItem(KEY); } catch (e) { return null; } })() || 'ar';
  if (lang !== 'en') lang = 'ar';

  var D = {
    /* ---------- auth ---------- */
    'بصيرة | الدخول': 'Basira | Sign in',
    'نرى ما لا': 'We see what',
    'تراه': 'you don’t',
    'نرى ما لا تراه': 'We see what you don’t',
    'تسجيل الدخول': 'Sign in',
    'حساب جديد': 'New account',
    'البريد الإلكتروني': 'Email',
    'كلمة المرور': 'Password',
    'تذكّر بريدي على هذا الجهاز': 'Remember my email on this device',
    'دخول': 'Sign in',
    'اسم المتجر / النشاط': 'Store / business name',
    'اسمك': 'Your name',
    'إنشاء الحساب': 'Create account',
    'خطوة أخيرة! ✨': 'One last step! ✨',
    'حسابك جاهز — بس ناقص نكوّن متجرك.': 'Your account is ready — we just need to set up your store.',
    'كوّن متجري': 'Set up my store',
    'بصيرة · منصة الذكاء لتجارتك': 'Basira · AI for your store',
    'بإنشائك حساباً أنت توافق على شروط الاستخدام': 'By creating an account you agree to the terms of use',
    'مثال: متجر النور': 'e.g. Noor Store',
    'الاسم الكامل': 'Full name',
    '٨ أحرف على الأقل': 'At least 8 characters',
    'البريد أو كلمة المرور غير صحيحة.': 'Wrong email or password.',
    'هذا البريد مسجّل مسبقاً — جرّب تسجيل الدخول.': 'This email is already registered — try signing in.',
    'كلمة المرور قصيرة — ٨ أحرف على الأقل.': 'Password too short — at least 8 characters.',
    'اكتب بريداً إلكترونياً صحيحاً.': 'Enter a valid email.',
    'هذا الحساب مرتبط بمتجر مسبقاً — سجّل دخول.': 'This account already has a store — sign in.',
    'محاولات كثيرة — انتظر دقيقة وجرّب من جديد.': 'Too many attempts — wait a minute and try again.',
    'تعذّر الاتصال — تأكد من الإنترنت وحاول من جديد.': 'Could not connect — check your internet and try again.',
    'جارٍ الدخول...': 'Signing in...',
    'جارٍ الإنشاء...': 'Creating...',
    'تم إنشاء الحساب! افتح بريدك وأكّد التسجيل من الرابط المرسل، ثم ارجع وسجّل دخول.': 'Account created! Open your email, confirm with the link we sent, then come back and sign in.',
    'تم إنشاء متجرك بنجاح! جارٍ تحويلك...': 'Your store is ready! Redirecting...',
    'تم تكوين متجرك بنجاح! جارٍ تحويلك...': 'Your store is set up! Redirecting...',
    'جارٍ التكوين...': 'Setting up...',

    /* ---------- connect ---------- */
    'بصيرة — ربط القنوات': 'Basira — Connect channels',
    'بصيرة': 'Basira',
    'ربط القنوات': 'Connect channels',
    'اربط حساباتك بضغطة وحدة — بصيرة رح تستقبل رسائل عملائك وترد عليهم تلقائياً بالعامية من مخزونك الحقيقي.': 'Connect your accounts in one click — Basira receives your customers’ messages and replies automatically, from your real stock.',
    'جارٍ التحميل...': 'Loading...',
    'ربط فيسبوك وإنستغرام معاً:': 'Connect Facebook and Instagram together:',
    'اضغط زر «ربط مع فيسبوك» تحت، سجّل دخولك، واختر صفحاتك. بصيرة رح تربط صفحة فيسبوك (ماسنجر) وحساب إنستغرام المربوط فيها — كلهم بخطوة وحدة.': 'Click “Connect with Facebook” below, sign in, and choose your Pages. Basira connects your Facebook Page (Messenger) and the Instagram account linked to it — all in one step.',
    'فيسبوك + إنستغرام': 'Facebook + Instagram',
    'إذن لازم تعطيه بنفسك:': 'Permission you must give yourself:',
    'فيسبوك رح يسألك إذا بتسمح لبصيرة تدير أصول نشاطك التجاري، يعني الصفحات وحسابات إنستغرام اللي بتختارها. وافق عليه صراحةً، لأنه بصيرة بتحتاجه عشان تلاقي صفحتك وحسابك وتربطهم. وبتقدر تلغيه بأي وقت من إعدادات فيسبوك.': 'Facebook will ask you to let Basira manage your business assets: the Pages and Instagram accounts you choose. You must approve this explicitly, because Basira needs it to find your Page and account and connect them. You can withdraw it at any time in your Facebook settings.',
    'غير مربوط': 'Not connected',
    'ربط مع فيسبوك': 'Connect with Facebook',
    'القنوات المربوطة': 'Connected channels',
    'محمية بمعايير Meta ·': 'Protected by Meta standards ·',
    'سياسة الخصوصية': 'Privacy policy',
    'لغيت الربط أو رفضت الصلاحيات.': 'You cancelled the connection or declined the permissions.',
    'جارٍ إتمام الربط...': 'Finishing the connection...',
    'خطأ غير معروف': 'Unknown error',
    '✓ نشط': '✓ Active',

    /* ---------- dashboard: shell ---------- */
    'بصيرة | لوحة التحكم': 'Basira | Dashboard',
    'جارٍ تحميل بصيرة...': 'Loading Basira...',
    'البيع': 'Sales',
    '📊 نظرة عامة': '📊 Overview',
    '📦 المنتجات والمخزون': '📦 Products & stock',
    '🛍️ الطلبات': '🛍️ Orders',
    '💬 المحادثات': '💬 Conversations',
    'الإدارة': 'Manage',
    '📚 معلومات المتجر': '📚 Store info',
    '🤖 فريق الذكاء': '🤖 AI team',
    '⚙️ الإعدادات': '⚙️ Settings',
    '🌙 الوضع الداكن': '🌙 Dark mode',
    '☀️ الوضع الفاتح': '☀️ Light mode',
    'تسجيل الخروج': 'Sign out',
    'أهلاً! 👋': 'Welcome! 👋',
    'هاي لوحة تحكم بصيرة حقّك — مربوطة ببياناتك الحقيقية. الأرقام تحت بتنعكس مباشرة من قاعدة بياناتك، وكل قسم جديد نبنيه رح يظهر هون.': 'This is your Basira dashboard — connected to your real data. The numbers below come straight from your database, and every new section we build will show up here.',
    'منتجات': 'Products',
    'طلبات': 'Orders',
    'عملاء': 'Customers',
    'محادثات': 'Conversations',
    'المالك': 'Owner',
    'عضو': 'Member',

    /* ---------- products ---------- */
    'المنتجات والمخزون': 'Products & stock',
    'المتاح للبيع = الكمية − المحجوز للطلبات': 'Available = quantity − reserved for orders',
    '+ منتج جديد': '+ New product',
    'منتج جديد': 'New product',
    'اسم المنتج': 'Product name',
    'صور المنتج': 'Product photos',
    '(حتى ١٠ صور)': '(up to 10 photos)',
    'اضغط لإضافة صور من جهازك': 'Click to add photos from your device',
    'الفئة': 'Category',
    'السعر (د.أ)': 'Price (JOD)',
    'المتغيّرات — لون · مقاس · الكمية · سعر خاص (فاضي = سعر المنتج)': 'Variants — color · size · quantity · own price (empty = product price)',
    '+ إضافة متغيّر': '+ Add variant',
    'إلغاء': 'Cancel',
    'حفظ': 'Save',
    '🔍 ابحث عن منتج...': '🔍 Search products...',
    'مثال: قميص كلاسيك': 'e.g. Classic shirt',
    'ملابس، أحذية...': 'Clothes, shoes...',
    'لا يوجد منتج مطابق': 'No matching product',
    '📦 لسا ما في منتجات': '📦 No products yet',
    'اضغط "+ منتج جديد" وضيف أول منتج لمتجرك': 'Click "+ New product" to add your first product',
    'نفد': 'Sold out',
    'تعديل': 'Edit',
    'إزالة': 'Remove',
    'اللون': 'Color',
    'مقاس': 'Size',
    'سعر': 'Price',
    'الكمية': 'Quantity',
    'سعر خاص (اختياري)': 'Own price (optional)',
    'مرّر على لون لمعرفة اسمه': 'Hover a color to see its name',
    'الحد الأقصى ١٠ صور': 'Up to 10 photos',
    'الصورة الرئيسية': 'Main photo',
    'اجعلها رئيسية': 'Make main photo',
    'حذف': 'Delete',
    'تعديل المنتج': 'Edit product',
    'اكتب اسم المنتج': 'Enter the product name',
    'جارٍ الحفظ...': 'Saving...',

    /* ---------- orders ---------- */
    'الطلبات': 'Orders',
    'طلب جديد بيحجز المخزون · التسليم بيخصمه · الإلغاء بيرجّعه': 'A new order reserves stock · delivery deducts it · cancelling returns it',
    'الكل': 'All',
    'جديد': 'New',
    'مؤكّد': 'Confirmed',
    'قيد التوصيل': 'Out for delivery',
    'تم التسليم': 'Delivered',
    'مرفوض': 'Refused',
    'ملغى': 'Cancelled',
    '+ طلب جديد': '+ New order',
    'طلب جديد': 'New order',
    'اسم العميل': 'Customer name',
    'هاتف العميل (اختياري)': 'Customer phone (optional)',
    'منطقة التوصيل (اختياري)': 'Delivery area (optional)',
    'طريقة التوصيل': 'Delivery method',
    'كابتن بصيرة': 'Basira captain',
    'دلفيري المتجر': 'Store delivery',
    'المنتجات المطلوبة': 'Ordered products',
    '+ إضافة منتج': '+ Add product',
    'الإجمالي': 'Total',
    'إنشاء الطلب': 'Create order',
    'تفاصيل الطلب': 'Order details',
    'إغلاق': 'Close',
    '🖨️ طباعة كليبة': '🖨️ Print slip',
    'مثال: أحمد حسن': 'e.g. Ahmad Hasan',
    'مثال: الصويفية': 'e.g. Sweifieh',
    'لا يوجد طلب بهذه الحالة': 'No orders with this status',
    '🛍️ لسا ما في طلبات': '🛍️ No orders yet',
    'اضغط "+ طلب جديد" وجرّب أول طلب — ولاحظ كيف المخزون بينحجز': 'Click "+ New order" to try your first order — and watch the stock get reserved',
    'منتج': 'product',
    'عميل': 'Customer',
    'العميل': 'Customer',
    'الصورة ما وصلت للعميل': 'The picture did not reach the customer',
    'هالملف ما بينفتح كصورة. جرّب JPG أو PNG': 'This file does not open as a picture. Try JPG or PNG',
    'صورة المنتج': 'Product photo',
    'إنستغرام': 'Instagram',
    'ماسنجر': 'Messenger',
    'فيسبوك': 'Facebook',
    'واتساب': 'WhatsApp',
    'تيليجرام': 'Telegram',
    'الهاتف': 'Phone',
    'القناة': 'Channel',
    'المنطقة': 'Area',
    'التاريخ': 'Date',
    'التوصيل': 'Delivery',
    'المنتج': 'Product',
    'السعر': 'Price',
    '✓ تأكيد': '✓ Confirm',
    '🚚 للتوصيل': '🚚 Send out',
    '📦 تم التسليم': '📦 Delivered',
    '🚫 رفض الاستلام': '🚫 Refused',
    'واتساب ↗': 'WhatsApp ↗',
    'إلغاء الطلب؟ الكميات المحجوزة رح ترجع للمخزون.': 'Cancel the order? The reserved quantities go back to stock.',
    'الزبون رفض الاستلام؟ الطلب رح يتوثّق كمرفوض والكمية بترجع للمخزون.': 'Customer refused delivery? The order is recorded as refused and the quantity goes back to stock.',
    'د.أ': 'JOD',
    '(نفد)': '(sold out)',
    '— اختر منتج —': '— Choose a product —',
    'ضيف منتجات بمخزون أول — قسم المنتجات والمخزون.': 'Add products with stock first — Products & stock section.',
    'اكتب اسم العميل': 'Enter the customer name',
    'اختر منتج واحد على الأقل': 'Choose at least one product',
    'الكمية المطلوبة غير متوفرة بالمخزون — راجع المتاح.': 'The quantity is not in stock — check what is available.',

    /* ---------- conversations ---------- */
    'المحادثات': 'Conversations',
    'محادثات عملائك · بصيرة بترد تلقائياً، وبتقدر ترد بإيدك': 'Your customers’ conversations · Basira replies automatically, and you can reply by hand',
    '💬 اختر محادثة من القائمة لعرض الرسائل': '💬 Choose a conversation to see its messages',
    'مفتوحة': 'Open',
    'تحتاج رد': 'Needs reply',
    'مغلقة': 'Closed',
    'جارٍ تحميل الرسائل...': 'Loading messages...',
    'أنت': 'You',
    'إرسال': 'Send',
    'اكتب ردّك...': 'Type your reply...',
    'استلم المحادثة': 'Take over',
    'رجّعها لبصيرة': 'Hand back to Basira',
    'المحادثة عند موظف: بصيرة ما بترد فيها لحد ما ترجّعها، أو يمر يوم بدون رسائل.': 'A person has this conversation. Basira does not reply here until you hand it back, or a day passes without messages.',
    'الزبون سحب هالرسالة': 'The customer unsent this message',
    'صورة من العميل': 'Photo from the customer',
    'فيديو': 'Video',
    'رسالة صوتية': 'Voice message',
    'ملف': 'File',
    'منشور أو ستوري': 'Post or story',
    'مرفق ما بينعرض هون. افتح المحادثة من إنستغرام أو ماسنجر': 'An attachment that cannot be shown here. Open the chat in Instagram or Messenger',
    'حذف من بصيرة': 'Delete from Basira',
    'حذف هالرسالة من بصيرة؟ بتنمسح من هون نهائياً، وبتضل بمحادثة الزبون.': 'Delete this message from Basira? It is erased here for good, and stays in the customer’s own chat.',
    'ما انحذفت الرسالة': 'the message was not deleted',
    'اختر اللون': 'Choose a color',

    /* ---------- knowledge ---------- */
    'معلومات المتجر': 'Store info',
    'دفتر معرفة بصيرة — الموظف بيرد على العملاء من هالمعلومات. كل ما عبّيت أكثر، ردود أذكى.': 'Basira’s knowledge book — the assistant answers customers from this. The more you fill in, the smarter the replies.',
    'المعلومات الأساسية': 'Basic info',
    'وين موقعكم، ساعات العمل، التوصيل، الدفع... بصيرة بتستعملها لما يسأل العميل.': 'Location, hours, delivery, payment... Basira uses these when a customer asks.',
    'الموقع': 'Location',
    'العنوان بالكلام': 'Address',
    'رابط الخريطة': 'Map link',
    'رابط قوقل ماب (اختياري)': 'Google Maps link (optional)',
    'ساعات العمل': 'Opening hours',
    'أرقام التواصل': 'Contact numbers',
    'طرق الدفع': 'Payment methods',
    'سياسة التوصيل': 'Delivery policy',
    'المناطق، الأسعار، المدة': 'Areas, prices, timing',
    'سياسة الإرجاع / الاستبدال': 'Returns / exchange policy',
    'ملاحظات إضافية': 'Extra notes',
    '✓ انحفظ': '✓ Saved',
    'حفظ المعلومات': 'Save info',
    'أسئلة وأجوبة مخصّصة': 'Custom Q&A',
    'أي سؤال بيتكرر من عملائك — ضيفه مع جوابه، وبصيرة بترد فيه تلقائياً.': 'Any question your customers keep asking — add it with its answer, and Basira replies with it automatically.',
    '+ سؤال جديد': '+ New question',
    'سؤال جديد': 'New question',
    'السؤال (زي ما بيسأل العميل)': 'Question (as the customer asks it)',
    'الجواب (زي ما بدك بصيرة ترد)': 'Answer (as you want Basira to reply)',
    'مثال: عمّان، طبربور، شارع الاستقلال': 'e.g. Amman, Tabarbour, Al-Istiqlal St.',
    'مثال: السبت-الخميس ١٠ص-١٠م، الجمعة مسكّر': 'e.g. Sat–Thu 10am–10pm, closed Friday',
    'مثال: كاش عند الاستلام، كليك، فيزا': 'e.g. Cash on delivery, CliQ, Visa',
    'مثال: عمّان ٢ دينار خلال يوم، باقي المحافظات ٣-٤ دنانير خلال يومين': 'e.g. Amman 2 JOD in a day, other cities 3–4 JOD in two days',
    'مثال: استبدال خلال ٣ أيام مع الفاتورة، بشرط ما يكون مستعمل': 'e.g. Exchange within 3 days with the receipt, if unused',
    'أي معلومة تانية بتحب الموظف يعرفها': 'Anything else the assistant should know',
    'مثال: بتوصلوا لإربد؟': 'e.g. Do you deliver to Irbid?',
    'مثال: آه أكيد! التوصيل لإربد ٣ دنانير ويوصل خلال يومين': 'e.g. Sure! Delivery to Irbid is 3 JOD and takes two days',
    'تعديل السؤال': 'Edit question',
    'اكتب السؤال والجواب': 'Enter the question and the answer',
    'حذف هذا السؤال؟': 'Delete this question?',

    /* ---------- AI team ---------- */
    'فريق الذكاء': 'AI team',
    'موظفو بصيرة — كل واحد بدور. حالياً إعداداتهم تُحفظ وتجهّز؛ يشتغلون فعلياً بعد ربط المحرّك.': 'Basira’s assistants — each with a role. Their settings are saved and ready.',
    '+ موظف جديد': '+ New assistant',
    'موظف جديد': 'New assistant',
    'اسم الموظف': 'Assistant name',
    'الأيقونة': 'Icon',
    'الدور': 'Role',
    'الرد على العملاء': 'Customer replies',
    'المبيعات والإقناع': 'Sales',
    'تنسيق الطلبات': 'Order coordination',
    'التوصيل والكباتن': 'Delivery & captains',
    'المتابعة': 'Follow-up',
    'دور مخصّص': 'Custom role',
    'الشخصية / التعليمات': 'Personality / instructions',
    'نبرة الكلام': 'Tone',
    'عامية': 'Local dialect',
    'ودّي': 'Friendly',
    'رسمي': 'Formal',
    'متى يحوّل لإنسان': 'When to hand over to a person',
    'تلقائي (عند الحاجة)': 'Automatic (when needed)',
    'ذكي (الحالات المعقّدة)': 'Smart (complex cases)',
    'دائماً (يقترح فقط)': 'Always (suggests only)',
    'تحويل تلقائي': 'Auto handover',
    'تحويل ذكي': 'Smart handover',
    'يقترح فقط': 'Suggests only',
    'موظف المبيعات': 'Sales assistant',
    'يحوّل المحادثة لطلب: يقترح، يقنع، يقفل البيع': 'Turns the chat into an order: suggests, persuades, closes the sale',
    'ينظّم الطلبات ويأكّد التفاصيل ويرتّب الأولويات': 'Organises orders, confirms details, sets priorities',
    'موظف التوصيل': 'Delivery assistant',
    'ينسّق مع الكباتن ويبعت تفاصيل الطلب ويتابع التسليم': 'Coordinates with captains, sends order details, follows delivery',
    'موظف المتابعة': 'Follow-up assistant',
    'يتابع العملاء بعد البيع ضمن حدود القواعد': 'Follows up with customers after the sale, within the rules',
    'موظف الردود': 'Replies assistant',
    'موظف التنسيق': 'Coordination assistant',
    '● مفعّلة': '● Active',
    '○ موقوفة': '○ Paused',
    '● مفعّل': '● Active',
    '○ موقوف': '○ Paused',
    'ما في موظفين — اضغط "+ موظف جديد"': 'No assistants — click "+ New assistant"',
    'موظف': 'Assistant',
    'بدون وصف': 'No description',
    'تلقائي': 'Automatic',
    'جارٍ الإضافة...': 'Adding...',
    '+ أضف الفريق المقترح': '+ Add the suggested team',
    'تعديل الموظف': 'Edit assistant',
    'اكتب اسم الموظف': 'Enter the assistant name',
    'مثال: موظف الردود': 'e.g. Replies assistant',
    'مثال: ودود، يرد بالعامية الأردنية، مختصر': 'e.g. Friendly, replies in Jordanian dialect, short',

    /* ---------- settings ---------- */
    'الإعدادات': 'Settings',
    'اربط قنوات التواصل وأدر متجرك': 'Connect your channels and manage your store',
    'اربط حساباتك عشان بصيرة تستقبل رسائل عملائك وترد عليهم تلقائياً.': 'Connect your accounts so Basira receives your customers’ messages and replies automatically.',
    'اربط صفحتك وحساب إنستغرام معاً بضغطة وحدة — بصيرة رح تجيب كل شي تلقائياً.': 'Connect your Page and Instagram account together in one click — Basira fetches everything automatically.',
    'أو أضف قناة يدوياً:': 'Or add a channel by hand:',
    'ربط قناة': 'Connect a channel',
    'اسم الحساب / الصفحة': 'Account / Page name',
    'معرّف الصفحة / الرقم': 'Page ID / number',
    'مفتاح الربط / التوكن (اختياري الآن)': 'Access key / token (optional for now)',
    'حفظ القناة': 'Save channel',
    'Page ID أو رقم الواتساب': 'Page ID or WhatsApp number',
    'يُخزّن مشفّراً — يُدخل عند تفعيل المحرّك': 'Stored securely',
    'رقم الواتساب (مع رمز الدولة)': 'WhatsApp number (with country code)',
    'اسم الحساب': 'Account name',
    'اربط رقم واتساب بزنس لاستقبال رسائل عملائك.': 'Connect a WhatsApp Business number to receive customer messages.',
    'معرّف الصفحة (Page ID)': 'Page ID',
    'اسم الصفحة': 'Page name',
    'اربط صفحة فيسبوك للرد على التعليقات والرسائل.': 'Connect a Facebook Page to reply to comments and messages.',
    'معرّف الحساب': 'Account ID',
    'اسم المستخدم (@)': 'Username (@)',
    'اربط حساب إنستغرام بزنس.': 'Connect an Instagram business account.',
    'معرّف الصفحة': 'Page ID',
    'اربط ماسنجر المرتبط بصفحتك.': 'Connect the Messenger of your Page.',
    'اسم المتجر:': 'Store name:',
    'صاحب الحساب:': 'Account holder:',
    'ربط': 'Connect',
    'اكتب اسم الحساب/الصفحة': 'Enter the account/Page name',

    /* ---------- colors ---------- */
    'أسود': 'Black', 'فحمي': 'Charcoal', 'رمادي': 'Grey', 'رمادي فاتح': 'Light grey', 'سكني': 'Ash',
    'أبيض': 'White', 'عاجي': 'Ivory', 'بيج': 'Beige', 'كاميل': 'Camel', 'عسلي': 'Honey', 'بني': 'Brown',
    'بني غامق': 'Dark brown', 'أزرق ثلجي': 'Ice blue', 'سماوي': 'Sky blue', 'أزرق فاتح': 'Light blue',
    'أزرق': 'Blue', 'أزرق ملكي': 'Royal blue', 'كحلي': 'Navy', 'تركواز': 'Turquoise', 'أخضر بحري': 'Sea green',
    'أخضر فاتح': 'Light green', 'أخضر': 'Green', 'أخضر غامق': 'Dark green', 'زيتي': 'Olive',
    'ليموني فاتح': 'Light lime', 'أصفر': 'Yellow', 'ذهبي': 'Gold', 'خردلي': 'Mustard', 'برتقالي': 'Orange',
    'برتقالي محروق': 'Burnt orange', 'أحمر فاتح': 'Light red', 'مرجاني': 'Coral', 'أحمر': 'Red',
    'قرميدي': 'Brick', 'خمري': 'Wine', 'عنابي': 'Burgundy', 'وردي فاتح': 'Light pink', 'زهري': 'Rose',
    'وردي': 'Pink', 'فوشيا': 'Fuchsia', 'وردي غامق': 'Dark pink', 'توتي': 'Berry', 'ليلكي': 'Lilac',
    'ليلكي غامق': 'Dark lilac', 'بنفسجي فاتح': 'Light purple', 'بنفسجي': 'Purple', 'نيلي': 'Indigo',
    'باذنجاني': 'Aubergine'
  };

  /* Strings built in code around a number or a name. [regex, replacement] */
  var P = [
    [/^أهلاً (.+?)! 👋$/, 'Welcome, $1! 👋'],
    [/^أهلاً (.+?)! جارٍ تحويلك\.\.\.$/, 'Welcome, $1! Redirecting...'],
    [/^مربوط \((\d+) قناة\)$/, 'Connected ($1 channels)'],
    [/^انربطت، بس فيسبوك ما فعّل وصول الرسائل على: (.*)\. اكبس «ربط مع فيسبوك» كمان مرة\.$/, 'Connected, but Facebook did not turn on messages for: $1. Click “Connect with Facebook” again.'],
    [/^تمّ الربط بنجاح! ✅ ربطنا (\d+) قناة\. بصيرة جاهزة تستقبل رسائل عملائك\.$/, 'Connected! ✅ $1 channels linked. Basira is ready to receive your customers’ messages.'],
    [/^(.+?) · ID: (.*)$/, function (m, a, b) { return tr(a) + ' · ID: ' + b; }],
    [/^إجمالي: (\d+) قطعة$/, 'Total: $1 pcs'],
    [/^(\d+) متاح \((\d+) محجوز\)$/, '$1 available ($2 reserved)'],
    [/^(\d+) متاح$/, '$1 available'],
    [/^متاح: (-?\d+)$/, 'Available: $1'],
    [/^([\d.,]+) د\.أ$/, '$1 JOD'],
    [/^ربط (.+)$/, function (m, a) { return D[a] ? 'Connect ' + D[a] : m; }],
    [/^حذف قناة (.+)؟$/, function (m, a) { return 'Delete the ' + (D[a] || a) + ' channel?'; }],
    [/^إزالة "(.+)" نهائياً من متجرك؟$/, 'Remove "$1" from your store for good?'],
    [/^حذف "(.+)"؟$/, 'Delete "$1"?'],
    [/^صورة كبيرة \((.+)\) — الحد ٣ ميغا$/, 'Photo too large ($1) — 3 MB max'],
    [/^حدث خطأ: (.*)$/, 'Error: $1'],
    [/^تعذّر الربط: (.*)$/, 'Could not connect: $1'],
    [/^تعذّر الاتصال بالخادم: (.*)$/, 'Could not reach the server: $1'],
    [/^تعذّر تحميل القنوات: (.*)$/, 'Could not load channels: $1'],
    [/^تعذّر تحميل الأرقام: (.*)$/, 'Could not load the numbers: $1'],
    [/^تعذّر تحميل الرسائل: (.*)$/, 'Could not load messages: $1'],
    [/^التحديث التلقائي واقف: (.*)$/, 'Live updates stopped: $1'],
    [/^تعذّر تحميل المعلومات: (.*)$/, 'Could not load the info: $1'],
    [/^تعذّر التحميل: (.*)$/, 'Could not load: $1'],
    [/^تعذّر رفع الصورة: (.*)$/, function (m, a) { return 'Could not upload the photo: ' + tr(a); }],
    [/^تعذّر حذف الصورة: (.*)$/, 'Could not delete the photo: $1'],
    [/^تعذّر الحفظ: (.*)$/, 'Could not save: $1'],
    [/^تعذّرت الإزالة: (.*)$/, 'Could not remove: $1'],
    [/^تعذّر تغيير الحالة: (.*)$/, 'Could not change the status: $1'],
    [/^تعذّر إنشاء الطلب: (.*)$/, 'Could not create the order: $1'],
    [/^تعذّر إرسال الرد: (.*)$/, 'Could not send the reply: $1'],
    [/^تعذّر حفظ القناة: (.*)$/, 'Could not save the channel: $1'],
    [/^تعذّر التغيير: (.*)$/, 'Could not change: $1'],
    [/^تعذّر الحذف: (.*)$/, function (m, a) { return 'Could not delete: ' + tr(a); }],
    [/^تعذّرت الإضافة: (.*)$/, 'Could not add: $1'],
    [/^\((.+)\)$/, function (m, a) { return D[a] ? '(' + D[a] + ')' : m; }],
    [/^🕐 (.*)$/, '🕐 $1'],
    // an emoji, then a label the dictionary knows: «🚚 دلفيري المتجر», «🗣️ عامية»
    [/^(\S+) (.+)$/, function (m, a, b) {
      return (!/[؀-ۿ]/.test(a) && Object.prototype.hasOwnProperty.call(D, b)) ? a + ' ' + D[b] : m;
    }]
  ];

  function tr(s) {
    if (lang !== 'en' || s == null) return s;
    var str = String(s);
    var lead = str.match(/^\s*/)[0], trail = str.match(/\s*$/)[0];
    var core = str.trim();
    if (!core || !/[؀-ۿ]/.test(core)) return s;
    if (Object.prototype.hasOwnProperty.call(D, core)) return lead + D[core] + trail;
    for (var i = 0; i < P.length; i++) {
      if (P[i][0].test(core)) {
        var out = core.replace(P[i][0], P[i][1]);
        if (out !== core) return lead + out + trail;
      }
    }
    return s;
  }

  var ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  function translateEl(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var v = el.getAttribute && el.getAttribute(ATTRS[i]);
      if (v) { var t = tr(v); if (t !== v) el.setAttribute(ATTRS[i], t); }
    }
    if ((el.tagName === 'INPUT' && (el.type === 'button' || el.type === 'submit')) && el.value) {
      var tv = tr(el.value); if (tv !== el.value) el.value = tv;
    }
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) { fixText(root); return; }
    if (root.nodeType !== 1) return;
    if (root.tagName === 'SCRIPT' || root.tagName === 'STYLE') return;
    translateEl(root);
    var all = root.querySelectorAll ? root.querySelectorAll('*') : [];
    for (var i = 0; i < all.length; i++) translateEl(all[i]);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n; while ((n = w.nextNode())) fixText(n);
  }
  function fixText(n) {
    var p = n.parentNode;
    if (p && (p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE')) return;
    var v = n.nodeValue, t = tr(v);
    if (t !== v) n.nodeValue = t;
  }

  /* toggle button: EN / ع */
  function addToggle() {
    if (document.getElementById('basiraLangBtn')) return;
    var b = document.createElement('button');
    b.id = 'basiraLangBtn';
    b.type = 'button';
    b.textContent = lang === 'en' ? 'عربي' : 'English';
    b.setAttribute('aria-label', lang === 'en' ? 'Arabic' : 'English');
    b.style.cssText = 'position:fixed;bottom:16px;' + (lang === 'en' ? 'right' : 'left') + ':16px;z-index:99999;' +
      'padding:7px 14px;border-radius:999px;border:1px solid rgba(99,102,241,.6);background:rgba(14,15,20,.85);' +
      'color:#A5B4FC;font:600 13px system-ui,sans-serif;cursor:pointer;backdrop-filter:blur(6px)';
    b.onclick = function () {
      var next = lang === 'en' ? 'ar' : 'en';
      try { localStorage.setItem(KEY, next); } catch (e) {}
      var u = new URL(location.href); u.searchParams.set('lang', next);
      location.href = u.toString();
    };
    document.body.appendChild(b);
  }

  window.BasiraI18n = { lang: lang, t: tr };

  if (lang !== 'en') {
    document.addEventListener('DOMContentLoaded', addToggle);
    return;
  }

  /* ----- English mode ----- */
  var html = document.documentElement;
  html.setAttribute('lang', 'en');
  html.setAttribute('dir', 'ltr');
  var st = document.createElement('style');
  st.textContent = 'body{direction:ltr !important}';
  (document.head || html).appendChild(st);

  // dates the dashboard prints with toLocaleString('ar', ...)
  ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString'].forEach(function (fn) {
    var orig = Date.prototype[fn];
    Date.prototype[fn] = function (loc, opts) {
      return orig.call(this, loc === 'ar' ? 'en-GB' : loc, opts);
    };
  });
  var origConfirm = window.confirm.bind(window), origAlert = window.alert.bind(window);
  window.confirm = function (m) { return origConfirm(tr(m)); };
  window.alert = function (m) { return origAlert(tr(m)); };

  function start() {
    walk(document.documentElement);
    addToggle();
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var m = muts[i];
        if (m.type === 'characterData') fixText(m.target);
        else if (m.type === 'attributes') translateEl(m.target);
        else for (var j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(document.documentElement, {
      childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
