# Болзооны урилга 💗

Энэ бол Бүрнээ-гээс Нараад гэсэн нэртэй, жижиг цэцэг/зүрхний хөдөлгөөнт background-тай болзооны урилгын сайт.

## 1. Ажиллуулах

```bash
npm install
npm run dev
```

## 2. Нэрээ солих

`src/main.js` дотор:

```js
const CONFIG = {
  from: "Бүрнээ",
  to: "Нараа",
  emailEndpoint: "",
  timezone: "Asia/Ulaanbaatar"
};
```

## 3. Хариуг имэйлээр авах

Хамгийн амархан арга нь Formspree зэрэг form endpoint ашиглах.

1. Formspree дээр form үүсгэнэ.
2. Өөрийн имэйлээ холбоно.
3. Гарсан endpoint-оо `emailEndpoint` хэсэгт хийнэ.

Жишээ:

```js
emailEndpoint: "https://formspree.io/f/XXXXXXXX"
```

Ингэснээр Нараа өдөр + цаг сонгоод **Хариулт илгээх** дарахад тэр сонголт email endpoint руу POST хэлбэрээр очно.

## 4. Vercel дээр байрлуулах

GitHub-д upload → Vercel → New Project → repository сонго → Deploy.

Build command: `npm run build`
Output directory: `dist`

## Одоогийн interaction

- "Дараа больё" дарах бүрт хөгжилтэй текст өөрчлөгдөнө.
- 4+ удаа дарахад "За за, дараа больё 😭" болж өөрчлөгдөнө.
- Тэр бүрд "За, зөвшөөрч байна 💕" товч томорно.
- Зөвшөөрвөл календар гарна.
- Өдөр сонгоно.
- Цаг сонгоно.
- "Хариулт илгээх" идэвхжинэ.
- Email endpoint тохируулсан үед хариу сервер рүү илгээгдэнэ.


## Email тохиргоо

Хариултыг `burnee848@gmail.com` руу авахын тулд Formspree endpoint үүсгээд `src/main.js` доторх `CONFIG.emailEndpoint`-ийг өөрийн endpoint-оор солино. Formspree дээр хүлээн авагч email-ээ `burnee848@gmail.com` болгон тохируулна.

Хариултын payload-д:
- Сонгосон өдөр
- Сонгосон цаг
- "Зөвшөөрч байна 💕"
- "Сонгосон цаг: ... Гэрийхэн гадаа хүлээж байя😊"
гэсэн мэдээлэл очно.

