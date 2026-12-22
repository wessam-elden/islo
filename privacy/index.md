---
title: Islo privacy policy
---

# Islo privacy policy

*Last updated: 22 December 2026*

Islo is a live island at the top of your Windows screen. It runs on your PC, has no account, and
has no servers of its own. It collects nothing about you and sends nothing to
its developer: no analytics, no tracking, no ads.

## What stays on your PC

Everything Islo shows comes from your own PC and stays there:

- **Notifications** from your apps are read from Windows' notification list
  to show them on the island. Their text is never saved to disk or sent
  anywhere. In the Microsoft Store version, Windows asks you first, and Islo
  reads them only while you allow it; you can turn it off in Windows'
  Settings (Privacy, Notifications). While you're away from the PC or in a
  focus session, what came is kept in memory for the card that greets you
  when you're back, at most 12 hours, and it's gone when Islo closes. The
  names under "While you were busy" (who wrote while their card couldn't
  show, and which groups) are in memory only too, until you've seen them,
  opened the app or closed Islo. A verification code is copied only when you
  press Copy, and marked so Windows' clipboard history and cloud clipboard
  skip it.
- **Pinned people**: the people and groups you pin are saved in
  `%LOCALAPPDATA%\Islo\pinned.dat` on your PC, encrypted with Windows'
  encryption for your account.
- **What you copy** (the clipboard) is shown on the island and kept in memory
  for the Clipboard page. It's never saved to disk (except a copied
  screenshot you drag, see below) or sent anywhere, and it's gone when Islo
  closes. What password managers copy (they mark it so) is skipped: it never
  shows and isn't kept.
- **Notes, the shelf, your settings and your focus sessions** (when each one
  was and how long) are saved in `%LOCALAPPDATA%\Islo` on your PC, with your
  approximate place for the weather (so it isn't looked up again each time).
  In the Microsoft Store version that folder is Islo's own, inside Windows'
  folder for the app (`%LOCALAPPDATA%\Packages\WEMOStudio.Islo_...\LocalCache\Local\Islo`;
  Settings → General → "Open data folder" opens it), and uninstalling Islo deletes
  it with everything in it. In the version downloaded from the website it stays
  after uninstalling: delete `%LOCALAPPDATA%\Islo` to remove it.
- **Your location**: when you haven't typed a city, Islo asks Windows' location
  service where your PC is, for prayer times and the weather. The Microsoft
  Store version asks you first; the version downloaded from the website follows
  Windows' "Let desktop apps access your location". Islo rounds it to about a
  kilometre and names it from a list of cities inside Islo, on your PC. It goes
  nowhere else, except as those coordinates to MET Norway for the weather
  (below). If location is off, type your city in Settings → Weather.
- **Music**: what's playing comes from Windows' media controls. Lyrics found
  for a song are saved in `%LOCALAPPDATA%\Islo\lyrics` (with the song's title
  and artist), so a song heard before shows them at once; at most 10 MB, the
  songs not heard for longest go first. When a browser or Spotify names the
  wrong song or video, Islo looks for the right one in the titles of the open
  windows. They're compared there and then, never saved or sent.
- **Camera, microphone, battery, devices and downloads**: Islo only notices
  that they changed (for example, "the microphone is in use", or a download's
  file name and progress). For a download in Edge, Chrome, Brave or Opera, it
  reads from the browser's own files (its history, and its list of running
  downloads) only the downloads still in progress (each one's file and size), to show how much is left; never the
  pages you visit. When the browser hasn't named a download yet, Islo takes
  the name from the web address kept with the file. The address is never
  saved or sent. Islo never records sound or video.
- **Your PC's state and your dev servers**: for the System page Islo reads
  how busy the processor, memory, disk and network are, and the names of the
  apps using them most. For the Dev servers page it sees which programs on
  this PC are waiting for connections (a development server) and the project
  folder each was started from. Shown on the island only, never saved or sent.
- **Screenshots**: when you take one, Islo opens that new picture to show it
  small on the island, ready to drag. A screenshot that is only on the
  clipboard (no file) gets a file in `%LOCALAPPDATA%\Islo\Screenshots` when
  you drag it or put it on the shelf; the newest 20 are kept. Islo doesn't
  open your other files and never uploads any file; a file goes to your phone
  only when you send it there (see "Your phone").
- **The keyboard**: Islo is never told which keys you press. For its Caps
  Lock and keyboard-language cards it asks Windows a few times a second
  whether Caps Lock or Num Lock is on and which language the window in front
  types in. It can't see or record what you type. It also asks how long ago the
  keyboard or mouse was last used, and whether the PC is locked or asleep, to
  know whether you're at it.
- **The window in front**: Islo looks at which app is in front, to step aside
  for apps that fill the screen, and to clear "While you were busy" once you
  open the app those messages came from. During a focus session only, to warn you about
  distracting apps and sites you chose, it also looks at that window's title (a
  browser's shows the page's title). It's compared with your list there and
  then, never saved or sent.
- **A log** (`islo.log`) in the same folder helps fix problems. It never
  contains notification text, codes, who wrote to you, what you copied, or your
  notes. It does contain
  names: the apps and sites that sent notifications, the apps that filled the
  screen, your city, files sent to or from your phone, your home network, USB
  drives, headphones and dev projects. It stays on your PC unless you send it
  yourself.
- **If Islo crashes**, it saves `islo-crash.dmp` in the same folder, to find
  out why. It can hold bits of what Islo had in memory at that moment. It
  stays on your PC and is never sent anywhere; it reaches the developer only
  if you send it yourself.

## Your phone (on your home Wi-Fi only)

If you use the shelf's "Send to phone", "Share once", or link a phone on the
Phone page, Islo runs a small web server on your PC so your phone's browser can
open a page Islo serves. Nothing goes over the internet, and nothing is
installed on the phone.

- **Where**: only on networks Windows calls private (or a work domain), never
  public ones (cafés, airports), and only on that network's own address.
- **When**: only while a code is on screen, a one-time link is open (it closes
  10 minutes after the last activity), or a phone is linked. You can turn it
  off in Settings → Pages → Phone. Unlinking a phone stops its key at once;
  Islo still answers that phone with "unlinked" for 7 days, then stops
  listening if no other phone is linked.
- **What's stored on your PC** (in `%LOCALAPPDATA%\Islo`): the linked phone's
  name, its key (protected with Windows' encryption for your user account),
  when it was last seen, the list of what's waiting for it (file names and
  where they are; text and links in plain text; kept 7 days), and the last 20
  things sent and received (names and sizes). Files from the phone are saved
  in `Downloads\Islo` and put on the shelf.
- **Text from the phone** shows on the island. It reaches your clipboard only
  if you click Copy.
- **How it travels**: plain http, as devices on a home network do (there's no
  certificate for a home address). Files, text and short-lived session codes
  travel unencrypted on your Wi-Fi, so someone who can watch your Wi-Fi's
  traffic could see them. The phone's key itself is never sent: the phone
  proves it has it instead, and the key changes every time the phone opens
  Islo. A device that pretends to be your PC on your Wi-Fi could take the
  current key; the next time your phone opens Islo, Islo notices and tells you
  on the island. Use it on a Wi-Fi you trust.
- **Windows' firewall**: the version downloaded from the website asks you the
  first time. The Microsoft Store version doesn't have the phone yet; when it
  comes, it will come with a rule that lets Islo receive on private networks only.

## What goes over the internet

Islo talks to these services, and only for the features below. Each is
sent only what it needs:

| Service | What for | What it receives |
|---|---|---|
| [MET Norway](https://api.met.no) (the Norwegian Meteorological Institute) | Weather | Approximate coordinates of your city (to about a kilometre), and your internet address (every website sees it). A city you type is found in a list inside Islo, on your PC: its name is not sent anywhere |
| [LRCLIB](https://lrclib.net) | Synced lyrics for the song playing | The song's title, artist and length, and your internet address (every website sees it). You can turn lyrics off in Settings → Music. |
| Microsoft (`msftconnecttest.com`) | Opened only if you click "Sign in" on a card that says the network needs a sign-in page (e.g. hotel Wi-Fi) | What any browser sends when opening a page |
| Google or Microsoft, only if you add your calendar | Your calendar's events, for the island | Only the request for your calendar's own address |

**Your calendar** (only if you add it in Settings → Calendar): Islo reads it from the
calendar's secret iCal address, which you copy from Google Calendar or Outlook. The
address is saved only in `settings.ini` on your PC and never written to the log. Every
15 minutes Islo downloads it directly from Google or Microsoft over https, from that
address and nowhere else. Today's and tomorrow's events are kept in
`calendar-events.tsv` in the same folder for the island to show; nothing about your
calendar is sent anywhere.

Prayer times are worked out on your PC. Islo doesn't send your notifications,
your clipboard, your notes, or anything else over the internet. Files and text
go to your phone, over your own Wi-Fi, only when you send them.

## Feedback

"Send feedback" (Settings → General) opens your own mail app with an email to the
developer, with Islo's version and your Windows version already written. You see
all of it, and nothing goes unless you press Send.

"Send a problem report" (Settings → General, or the card Islo shows once after it
closed unexpectedly) puts Islo's log (above), the technical record of the last crash
or freeze if there is one (`islo-crash.dmp` or `islo-hang.dmp`: what Islo's memory held when it
stopped or stopped responding), and your
Islo and Windows versions in one file on your Desktop, then opens your mail app
with an email to the developer. Islo sends nothing itself: you attach the file and
send it, or don't. You can open the file first to see what's in it.

## The Microsoft Store

If you install Islo from the Microsoft Store, Microsoft delivers it and its
updates under Microsoft's own privacy statement. Microsoft shows the developer
totals only, such as how many installs and how often a version crashed, never
who you are.

## Children

Islo collects no personal information from anyone, including children.

## Changes

If this policy changes, the new version will be published here with a new date.

## Contact

Questions: islo.support@gmail.com

---

<div dir="rtl" markdown="1">

# سياسة الخصوصية لـ Islo

*آخر تحديث: 22 ديسمبر 2026*

Islo جزيرة تفاعلية أعلى شاشة Windows. يعمل على جهازك، بلا حساب، وليست له خوادم.
لا يجمع أي بيانات عنك ولا يرسل شيئًا إلى مطوّره: لا إحصاءات ولا تتبّع ولا إعلانات.

## ما يبقى على جهازك

- **الإشعارات** تُقرأ من قائمة إشعارات Windows لتظهر على الجزيرة. لا يُحفظ نصها على الجهاز ولا يُرسل إلى أي مكان. في نسخة Microsoft Store يستأذنك Windows أولًا، ولا يقرؤها Islo إلا ما دمت سامحًا بذلك، ويمكنك إيقافه من إعدادات Windows (الخصوصية، الإشعارات). وحين تكون بعيدًا عن الجهاز أو في جلسة تركيز، يبقى ما وصل في الذاكرة للبطاقة التي تستقبلك عند عودتك، 12 ساعة على الأكثر، ويزول عند إغلاق Islo. والأسماء تحت «أثناء انشغالك» (من راسلك حين لم تستطع بطاقته أن تظهر، وأي مجموعات) تبقى في الذاكرة فقط أيضًا، حتى تراها أو تفتح التطبيق أو تغلق Islo. ولا يُنسخ رمز التحقق إلا إذا نقرت «نسخ»، ويُعلَّم حتى يتجاهله سجل الحافظة في Windows والحافظة السحابية.
- **الأشخاص المثبّتون**: الأشخاص والمجموعات الذين تثبّتهم يُحفظون في `%LOCALAPPDATA%\Islo\pinned.dat` على جهازك، مشفّرين بتشفير Windows لحسابك.
- **ما تنسخه** يظهر على الجزيرة ويبقى في الذاكرة لصفحة الحافظة. لا يُحفظ على الجهاز (إلا لقطة شاشة منسوخة تسحبها، انظر أدناه) ولا يُرسل، ويزول عند إغلاق Islo. وما تنسخه تطبيقات كلمات المرور (وتضع عليه علامة) يتجاهله Islo: لا يظهر ولا يُحفظ.
- **الملاحظات والرف والإعدادات وجلسات التركيز** (وقت كل جلسة ومدتها) مخزّنة في `%LOCALAPPDATA%\Islo` على جهازك، ومعها موقعك التقريبي للطقس (حتى لا يُبحث عنه في كل مرة). في نسخة Microsoft Store يكون هذا المجلد خاصًا بـ Islo داخل مجلد Windows للتطبيق (`%LOCALAPPDATA%\Packages\WEMOStudio.Islo_...\LocalCache\Local\Islo`، ويفتحه «فتح مجلد البيانات» في الإعدادات ← عام)، وتُحذفه إزالة Islo بكل ما فيه. أما في النسخة التي تُنزَّل من الموقع فيبقى بعد الإزالة: احذف `%LOCALAPPDATA%\Islo` لإزالته.
- **موقعك**: إذا لم تكتب مدينتك، يسأل Islo خدمة الموقع في Windows عن مكان جهازك، لمواقيت الصلاة والطقس. نسخة Microsoft Store تستأذنك أولًا، والنسخة التي تُنزَّل من الموقع تتبع إعداد Windows «السماح لتطبيقات سطح المكتب بالوصول إلى موقعك». يقرّبه Islo إلى حدود كيلومتر ويسمّيه من قائمة مدن داخل Islo على جهازك. لا يذهب إلى أي مكان، إلا هذه الإحداثيات إلى MET Norway للطقس (انظر أدناه). وإذا كانت خدمة الموقع متوقفة، فاكتب مدينتك في الإعدادات ← الطقس.
- **الموسيقى**: ما يُشغَّل يُعرف من عناصر التحكم بالوسائط في Windows. كلمات الأغاني التي يُعثر عليها تُحفظ في `%LOCALAPPDATA%\Islo\lyrics` (مع اسم الأغنية والفنان)، لتظهر كلمات الأغنية التي سمعتها من قبل فورًا. الحد الأقصى 10 ميغابايت، وتُحذف أولًا الأغاني التي مضى أطول وقت على سماعها. وحين يذكر المتصفح أو Spotify أغنية أو فيديو غير الذي يُشغَّل، يبحث Islo عن الصحيح في عناوين النوافذ المفتوحة. تُقارن في اللحظة نفسها، ولا تُحفظ ولا تُرسل.
- **الكاميرا والميكروفون والبطارية والأجهزة والتنزيلات**: يلاحظ Islo تغيّرها فقط (مثل «الميكروفون يعمل»، أو اسم الملف الجاري تنزيله ومقدار ما اكتمل منه). وللتنزيل في Edge أو Chrome أو Brave أو Opera، يقرأ من ملفات المتصفح (السجل، وقائمة التنزيلات الجارية) التنزيلات الجارية فقط (ملف كل منها وحجمه) ليعرض ما بقي، ولا يقرأ أبدًا الصفحات التي تزورها. وإذا لم يسمِّ المتصفح التنزيل بعد، يأخذ Islo اسمه من عنوان الويب المحفوظ مع الملف، ولا يُحفظ هذا العنوان ولا يُرسل. لا يسجّل Islo صوتًا ولا صورة.
- **حالة جهازك وخوادم التطوير**: لصفحة النظام يقرأ Islo مقدار انشغال المعالج والذاكرة والقرص والشبكة، وأسماء التطبيقات الأكثر استخدامًا لها. ولصفحة خوادم التطوير يرى التطبيقات التي تنتظر اتصالًا على هذا الجهاز (خادم تطوير) والمجلد الذي شُغّل منه كل منها. تُعرض على الجزيرة فقط، ولا تُحفظ ولا تُرسل.
- **لقطات الشاشة**: عندما تلتقط لقطة، يفتح Islo هذه الصورة الجديدة وحدها ليعرضها مصغّرة على الجزيرة فتستطيع سحبها. وإن كانت اللقطة منسوخة فقط دون ملف، ينشئ لها Islo ملفًا في `%LOCALAPPDATA%\Islo\Screenshots` عند سحبها أو وضعها على الرف، ويحتفظ بآخر 20 فقط. لا يفتح ملفاتك الأخرى ولا يرفع أي ملف، ولا يذهب ملف إلى هاتفك إلا حين ترسله أنت (انظر «هاتفك»).
- **لوحة المفاتيح**: لا يُبلَّغ Islo أبدًا بالمفاتيح التي تضغطها. من أجل بطاقتي Caps Lock ولغة لوحة المفاتيح، يسأل Windows بضع مرات في الثانية: هل Caps Lock أو Num Lock مفعّل؟ وبأي لغة تكتب النافذة التي أمامك؟ لا يستطيع أن يرى ما تكتبه ولا أن يسجّله. ويسأل أيضًا منذ متى استُخدمت لوحة المفاتيح أو الماوس آخر مرة، وهل الجهاز مقفل أو نائم، ليعرف هل أنت أمامه.
- **النافذة التي أمامك**: ينظر Islo أي تطبيق أمامك، ليتنحّى للتطبيقات التي تملأ الشاشة، وليزيل «أثناء انشغالك» حين تفتح التطبيق الذي جاءت منه تلك الرسائل. وأثناء جلسة التركيز فقط، ليحذّرك من التطبيقات والمواقع المشتتة التي اخترتها، ينظر أيضًا إلى عنوان هذه النافذة (المتصفح يكتب فيه عنوان الصفحة). يُقارن بقائمتك في اللحظة نفسها، ولا يُحفظ ولا يُرسل.
- **سجل** (`islo.log`) في المجلد نفسه يساعد في حل المشكلات. لا يحتوي أبدًا على نص الإشعارات ولا الرموز ولا من راسلك ولا ما نسخته ولا ملاحظاتك. لكنه يحتوي على أسماء: التطبيقات والمواقع التي أرسلت إشعارات، والتطبيقات التي ملأت الشاشة، ومدينتك، والملفات المرسلة إلى هاتفك أو منه، وشبكتك المنزلية، وذواكر USB وسماعات الرأس ومشاريع التطوير. يبقى على جهازك ما لم ترسله أنت.
- **إذا تعطّل Islo**، يحفظ `islo-crash.dmp` في المجلد نفسه لنعرف السبب. قد يحتوي على أجزاء مما كان في ذاكرة Islo حينها. يبقى على جهازك ولا يُرسل إلى أي مكان، ولا يصل إلى المطوّر إلا إذا أرسلته أنت بنفسك.

## هاتفك (على شبكة Wi-Fi المنزلية فقط)

إذا استخدمت «إرسال إلى الهاتف» من الرف، أو «مشاركة لمرة واحدة»، أو ربطت هاتفًا من صفحة الهاتف، يشغّل Islo خادمًا صغيرًا على جهازك ليفتح متصفح الهاتف صفحة يعرضها Islo. لا شيء يذهب إلى الإنترنت، ولا شيء يُثبَّت على الهاتف.

- **أين**: على الشبكات التي يعتبرها Windows خاصة (أو شبكة عمل) فقط، ولا يعمل أبدًا على الشبكات العامة (المقاهي والمطارات)، وعلى عنوان تلك الشبكة فقط.
- **متى**: فقط ما دام رمز ظاهرًا على الشاشة، أو رابط لمرة واحدة مفتوحًا (يُغلق بعد 10 دقائق من آخر نشاط)، أو هاتف مربوطًا. يمكنك إيقافه من الإعدادات ← الصفحات ← الهاتف. عند إلغاء ربط هاتف، يتوقف مفتاحه عن العمل فورًا، ويظل Islo يردّ على ذلك الهاتف بـ«أُلغي الربط» لمدة 7 أيام، ثم يتوقف عن الانتظار إن لم يكن هاتف آخر مربوطًا.
- **ما يُحفظ على جهازك** (في `%LOCALAPPDATA%\Islo`): اسم الهاتف المربوط، ومفتاحه (مشفّر بتشفير Windows لحسابك)، وآخر مرة ظهر فيها، وقائمة ما ينتظره (أسماء الملفات وأماكنها، والنصوص والروابط كما هي دون تشفير، لمدة 7 أيام)، وآخر 20 عنصرًا أُرسلت واستُلمت (الأسماء والأحجام). الملفات القادمة من الهاتف تُحفظ في `Downloads\Islo` وتوضع على الرف.
- **النص القادم من الهاتف** يظهر على الجزيرة، ولا يدخل الحافظة إلا إذا نقرت «نسخ».
- **كيف يُنقل**: عبر http العادي، كأجهزة المنزل (لا توجد شهادة لعنوان داخل المنزل). الملفات والنصوص ورموز الجلسة القصيرة تنتقل على شبكة Wi-Fi دون تشفير، فمن يستطيع مراقبة شبكتك قد يراها. مفتاح الهاتف نفسه لا يُرسل أبدًا: يُثبت الهاتف أنه يملكه بدلًا من إرساله، ويتغير المفتاح في كل مرة يفتح فيها الهاتف Islo. جهاز ينتحل صفة جهازك على الشبكة قد يحصل على المفتاح الحالي، وحين يفتح هاتفك Islo بعد ذلك يلاحظ Islo الأمر ويخبرك على الجزيرة. استخدمه على شبكة Wi-Fi تثق بها.
- **جدار حماية Windows**: النسخة التي تُنزَّل من الموقع تسألك في أول مرة، ونسخة Microsoft Store لا تتضمن الهاتف بعد؛ وحين يُضاف ستأتي بقاعدة تسمح لـ Islo بالاستقبال على الشبكات الخاصة فقط.

## ما يذهب إلى الإنترنت

| الخدمة | السبب | ما تستلمه |
|---|---|---|
| هيئة الأرصاد الجوية النرويجية (MET Norway) | الطقس | إحداثيات تقريبية لمدينتك (في حدود كيلومتر)، وعنوان اتصالك بالإنترنت (يراه أي موقع). المدينة التي تكتبها يُعثر عليها في قائمة داخل Islo على جهازك: لا يُرسل اسمها إلى أي مكان |
| LRCLIB | كلمات الأغنية التي تُشغَّل | اسم الأغنية والفنان والمدة، وعنوان اتصالك بالإنترنت (يراه أي موقع). يمكنك إيقاف الكلمات من الإعدادات ← الموسيقى. |
| Microsoft (`msftconnecttest.com`) | تُفتح فقط إذا نقرت «تسجيل الدخول» على بطاقة تقول إن الشبكة تحتاج صفحة دخول (مثل Wi-Fi الفنادق) | ما يرسله أي متصفح عند فتح صفحة |
| Google أو Microsoft، فقط إذا أضفت تقويمك | مواعيد تقويمك لتظهر على الجزيرة | طلب عنوان تقويمك لا غير |

**تقويمك** (فقط إذا أضفته من الإعدادات ← التقويم): يقرؤه Islo من العنوان السري للتقويم بصيغة iCal الذي تنسخه من Google Calendar أو Outlook. يُحفظ العنوان في `settings.ini` على جهازك فقط، ولا يُكتب في السجل أبدًا. كل 15 دقيقة يجلب Islo التقويم من Google أو Microsoft مباشرة عبر https، من هذا العنوان ولا من أي مكان آخر. مواعيد اليوم والغد تُحفظ في `calendar-events.tsv` في المجلد نفسه لتعرضها الجزيرة، ولا يُرسل شيء من التقويم إلى أي مكان.

مواقيت الصلاة تُحسب على جهازك. لا يرسل Islo إشعاراتك ولا الحافظة ولا ملاحظاتك ولا أي شيء آخر إلى الإنترنت. الملفات والنصوص تذهب إلى هاتفك، على شبكتك، فقط حين ترسلها أنت.

## إرسال رأيك

«إرسال رأيك» (الإعدادات ← عام) يفتح تطبيق البريد لديك برسالة إلى المطوّر، مكتوب فيها رقم نسخة Islo ونسخة Windows. ترى الرسالة كاملة، ولا يُرسل شيء حتى تنقر على «إرسال».

«إرسال تقرير مشكلة» (الإعدادات ← عام، أو البطاقة التي يعرضها Islo مرة واحدة بعد أن يُغلق فجأة) يجمع سجل Islo (المذكور أعلاه)، وآخر سجل تقني لتوقفه أو تجمّده إن وُجد (`islo-crash.dmp` أو `islo-hang.dmp`: ما كان في ذاكرة Islo لحظة توقفه أو توقفه عن الاستجابة)، ونسختي Islo وWindows، في ملف واحد على سطح المكتب، ثم يفتح تطبيق البريد لديك برسالة إلى المطوّر. لا يرسل Islo شيئًا بنفسه: أنت من يرفق الملف ويرسله، أو لا يرسله. ويمكنك فتح الملف أولًا لترى ما فيه.

## Microsoft Store

إذا ثبّتّ Islo من Microsoft Store، فإن Microsoft هي التي تسلّمه وتحدّثه وفق بيان الخصوصية الخاص بها. وتعرض على المطوّر أعدادًا إجمالية فقط، مثل عدد مرات التثبيت وعدد أعطال كل نسخة، ولا تعرّفه بك أبدًا.

## الأطفال

لا يجمع Islo أي بيانات شخصية من أي شخص، ومن ذلك الأطفال.

## التغييرات

إذا تغيّرت هذه السياسة، ستُنشر النسخة الجديدة هنا بتاريخ جديد.

## التواصل

islo.support@gmail.com

</div>
