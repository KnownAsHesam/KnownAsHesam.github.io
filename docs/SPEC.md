# KnownAsHesam Portfolio — SPEC (Spec-Driven Development)

> Spec-Driven Development: این سند **منبع حقیقت** پروژه است.
> کد خروجیِ این مشخصاته. هر تغییر آینده اول اینجا ثبت می‌شود، بعد کد.

## 1. Product summary

یک صفحه‌ی شخصی (one-page portfolio) برای **KnownAsHesam** — AI Builder & Vibe Coder & Creator.
سبک «دفترچه‌ی اسکرپ‌بوک»: کاغذ خط‌دار روی میزِ کاغذ شطرنجی، تایپ پیکسلی،
یادداشت‌های دست‌خط، استیکر، واشی‌تِیپ و پولاروید.

- **آدرس انتشار:** `https://knownashesam.github.io/` (GitHub Pages — user site, root)
- **ماهیت:** کاملاً استاتیک (static export) — بدون سرور، بدون دیتابیس، بدون API
- **سخنگو:** «no servers · no databases · just vibes»

## 2. Architecture (fixed)

| Layer | Decision |
|---|---|
| Framework | Next.js 16 (App Router) + TypeScript strict |
| Styling | Tailwind CSS 4 (CSS-first config، در `globals.css`) |
| Animation | framer-motion + GSAP ScrollTrigger + Lenis smooth-scroll |
| Fonts | **Self-hosted** در `public/fonts/` (Silkscreen, Caveat, Space Grotesk, Geist Mono) — صفر درخواست خارجی |
| Data | Runtime از `public/data/project-*.js` (بدون کامپایل مجدد قابل ویرایش) |
| Output | `output: "export"` → `./out` (HTML/CSS/JS خام) |
| Images | `next/image` با `unoptimized: true` (میزبان استاتیک) |

## 3. Folder contract

```
public/
  fonts/    → تمام woff2 ها (لوکال)
  images/   → عکس‌ها: profile.jpg, banner.png, art/ (پولارویدها), covers/ (کاور پروژه‌ها)
  icons/    → آیکن‌های فایل (SVG)
  data/     → project-link.js + project-content.js (دیتای قابل‌ویرایش کاربر)
src/
  app/      → layout.tsx, page.tsx, globals.css, icon.jpg
  components/site/ → Hero, Nav, Marquee, About, Projects, FAQ, Contact, Footer, ...
  components/brand-icons.tsx → آیکن‌های SVG برندها (X, Instagram, …, Threads, VibeCoders)
  lib/      → projects.ts, socials.ts, asset.ts
```

## 4. Feature spec

### 4.1 Navigation
- **دسکتاپ (hover + fine pointer):** نوارِ کاغذیِ شناور بالا — فاصله از لبه‌ی بالا (چسبیده نیست)
- **موبایل / تبلت / iPad (touch):** داکِ شناور پایین — با `safe-area-inset` هرگز به لبه نمی‌چسبد
- سوییچ با CSS خالص (`.only-desktop` / `.only-touch`) — بدون فلش هیدریشن
- اسکرول-اسپای + قرص زردِ فعال با انیمیشن `layoutId`
- لینک‌ها: HOME (#top) · ABOUT (#about) · WORK (#projects) · CONTACT (#contact) + شورت‌کات GitHub

### 4.2 Sections (به ترتیب)
1. **Hero** — «my name is» دست‌خط + اسم پیکسلی داخل باکسِ ماژیکی (SketchBox) + استیکرها + CTA (SEE THE WORK / SAY HI)
2. **Marquee** — نوار متحرک با سرعتِ واکنش‌گرا به اسکرول (GSAP)
3. **About** — بیوی دست‌خط، متا-تگ‌ها، تیکت-استاب‌های اسکیل، دو پولاروید، **کارت پروفایل** (بنر + آواتار + Follow + ۷ سوشال + آمار) و **رباتِ گوگلی** سمتِ چپ کارت پروفایل: نزدیک ولی جدا (~۱۸px فاصله‌ی پایدار با احتساب چرخش)، کمی بالاتر از لبه‌ی بالای کارت + یادداشت دست‌خط زیرش
4. **Projects** — کارت‌های کاغذی از `project-link.js`؛ کاور از `project-content.js`؛ پیش‌نمایش زنده‌ی iframe با هاور/کلیک؛ آپشن «add project = add link»
5. **FAQ** — آکاردئون کاغذی
6. **Contact** — ۷ کارت سوشال (X, Instagram, GitHub, Telegram, Discord, Threads, VibeCoders)
7. **Footer** — چسبیده به پایین صفحه در صفحات کوتاه (mt-auto)، به‌طور طبیعی پایین‌رَونده در صفحات بلند

### 4.3 Data-driven
- افزودن پروژه = افزودن لینک در `public/data/project-link.js` (+ محتوای اختیاری در `project-content.js`) — بدون تغییر کد
- ۷ پلتفرم سوشال در `src/lib/socials.ts` (هم کارت پروفایل هم بخش contact از یک منبع)

## 5. Non-functional requirements (NFR)

| # | نیازمندی | معیار پذیرش (Acceptance) |
|---|---|---|
| NFR-1 | تایپوگرافی لوکال | `document.fonts.check` برای ۴ خانواده = true؛ صفر درخواست به fonts.googleapis/gstatic |
| NFR-2 | پورتابیل بودن | خروجی `out/` روی هر هاست استاتیک و هر دامنه بدون تغییر کار می‌کند (مسیرهای نسبی) |
| NFR-3 | ری‌اسپانسیو | بدون overflow افقی در 320–1920px؛ بریک‌پوینت‌های موبایل/تبلت/دسکتاپ |
| NFR-4 | دسترس‌پذیری | alt برای عکس‌ها، aria-label برای لینک‌های آیکنی، focus-visible، prefers-reduced-motion |
| NFR-5 | کارایی | کل انتقال اولیه سبک؛ انیمیشن‌ها روی GPU (transform) |
| NFR-6 | امنیتی | بدون secret در کد؛ لینک‌های خارجی `rel="noreferrer"`؛ بدون dangerouslySetInnerHTML |
| NFR-7 | سئو | title/description/OG/Twitter card + robots.txt + favicon |
| NFR-8 | بدون وابستگی ران‌تایم خارجی | هیچ CDN، هیچ Google Fonts، هیچ analytics خارجی |

## 6. Out of scope
- سرور، API، دیتابیس، فرمِ ایمیل، CMS، i18n، دارک‌مود، PWA

## 7. Deploy
1. `bun run build` → پوشه‌ی `out/`
2. محتوای `out/` را در ریپوی `KnownAsHesam.github.io` (برنچ main) پوش کنید
   — یا سورس را پوش کنید و GitHub Actions (`.github/workflows/deploy.yml`) خودش بیلد و منتشر کند
3. حتماً `.nojekyll` در root بماند تا GitHub Pages پوشه‌ی `_next/` را نادیده نگیرد
