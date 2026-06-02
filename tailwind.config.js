/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',  // برای پوشه src
    './app/**/*.{js,jsx,ts,tsx}',  // برای پوشه app (اگر دارید)
    './pages/**/*.{js,jsx,ts,tsx}', // برای پوشه pages (اگر دارید)
    './components/**/*.{js,jsx,ts,tsx}', // برای پوشه components
  ],
  theme: {
    extend: {
      fontFamily: {
        vazirmatn: ["Vazirmatn", "sans-serif"], // فونت پیش‌فرض شما
      },
    },
    container: {
      center: true,  // مرکز قرار گرفتن container
      padding: '1rem', // اضافه کردن padding پیش‌فرض (اختیاری)
    },
  },
  plugins: [
    require('@tailwindcss/forms'), // پلاگین فرم‌ها
  ],
}