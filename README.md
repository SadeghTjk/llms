# llms.txt فارسی

راهنمای فارسی استاندارد [`llms.txt`](https://llmstxt.org/) روی دامنه [llmstxt.ir](https://llmstxt.ir).

ساخته‌شده با [Nuxt](https://nuxt.com)، [Nuxt UI](https://ui.nuxt.com) و [Nuxt Content](https://content.nuxt.com).

## توسعه

```bash
pnpm install
pnpm dev
```

## ساخت

```bash
pnpm build
pnpm preview
```

برای Cloudflare Pages:

```bash
pnpm exec nuxi build --preset=cloudflare_pages
npx wrangler pages deploy dist --project-name=llmstxt-ir
```

## دیپلوی روی llmstxt.ir

پیشنهاد: **Cloudflare Pages** (zero-config برای Nuxt).

1. ریپو را به Cloudflare Pages وصل کنید یا از workflow فایل `.github/workflows/deploy.yml` استفاده کنید.
2. Build command: `pnpm exec nuxi build --preset=cloudflare_pages`
3. Output directory: `dist`
4. در GitHub Secrets این‌ها را بگذارید:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
5. در Cloudflare → Pages → Custom domains دامنه `llmstxt.ir` را اضافه کنید و DNS را طبق راهنما تنظیم کنید (معمولاً CNAME به `*.pages.dev`).

متغیر پیشنهادی:

```bash
NUXT_SITE_URL=https://llmstxt.ir
```

## محتوا

مستندات در پوشه `content/`:

- `1.getting-started` — معرفی، شروع سریع، FAQ
- `2.specification` — قالب، مثال‌ها، استانداردها
- `3.guide` — ساخت فایل و بهترین روش‌ها
- `4.ecosystem` — یکپارچه‌سازی‌ها و فهرست‌ها
- `5.changes` — تاریخچه نسخه‌ها

سایت RTL است و از locale فارسی Nuxt UI (`fa_ir`) استفاده می‌کند.

### نکته MDC برای کارت‌ها

برای `::card` داخل `::card-group` از YAML بدون خط خالی بین `---` استفاده کنید:

```md
::card-group

## ::card

icon: i-lucide-upload
title: انتشار

---

توضیح کوتاه.
::

::
```
