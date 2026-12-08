# บันทึกการปรับปรุง

## 1.0.1 (source patch)
- ตรวจสอบ HTTPS URL ด้วย URI: ต้องมี scheme เป็น HTTPS และ host ถูกต้อง
- ปฏิเสธ URL ที่ฝัง username/password หรือ fragment
- จำกัดช่วงห่าง 30–3600 วินาที ป้องกันค่ามากผิดปกติและ overflow
- ปิดการตาม HTTP redirect เพื่อไม่ให้ Authorization Bearer ถูกส่งต่อไปยัง host อื่น
- อ่าน response body จาก input stream เฉพาะ HTTP 2xx; กรณีอื่นอ่าน error stream

## ข้อจำกัดที่ยังคงอยู่
- เป็น Android source project สำหรับ Sandbox/Staging ที่ผู้ใช้ควบคุมหรือได้รับอนุญาตเท่านั้น
- JSON request ปัจจุบันส่ง `phone` และ `test: true`; ต้องปรับตาม API contract ของ gateway ที่ผู้ใช้เป็นเจ้าของ
- ยังไม่ได้ build หรือทดสอบบนอุปกรณ์จริงในสภาพแวดล้อมนี้
- ไม่ได้นำรายการ API OTP ของบริการบุคคลที่สามจาก EXE มาสร้างหรือเรียกใช้งาน

## 1.0.2
- เพิ่ม `dry_run=true` ใน payload ทุกคำขอ
- ปรับปุ่มหยุดฉุกเฉินให้ตรวจสถานะระหว่างช่วงรอ
- แสดงสถานะหยุดแยกจากสถานะเสร็จสิ้น
- ลดการเปิดเผยหมายเลขโทรศัพท์ใน response log
