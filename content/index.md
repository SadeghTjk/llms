---
title: راهنمای فارسی llms.txt
description: استانداردی برای ارائه اطلاعات مناسب عامل‌های هوش مصنوعی از طریق فایل /llms.txt
seo:
  title: llms.txt فارسی | راهنمای استاندارد فایل llms.txt
  description: یاد بگیرید چگونه با فایل llms.txt محتوای وب‌سایت خود را برای عامل‌های هوش مصنوعی قابل‌فهم و بهینه کنید.
---

::u-page-hero{class="dark:bg-gradient-to-b from-neutral-900 to-neutral-950"}
---
orientation: horizontal
---

#top
:hero-background

#title
فایل [/llms.txt]{.text-primary} برای وب‌سایت‌ها

#description
پیشنهادی برای استانداردسازی استفاده از فایل `/llms.txt` تا عامل‌های هوش مصنوعی بتوانند به‌سادگی از محتوای سایت شما استفاده کنند.

#links
  :::u-button
  ---
  to: /getting-started
  size: xl
  trailing-icon: i-lucide-arrow-left
  ---
  شروع یادگیری
  :::

  :::u-button
  ---
  icon: i-lucide-file-code
  color: neutral
  variant: outline
  size: xl
  to: /specification/format
  ---
  مشاهده مشخصات
  :::

#default
  :::prose-pre
  ---
  code: |
    # عنوان سایت

    > توضیح کوتاه درباره پروژه

    Base URL: https://example.com/

    ## مستندات

    - [شروع سریع](quickstart.md): معرفی کوتاه ویژگی‌ها
    - [مرجع API](api.md): جزئیات endpointها
  filename: llms.txt
  ---

  ```md [llms.txt]
  # عنوان سایت

  > توضیح کوتاه درباره پروژه

  Base URL: https://example.com/

  ## مستندات

  - [شروع سریع](quickstart.md): معرفی کوتاه ویژگی‌ها
  - [مرجع API](api.md): جزئیات endpointها
  ```
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
چرا llms.txt؟

#description
صفحات وب برای انسان‌ها ساخته شده‌اند؛ عامل‌ها به نسخه تمیز، مختصر و قابل‌پردازش نیاز دارند.

#features
  :::u-page-feature
  ---
  icon: i-lucide-bot
  ---
  #title
  مناسب عامل‌ها

  #description
  اطلاعات کلیدی سایت را در یک نقطه در دسترس جمع کنید تا عامل‌ها سریع به محتوای درست برسند.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-file-text
  ---
  #title
  مارک‌داون خوانا

  #description
  هم انسان و هم مدل زبانی می‌توانند آن را بخوانند؛ در عین حال ساختارش برای پارسرهای کلاسیک هم دقیق است.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-coins
  ---
  #title
  صرفه‌جویی در توکن

  #description
  به‌جای کل سایت، فقط راهنما و لینک‌های ضروری را بدهید؛ جزئیات فقط وقتی لازم است واکشی می‌شود.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-link
  ---
  #title
  سازگار با وب استاندارد

  #description
  در کنار robots.txt و sitemap.xml کار می‌کند و با Link relationهای استاندارد قابل کشف است.
  :::
::

::u-page-section{class="dark:bg-neutral-950"}
#title
در این سایت چه می‌آموزید؟

#links
  :::u-button
  ---
  color: neutral
  size: lg
  to: /getting-started
  trailingIcon: i-lucide-arrow-left
  variant: subtle
  ---
  رفتن به مستندات
  :::

#features
  :::u-page-feature
  ---
  icon: i-lucide-sparkles
  to: /getting-started
  ---
  #title
  شروع کار

  #description
  آشنایی با ایده llms.txt و نقش آن در تجربه عامل‌های هوش مصنوعی.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-braces
  to: /specification/format
  ---
  #title
  مشخصات قالب

  #description
  ساختار دقیق فایل، ترتیب بخش‌ها، Base URL و فهرست لینک‌ها.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-wand-sparkles
  to: /guide/create
  ---
  #title
  راهنمای ساخت

  #description
  گام‌به‌گام ساخت فایل llms.txt و صفحات مارک‌داون مکمل.
  :::

  :::u-page-feature
  ---
  icon: i-lucide-messages-square
  to: /getting-started/faq
  ---
  #title
  پرسش‌های متداول

  #description
  پاسخ سریع به ابهام‌های رایج درباره محل فایل، Base URL و تفاوت با robots.txt.
  :::
::

::u-page-section{class="dark:bg-gradient-to-b from-neutral-950 to-neutral-900"}
  :::u-page-c-t-a
  ---
  links:
    - label: ساخت اولین فایل
      to: '/guide/create'
      trailingIcon: i-lucide-arrow-left
    - label: مشاهده مشخصات اصلی
      to: 'https://llmstxt.org/'
      target: _blank
      variant: subtle
      icon: i-lucide-external-link
  title: آماده انتشار llms.txt هستید؟
  description: با چند خط مارک‌داون، مسیر ورود عامل‌ها به محتوای سایت‌تان را شفاف کنید.
  class: dark:bg-neutral-950
  ---

  :stars-bg
  :::
::
