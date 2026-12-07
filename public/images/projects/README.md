# โฟลเดอร์รูปภาพโปรเจกต์ (`public/images/projects/`)

วางไฟล์รูป Screenshot ของแต่ละโปรเจกต์ไว้ในโฟลเดอร์นี้เพื่อให้แสดงบนหน้าเว็บโดยอัตโนมัติ (ไม่ต้องแก้ไขโค้ดใน Component)

## ขนาดและรูปแบบที่แนะนำ
- **อัตราส่วนภาพ:** `16:9` (เช่น `1280×720` หรือ `1600×900` px)
- **ไฟล์:** `.webp` (แนะนำ เพื่อความเร็วในการโหลด) หรือ `.png` / `.jpg` (หากเปลี่ยนนามสกุลไฟล์ ให้อัปเดต path ใน `src/data/portfolio.ts` ด้วย)

## ชื่อไฟล์ที่ระบบรอรับ
- `thaiair.webp` — รูปหน้าเว็บ **ThaiAir** (แผนที่ค่า PM2.5 และกราฟพยากรณ์)
- `school-bag-planner.webp` — รูปหน้าเว็บ **School Bag Planner** (หน้าจอจัดตารางเรียน/สแกน QR)
- `condo-ml-pipeline.webp` — รูปหน้า Dashboard ของ **Condo Happiness ML Pipeline** (แนะนำให้แคปให้เห็น UI Dashboard และ Legend ครบ)
- `smart-farm-iot.webp` — รูปหน้า Dashboard ของ **Smart Farming IoT** (แนะนำให้แคปตอนมีค่าเซนเซอร์จริงแสดงครบ ไม่ใช่ค่า `--`)

## ไฟล์ Resume (PDF)
- นำไฟล์ Resume PDF ของคุณมาวางไว้ที่ `public/resume.pdf` (หรือปรับ path `personalInfo.resumeUrl` ใน `src/data/portfolio.ts`) เพื่อให้ปุ่ม **Resume** บน Navbar และ Hero เปิดไฟล์ได้ทันที
