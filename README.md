# Resume Profile (Next.js)

## วิธีรัน

```bash
npm install
npm run dev
```

เปิด http://localhost:3000

## วิธีแก้ข้อมูล / ใส่รูป

- แก้ข้อความทั้งหมดที่ `data/resume.ts`
- รูปโปรไฟล์: `public/images/profile.png` (ดึงมาจาก PDF ให้แล้ว)
- รูปประกอบแต่ละงาน วางในโฟลเดอร์ `public/images/` ด้วยชื่อเหล่านี้:
  - `edc.jpg`
  - `hm.jpg`
  - `american-eagle.jpg`
  - `coffee-club.jpg`
  - `restaurant.jpg`
- ถ้ายังไม่มีไฟล์รูป หน้าเว็บจะแสดงกรอบสีเทาพร้อมชื่อที่ทำงานแทน
- อยากเปลี่ยนชื่อไฟล์รูป ให้แก้ช่อง `image` ของงานนั้นใน `data/resume.ts`
