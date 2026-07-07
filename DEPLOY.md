# How to publish this site / Как опубликовать сайт

Replace the current triovoronezh.com with this new site.
Заменить текущий triovoronezh.com на этот новый сайт.

---

## English

### What this is
A **static website** — just plain files: `index.html`, `styles.css`, `app.js`, and the
`img/` folder. No database, no build step, no server software. Any normal web hosting
can serve it as‑is.

### Before you start
- You need access to the **same hosting** where triovoronezh.com currently lives:
  either the hosting **control panel** (cPanel / Plesk) login, or **FTP/SFTP**
  credentials. Ask whoever manages the domain.
- The **domain and email stay exactly the same** — you are only replacing the website files.
- **PayPal keeps working, no setup needed.** The "Buy" buttons already use Trio Voronezh's
  existing PayPal buttons, so payments go to the same account as before.

### Step 1 — Back up the old site first (important)
Before deleting anything, download a copy of the current files (in File Manager: select the
web folder → Compress → download the zip; or download the whole folder over FTP).
Keep it safe so you can undo if needed.

### Step 2 — Upload the new files
The public web folder is usually called **`public_html`** (cPanel), sometimes `www` or `htdocs`.

**Option A — Hosting control panel (cPanel / Plesk File Manager):**
1. Log in to the hosting control panel.
2. Open **File Manager** → go into **`public_html`**.
3. (Recommended) delete or move the old iWeb files — the many `*.html` pages and their
   `*_files` folders.
4. Upload **`trio-voronezh-site.zip`**, then choose **Extract**.
5. Move the contents so that `index.html`, `styles.css`, `app.js` and the `img/` folder sit
   **directly inside `public_html`** — not inside a `trio-voronezh-site` subfolder.

**Option B — FTP / SFTP (e.g. FileZilla):**
1. Connect using the host / username / password (or SFTP key).
2. Open the web root (**`public_html`**).
3. Upload `index.html`, `styles.css`, `app.js` and the whole `img` folder into it.

### Step 3 — Make it the homepage
Servers show `index.html` as the homepage automatically. If the old home page was
`Trio_Voronezh.html` and the site still opens the old one, either delete the old home file,
or (on Apache hosting) create a file named **`.htaccess`** in the web root containing:
```
DirectoryIndex index.html
```

### Step 4 — Test
Open **https://www.triovoronezh.com** and check:
- the new homepage loads;
- clicking a CD's **Add to cart** opens PayPal with the correct album and price;
- the **video** section plays;
- the **EN / RU** switch works;
- it looks right **on a phone**.

### To edit later
Open `index.html` in any text editor, change the text or prices, save, and re‑upload that
file. Album prices and PayPal button IDs are in the `<form>` blocks inside `index.html`.

### If you have no hosting access
The site is also live for preview here:
**https://mastercode101.github.io/trio-voronezh-site/**
The domain can be pointed there instead, but that is a DNS change — ask a developer.

### Rolling back
If something is wrong, re‑upload the backup from Step 1.

---

## Русский

### Что это
**Статический сайт** — обычные файлы: `index.html`, `styles.css`, `app.js` и папка `img/`.
Нет базы данных, сборки и серверных программ. Подходит любой обычный веб‑хостинг.

### Что понадобится
- Доступ к **тому же хостингу**, где сейчас лежит triovoronezh.com: либо вход в
  **панель управления** хостингом (cPanel / Plesk), либо доступ по **FTP/SFTP**.
  Спросите у того, кто управляет доменом.
- **Домен и почта остаются прежними** — меняются только файлы сайта.
- **PayPal продолжит работать без настройки.** Кнопки «купить» используют существующие
  PayPal‑кнопки Trio Voronezh, деньги идут на тот же счёт, что и раньше.

### Шаг 1 — Сначала сделайте бэкап старого сайта (важно)
Перед удалением скачайте копию текущих файлов (в File Manager: выбрать папку сайта →
Compress → скачать архив; или скачать всю папку по FTP). Сохраните на всякий случай.

### Шаг 2 — Загрузите новые файлы
Публичная папка сайта обычно называется **`public_html`** (cPanel), иногда `www` или `htdocs`.

**Вариант А — панель хостинга (File Manager в cPanel / Plesk):**
1. Войдите в панель управления хостингом.
2. Откройте **File Manager** → зайдите в **`public_html`**.
3. (Рекомендуется) удалите или перенесите старые файлы iWeb — множество страниц `*.html`
   и папок `*_files`.
4. Загрузите **`trio-voronezh-site.zip`** и нажмите **Extract** (распаковать).
5. Переместите содержимое так, чтобы `index.html`, `styles.css`, `app.js` и папка `img/`
   лежали **прямо в `public_html`**, а не внутри подпапки `trio-voronezh-site`.

**Вариант Б — FTP / SFTP (например, FileZilla):**
1. Подключитесь по адресу / логину / паролю (или SFTP‑ключу).
2. Откройте корень сайта (**`public_html`**).
3. Загрузите туда `index.html`, `styles.css`, `app.js` и целиком папку `img`.

### Шаг 3 — Сделайте это главной страницей
Сервер сам показывает `index.html` как главную. Если старая главная была
`Trio_Voronezh.html` и открывается она, удалите старый файл главной или (на Apache)
создайте в корне файл **`.htaccess`** со строкой:
```
DirectoryIndex index.html
```

### Шаг 4 — Проверьте
Откройте **https://www.triovoronezh.com** и убедитесь:
- открывается новая главная;
- по кнопке **«в корзину»** на диске открывается PayPal с правильным альбомом и ценой;
- играет секция **видео**;
- работает переключатель **EN / RU**;
- нормально выглядит **на телефоне**.

### Как править потом
Откройте `index.html` в текстовом редакторе, поменяйте текст или цены, сохраните и
загрузите файл заново. Цены альбомов и ID PayPal‑кнопок — в блоках `<form>` внутри `index.html`.

### Если нет доступа к хостингу
Сайт также опубликован для просмотра здесь:
**https://mastercode101.github.io/trio-voronezh-site/**
На него можно направить домен, но это изменение DNS — обратитесь к разработчику.

### Откат
Если что‑то не так, загрузите обратно бэкап из Шага 1.
