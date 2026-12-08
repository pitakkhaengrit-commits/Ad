# SMS Load Tester (Android / Kotlin)

โปรเจกต์ Android สำหรับทดสอบ OTP API ใน Sandbox/Staging ที่คุณเป็นเจ้าของหรือได้รับอนุญาต

## ขอบเขตความปลอดภัย
- รองรับ HTTPS เท่านั้น
- ใช้ Sandbox/Staging เท่านั้นในเวอร์ชันนี้
- ต้องยืนยันสิทธิ์ก่อนเริ่ม
- จำกัดสูงสุด 10 requests ต่อรอบ และช่วงห่างอย่างน้อย 30 วินาที
- ไม่มี API endpoint ของบุคคลที่สามฝังมาให้
- ไม่มีระบบยิง OTP ไปยังหมายเลขที่ไม่ได้รับอนุญาต

## รูปแบบ Request เริ่มต้น
HTTP POST `application/json`

```json
{
  "phone": "+66xxxxxxxxx",
  "test": true
}
```

Header:
- `Accept: application/json`
- `Content-Type: application/json`
- `Authorization: Bearer <token>` (ถ้าต้องใช้)

ปรับชื่อฟิลด์ใน `MainActivity.kt` ให้ตรงกับ API Sandbox ของคุณเท่านั้น

## Build APK
ต้องติดตั้ง Android Studio และ Android SDK (API 35) ก่อน:
1. เปิดโฟลเดอร์โปรเจกต์ใน Android Studio
2. รอ Gradle Sync
3. เลือก Build > Build Bundle(s) / APK(s) > Build APK(s)
4. APK จะอยู่ที่ `app/build/outputs/apk/debug/app-debug.apk`

## หมายเหตุ
ไฟล์ EXE ต้นฉบับเป็น Windows PE/PyInstaller bundle จึงไม่สามารถแปลงเป็น APK โดยตรงได้ ต้องพอร์ต logic ไป Kotlin และต้องมี API contract ของ Sandbox เพื่อให้ตรงกับต้นฉบับจริง


## รุ่น 1.0.2 — การทดสอบแบบ Dry-run
- ทุกคำขอส่ง `test=true` และ `dry_run=true` ไปยัง HTTPS Sandbox/Staging เท่านั้น
- จำกัดไม่เกิน 10 คำขอต่อรอบ และช่วงห่าง 30–3,600 วินาที
- ปุ่มหยุดฉุกเฉินตอบสนองระหว่างช่วงรอได้รวดเร็วขึ้น
- ปิดการตาม HTTP Redirect เพื่อไม่ส่ง Bearer Token ต่อไปยังโฮสต์อื่น
- ก่อนใช้งาน ต้องกำหนด HTTPS endpoint ของระบบทดสอบที่คุณควบคุม และตรวจสอบว่า backend เคารพ `dry_run=true` จริง

### Build บน Windows
เปิดโฟลเดอร์โปรเจกต์ใน Android Studio แล้วเลือก **Build > Build Bundle(s) / APK(s) > Build APK(s)**
ไฟล์ APK จะอยู่ที่ `app/build/outputs/apk/debug/app-debug.apk` เมื่อ build สำเร็จ
