# دستیار پیشرفته شرح حال پزشکی

## پیش‌نیازها
- **Node.js** (نسخه LTS)
- **VSCode** یا هر ویرایشگر متن دیگر
- اینترنت برای نصب بسته‌ها و اتصال به API هوش مصنوعی

---

## مراحل راه‌اندازی در VSCode

1. **کلون یا دانلود پروژه**
   ```bash
   git clone <repository-url>
   cd medical-assistant
   ```
   یا کل فایل‌ها را در یک پوشه بریزید و آن را با VSCode باز کنید.

2. **نصب وابستگی‌ها**
   ```bash
   npm install
   ```

3. **ساخت فایل `.env`**
   - فایل `.env.example` را کپی کنید و نام آن را به `.env` تغییر دهید.
   - مقادیر را مطابق سرویس هوش مصنوعی که استفاده می‌کنید وارد کنید.
     - **Hugging Face**
       ```
       PROVIDER=HF
       HF_TOKEN=توکن_شخصی_شما
       HF_MODEL=google/flan-t5-xl
       ```
     - **OpenAI**
       ```
       PROVIDER=OPENAI
       OPENAI_KEY=کلید_شخصی_شما
       ```

4. **اجرای پروژه**
   - حالت توسعه (با nodemon):
     ```bash
     npm run dev
     ```
   - حالت عادی:
     ```bash
     npm start
     ```

5. **باز کردن در مرورگر**
   آدرس زیر را باز کنید:
   ```
   http://localhost:3000
   ```

---

## گرفتن API Key رایگان

### Hugging Face
1. به [Hugging Face](https://huggingface.co) بروید و ثبت‌نام کنید.
2. از مسیر **Settings → Access Tokens** یک توکن جدید بسازید.
3. مقدار آن را در `.env` در `HF_TOKEN` قرار دهید.
4. مدل مناسب (مثل `google/flan-t5-xl`) را در `HF_MODEL` تنظیم کنید.

### OpenAI
1. به [OpenAI](https://platform.openai.com) بروید و ثبت‌نام کنید.
2. از بخش **View API Keys** یک کلید جدید بسازید.
3. مقدار آن را در `.env` در `OPENAI_KEY` قرار دهید.

---

## نکات امنیتی
- هرگز کلید API را در کد سمت کاربر قرار ندهید.
- برای استفاده عملی در محیط درمان، به ملاحظات قانونی و حریم خصوصی توجه کنید.

---

## ساختار پروژه
```
medical-assistant/
│
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── server/
│   └── index.js
├── package.json
├── .env.example
└── README.md
