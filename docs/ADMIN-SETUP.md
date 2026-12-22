# صفحة الإدارة — خطوات التشغيل / Admin setup

كل حاجة بتتحقق **على السيرفر** جوه Apps Script. الباسورد مش موجود في الصفحة
ولا في أي ملف على الموقع، والصفحة مش بتفتح أي حاجة غير لما السيرفر يوافق.

Everything is checked **server-side** inside Apps Script. The password never
sits in the page or in any file on the site.

---

## ١. الشيت (مرة واحدة)

1. اعمل Google Sheet جديد وسمّيه `Consistency English`.
2. خد الـID من اللينك:
   `https://docs.google.com/spreadsheets/d/`**`<السطر ده هو الـID>`**`/edit`
3. مش محتاج تعمل تابات بإيدك — السكربت بيعملها: `Ideas` و `Sessions` و `Settings`.

## ٢. السكربت

1. من نفس الشيت: **Extensions > Apps Script**.
2. امسح اللي موجود، والصق محتوى `apps-script/Code.gs` من الريبو.
3. **Project Settings > Script properties** وضيف:
   - `ADMIN_PASSWORD` = الباسورد اللي انت عايزه
   - `SHEET_ID` = الـID اللي نسخته
4. من محرر السكربت اختار الدالة `setup` واضغط **Run** مرة واحدة (هيطلب صلاحيات — اقبلها بحسابك).

## ٣. النشر

1. **Deploy > New deployment > Web app**.
2. الإعدادات:
   - Execute as: **Me**
   - Who has access: **Anyone**  ← مهم، عشان الموقع يقدر يقرا
3. اضغط Deploy وانسخ لينك **/exec**.
4. حطه في `js/config.js`:
   ```js
   adminApiUrl: "https://script.google.com/macros/s/..../exec",
   ```
5. أي تعديل بعد كده: **Deploy > Manage deployments > Edit > Version: New version**.

## ٤. تجربة سريعة

- افتح اللينك في المتصفح مع `?action=ping` → المفروض يرجع `{"ok":true,...}`.
- `?action=announcement` → الإعلان الحالي.
- `?action=sessions` → قائمة السيشنات.

## ٥. اللي بيتحفظ فين

| الحاجة | المكان |
| --- | --- |
| الاقتراحات | تاب `Ideas` + الصور في فولدر `Consistency English — ideas` على Drive |
| الإعلان | تاب `Settings` (مفتاحين: `announcement_text` و `announcement_on`) |
| السيشنات | تاب `Sessions` |

## ٦. ملاحظات أمان

- الباسورد في Script properties، مش في الكود ولا في الريبو.
- كل أمر إداري بيتبعت معاه الباسورد وبيتفحص على السيرفر قبل أي كتابة.
- الصور بتتحفظ على Drive بمشاركة "أي حد عنده اللينك — مشاهدة" عشان زرار التنزيل يشتغل.
- لو الباسورد اتنسي: غيّره في Script properties، وخلاص.
