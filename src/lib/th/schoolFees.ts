// Thai free text for the school fee tables on /th school pages.
// All figures, dates and URLs are read from src/lib/schoolFees.ts; only words live here.
// A label with no entry falls back to the English one.
import type { Inclusion, OneTimeFees } from "@/lib/schoolFees";

export const FEE_NOTE_TH: Record<string, string> = {
  "meritton-british-international-school": "เรียกเก็บเป็นสองเทอม นักเรียนทุกคนต้องจ่ายค่าอาหารกลางวัน หนังสือ กิจกรรม ประกัน และค่าบำรุงอาคารสถานที่ 11,000 บาท เพิ่มจากค่าเล่าเรียน ค่าแรกเข้าสำหรับบุตรคนที่สองคือ 45,000 บาท และยกเว้นตั้งแต่บุตรคนที่สาม",
  "prem-tinsulanonda-international-school": "ค่าเล่าเรียนเรียกเก็บเป็นสี่เทอม จ่ายเต็มปีล่วงหน้าลด 2% ค่าแรกเข้า (foundation fee) 130,000 บาท เก็บเฉพาะบุตรสองคนแรก และพี่น้องได้ส่วนลดค่าเล่าเรียนและค่าหอพัก 10% ถึง 50% Intensive English Programme ราคาปีละ 696,000 บาท ค่าหอพักรวมอาหาร ประกันสุขภาพ และซักรีด",
  "lanna-international-school": "ทุกปีมีค่าบำรุงอาคารสถานที่ 10,000 บาท เงินสมทบ PTO (สมาคมผู้ปกครองและครู) 1,000 บาท และประกันอุบัติเหตุ 2,000 บาท เพิ่มจากค่าเล่าเรียน รวมค่าสอบ IGCSE และ A Level แล้ว",
  "panyaden-international-school": "ค่าเล่าเรียนรวมอาหารกลางวัน ของว่าง หนังสือเรียน และทัศนศึกษาของชั้นเรียนเกือบทั้งหมด รวมถึงทริปค้างคืน โรงเรียนไม่มีรถรับส่ง",
  "chiang-mai-international-school": "นี่คือค่าเล่าเรียนปีการศึกษา 2025/26 ซึ่งเป็นฉบับล่าสุดที่โรงเรียนประกาศ ค่าแรกเข้า 100,000 บาท ตั้งแต่ Kindergarten ขึ้นไป และ 30,000 บาท สำหรับ Preschool",
  "sisb-chiang-mai": "มีค่าทรัพยากรการศึกษา และค่าของว่างและอาหารกลางวัน เพิ่มจากค่าเล่าเรียน ค่าแรกเข้า 150,000 บาท แบ่งจ่ายได้ในสามหรือห้าปี",
  "american-pacific-international-school": "ค่าแรกเข้า 100,000 บาท ตั้งแต่ Grade 1 และ 40,000 บาท สำหรับระดับปฐมวัย ชั้น Pre-Nursery สำหรับเด็กอายุ 18 เดือนเปิดเฉพาะภาคเรียนที่สอง (120,300 บาท) รวมอาหารกลางวันถึง K3",
  "nakornpayap-international-school": "ค่าลงทะเบียนลดเหลือ 66,000 บาท หากจ่ายก่อน 31 กรกฎาคม 2026 รวมอาหารถึง Grade 5",
  "sbs-international-school-chiangmai": "ค่าเล่าเรียนรวมอาหารกลางวัน ของว่างทุกวัน ประกันอุบัติเหตุ การตรวจสุขภาพประจำปี และทัศนศึกษาบางรายการ มีค่าบำรุงวิทยาเขต 12,000 บาท เพิ่มทุกปี การสนับสนุนภาษาอังกฤษราคาเทอมละ 15,000 บาท ในระดับประถม (หลังเลิกเรียน สัปดาห์ละสองครั้ง) และเทอมละ 20,000 บาท ในระดับมัธยม Intensive English Course สำหรับ Years 1 ถึง 9 ราคาปีละ 508,000 บาท รวมค่าเล่าเรียน อาหาร และค่าบำรุงวิทยาเขต ส่วนลดพี่น้องสำหรับค่าเล่าเรียน: บุตรคนที่สอง 10% คนที่สาม 20% โรงเรียนยืนยันตารางค่าเล่าเรียนเมื่อ 5 พฤศจิกายน 2026",
  "unity-concord-international-school": "นักเรียนใหม่จ่ายค่าแรกเข้า 80,000 บาท และค่าหนังสือตลอดการศึกษา 10,000 บาท (แสดงรวมกันด้านบน) มีค่าปรับปรุงอาคารสถานที่ 25,000 บาท เพิ่มทุกปี",
  "grace-international-school": "แสดงอัตรามาตรฐาน ครอบครัวของผู้ทำงานคริสเตียนระหว่างประเทศจ่ายอัตราที่ต่ำกว่าซึ่งโรงเรียนประกาศไว้ ยังมีค่าบำรุงอาคารสถานที่ (capitalization fee) และค่าลงทะเบียนใหม่ด้วย โปรดสอบถามจำนวนเงินกับโรงเรียน",
  "british-concordance-international-school": "นักเรียนใหม่จ่ายค่าแรกเข้า 80,000 บาท และค่าหนังสือตลอดการศึกษา 20,000 บาท (แสดงรวมกันด้านบน) มีค่าปรับปรุงอาคารสถานที่และค่าวัสดุ 20,000 บาท เพิ่มทุกปี",
  "christian-german-school-chiang-mai": "สอนเป็นภาษาเยอรมัน นักเรียนที่เรียนภาษาเยอรมันเป็นภาษาต่างประเทศจ่ายอัตราที่สูงกว่าใน classes 5 ถึง 7 ค่าแรกเข้าระดับอนุบาลคือ 20,000 บาท และนำไปหักได้เต็มจำนวนเมื่อเด็กเลื่อนขึ้นไปเรียนในส่วนโรงเรียน ส่วนลดพี่น้องสำหรับค่าแรกเข้าและค่าเล่าเรียนหรือค่าดูแลเด็ก: บุตรคนที่สอง 10% คนที่สาม 15% และตั้งแต่คนที่สี่ 20% โรงเรียนยืนยันรายละเอียด French Intensive และส่วนลดพี่น้องเมื่อ 5 พฤศจิกายน 2026",
};

export const ON_ENQUIRY_TH: Record<string, string> = {
  "windfield-international-school-chiang-mai": "วิทยาเขตเชียงใหม่ไม่ประกาศค่าเล่าเรียนทางออนไลน์ ตารางค่าเล่าเรียนบนเว็บไซต์ของเครือ Windfield เป็นของวิทยาเขตเกาะสมุย (Koh Samui) โปรดสอบถามฝ่ายรับสมัครวิทยาเขตเชียงใหม่ของโรงเรียน",
};

export const EXTRA_LABEL_TH: Record<string, string> = {
  "School lunch and snacks": "อาหารกลางวันและของว่างที่โรงเรียน",
  "Books, applications and learning platforms": "หนังสือ แอปพลิเคชัน และแพลตฟอร์มการเรียนรู้",
  "Capital improvement fee": "ค่าปรับปรุงอาคารสถานที่",
  "School activities": "กิจกรรมของโรงเรียน",
  "Chromebook usage, Year 7 up": "ค่าใช้ Chromebook ตั้งแต่ Year 7 ขึ้นไป",
  "Accident insurance": "ประกันอุบัติเหตุ",
  "English Language Learner support, if needed": "การสนับสนุนผู้เรียนภาษาอังกฤษ (English Language Learner) หากจำเป็น",
  "Weekly boarding (5 nights)": "หอพักรายสัปดาห์ (5 คืน)",
  "Full boarding (7 nights)": "หอพักเต็มรูปแบบ (7 คืน)",
  "Lunch and snacks, day students (10,050 to 11,950 a term)": "อาหารกลางวันและของว่าง นักเรียนแบบไปกลับ (เทอมละ 10,050 ถึง 11,950)",
  "School bus, by distance (17,100 to 20,700 a term)": "รถรับส่งโรงเรียน ตามระยะทาง (เทอมละ 17,100 ถึง 20,700)",
  "EAL support, if needed (22,000 a term)": "การสนับสนุน EAL หากจำเป็น (เทอมละ 22,000)",
  "Capital fee": "ค่าบำรุงอาคารสถานที่",
  "PTO and accident insurance": "PTO (สมาคมผู้ปกครองและครู) และประกันอุบัติเหตุ",
  "English support, if needed": "การสนับสนุนภาษาอังกฤษ หากจำเป็น",
  "Lunch (optional)": "อาหารกลางวัน (ไม่บังคับ)",
  "EAL support, if needed (up to six terms)": "การสนับสนุน EAL หากจำเป็น (สูงสุดหกเทอม)",
  "Thai language support, if needed": "การสนับสนุนภาษาไทย หากจำเป็น",
  "Capital improvement fee (KG to Grade 12)": "ค่าปรับปรุงอาคารสถานที่ (KG ถึง Grade 12)",
  "Overnight trips (Grade 6 up)": "ทัศนศึกษาค้างคืน (Grade 6 ขึ้นไป)",
  "Education resources fee": "ค่าทรัพยากรการศึกษา",
  "Snacks and lunch": "ของว่างและอาหารกลางวัน",
  "English learning support, if needed": "การสนับสนุนการเรียนภาษาอังกฤษ หากจำเป็น",
  "Lunch and snacks, Grade 1 up": "อาหารกลางวันและของว่าง ตั้งแต่ Grade 1 ขึ้นไป",
  "Classroom Without Walls trips": "ทัศนศึกษา Classroom Without Walls",
  "Weekly boarding, Grade 5 up": "หอพักรายสัปดาห์ ตั้งแต่ Grade 5 ขึ้นไป",
  "Full boarding, Grade 5 up": "หอพักเต็มรูปแบบ ตั้งแต่ Grade 5 ขึ้นไป",
  "English language support, if needed": "การสนับสนุนภาษาอังกฤษ หากจำเป็น",
  "Integrated Pathway programme, if enrolled": "โปรแกรม Integrated Pathway หากเข้าเรียนในโปรแกรมนี้",
  "Campus levy": "ค่าบำรุงวิทยาเขต",
  "Lunch": "อาหารกลางวัน",
  "School bus, by distance": "รถรับส่งโรงเรียน ตามระยะทาง",
  "EAL support, if needed": "การสนับสนุน EAL หากจำเป็น",
  "Capital improvement and materials fee": "ค่าปรับปรุงอาคารสถานที่และค่าวัสดุ",
  "ESL support, if needed": "การสนับสนุน ESL หากจำเป็น",
  "Kindergarten lunch": "อาหารกลางวันระดับอนุบาล",
  "German as a second language (DaZ) or learning support, per weekly lesson (14,000 in a group of 4 or more, 17,000 in a small group of up to 3)": "ภาษาเยอรมันเป็นภาษาที่สอง (DaZ) หรือการสนับสนุนการเรียนรู้ ต่อหนึ่งคาบต่อสัปดาห์ (14,000 สำหรับกลุ่มตั้งแต่ 4 คนขึ้นไป 17,000 สำหรับกลุ่มเล็กไม่เกิน 3 คน)",
};

// Row labels are mostly level names. Keep the English school terms (Year, Grade,
// Nursery, Reception, Key Stage, IGCSE) because that is what the school's own fee
// table says; only the connecting words change. A label with no entry falls back to English.
export const ROW_LABEL_TH: Record<string, string> = {
  // Meritton
  "Pre-Nursery": "Pre-Nursery",
  "Nursery - Reception": "Nursery ถึง Reception",
  "Year 1 - Year 2": "Year 1 ถึง Year 2",
  "Year 3 - Year 6": "Year 3 ถึง Year 6",
  "Year 7 - Year 9": "Year 7 ถึง Year 9",
  "Year 10 - Year 11 (IGCSE)": "Year 10 ถึง Year 11 (IGCSE)",
  "Year 12 (A Level)": "Year 12 (A Level)",
  // Prem
  "Early Years 1-3": "Early Years 1 ถึง 3",
  "Grade 1": "Grade 1",
  "Grade 2-3": "Grade 2 ถึง 3",
  "Grade 4-5": "Grade 4 ถึง 5",
  "Grade 6-7": "Grade 6 ถึง 7",
  "Grade 8": "Grade 8",
  "Grade 9-12": "Grade 9 ถึง 12",
  // Lanna
  "Early Years (ages 2-4 years)": "Early Years (อายุ 2 ถึง 4 ปี)",
  "Years 1-2 (ages 5-6 years)": "Years 1 ถึง 2 (อายุ 5 ถึง 6 ปี)",
  "Years 3-6 (ages 7-10 years)": "Years 3 ถึง 6 (อายุ 7 ถึง 10 ปี)",
  "Years 7-9 (ages 11-13 years)": "Years 7 ถึง 9 (อายุ 11 ถึง 13 ปี)",
  "Years 10-11 (ages 14-15 years)": "Years 10 ถึง 11 (อายุ 14 ถึง 15 ปี)",
  "Years 12-13 (ages 16 years & up)": "Years 12 ถึง 13 (อายุ 16 ปีขึ้นไป)",
  // Panyaden
  "Early Years (Foundation Stage): Nursery, Kindergarten 1, Kindergarten 2": "Early Years (Foundation Stage): Nursery, Kindergarten 1 และ Kindergarten 2",
  "Key Stage 1: Year 1, Year 2": "Key Stage 1: Year 1 และ Year 2",
  "Key Stage 2: Year 3, Year 4": "Key Stage 2: Year 3 และ Year 4",
  "Key Stage 2: Year 5, Year 6": "Key Stage 2: Year 5 และ Year 6",
  "Key Stage 3: Year 7, Year 8, Year 9": "Key Stage 3: Year 7, Year 8 และ Year 9",
  "Key Stage 4: Year 10, Year 11": "Key Stage 4: Year 10 และ Year 11",
  "IB Diploma Programme: Year 12, Year 13": "IB Diploma Programme: Year 12 และ Year 13",
  // CMIS
  "Preschool 3 & 4": "Preschool 3 และ 4",
  "Kindergarten": "อนุบาล (Kindergarten)",
  "Grades 1-5": "Grades 1 ถึง 5",
  "Grades 6-8": "Grades 6 ถึง 8",
  "Grades 9-12": "Grades 9 ถึง 12",
  // SISB
  "Nursery 1 (2+)": "Nursery 1 (อายุ 2 ปีขึ้นไป)",
  "Nursery 2 (3+)": "Nursery 2 (อายุ 3 ปีขึ้นไป)",
  "Kindergarten 1 (4+)": "Kindergarten 1 (อายุ 4 ปีขึ้นไป)",
  "Kindergarten 2 (5+)": "Kindergarten 2 (อายุ 5 ปีขึ้นไป)",
  "Primary 1 (6+)": "Primary 1 (อายุ 6 ปีขึ้นไป)",
  "Primary 2 (7+)": "Primary 2 (อายุ 7 ปีขึ้นไป)",
  "Primary 3 (8+)": "Primary 3 (อายุ 8 ปีขึ้นไป)",
  "Primary 4 (9+)": "Primary 4 (อายุ 9 ปีขึ้นไป)",
  "Primary 5 (10+)": "Primary 5 (อายุ 10 ปีขึ้นไป)",
  "Primary 6 (11+)": "Primary 6 (อายุ 11 ปีขึ้นไป)",
  "Grade 7 (12+)": "Grade 7 (อายุ 12 ปีขึ้นไป)",
  "Grade 8 (13+)": "Grade 8 (อายุ 13 ปีขึ้นไป)",
  "Grade 9 (14+)": "Grade 9 (อายุ 14 ปีขึ้นไป)",
  "Grade 10 (15+)": "Grade 10 (อายุ 15 ปีขึ้นไป)",
  "Grade 11 (16+)": "Grade 11 (อายุ 16 ปีขึ้นไป)",
  "Grade 12 (17+)": "Grade 12 (อายุ 17 ปีขึ้นไป)",
  // APIS
  "Nursery (2 yrs)": "Nursery (อายุ 2 ปี)",
  "K1 (3 yrs)": "K1 (อายุ 3 ปี)",
  "K2 (4 yrs)": "K2 (อายุ 4 ปี)",
  "K3 (5 yrs)": "K3 (อายุ 5 ปี)",
  "G1 (6 yrs)": "G1 (อายุ 6 ปี)",
  "G2 (7 yrs)": "G2 (อายุ 7 ปี)",
  "G3 (8 yrs)": "G3 (อายุ 8 ปี)",
  "G4 (9 yrs)": "G4 (อายุ 9 ปี)",
  "G5 (10 yrs)": "G5 (อายุ 10 ปี)",
  "G6 (11 yrs)": "G6 (อายุ 11 ปี)",
  "G7": "G7",
  "G8": "G8",
  "G9": "G9",
  "G10": "G10",
  "G11": "G11",
  "G12": "G12",
  // NIS
  "ECC (K1-K3)": "ECC (K1 ถึง K3)",
  "Lower Elementary (G1-G3)": "ประถมต้น (G1 ถึง G3)",
  "Upper Elementary (G4-G5)": "ประถมปลาย (G4 ถึง G5)",
  "Middle School (G6-G8)": "มัธยมต้น (G6 ถึง G8)",
  "High School (G9-G12)": "มัธยมปลาย (G9 ถึง G12)",
  // SBS
  "Tiger Cubs (1-2 years)": "Tiger Cubs (อายุ 1 ถึง 2 ปี)",
  "Toddler (2-3 years)": "Toddler (อายุ 2 ถึง 3 ปี)",
  "Nursery (3-4 years)": "Nursery (อายุ 3 ถึง 4 ปี)",
  "Reception (4-5 years)": "Reception (อายุ 4 ถึง 5 ปี)",
  "Year 1": "Year 1",
  "Year 2-3": "Year 2 ถึง 3",
  "Year 4": "Year 4",
  "Year 5-6": "Year 5 ถึง 6",
  "Year 7": "Year 7",
  "Year 8-9": "Year 8 ถึง 9",
  "Year 10": "Year 10",
  "Year 11-13": "Year 11 ถึง 13",
  // UCIS
  "Pre-Kindergarten to K2": "Pre-Kindergarten ถึง K2",
  "Kindergarten 3 to Grade 4": "Kindergarten 3 ถึง Grade 4",
  "Grade 5 to Grade 8": "Grade 5 ถึง Grade 8",
  "Grade 9 to Grade 12": "Grade 9 ถึง Grade 12",
  // Grace
  "Grades K-5": "Grades K ถึง 5",
  "Grades 9-11": "Grades 9 ถึง 11",
  "Grade 12": "Grade 12",
  // BCIS
  "Pre-Nursery, Nursery, Reception": "Pre-Nursery, Nursery และ Reception",
  "Year 1 - Year 4": "Year 1 ถึง Year 4",
  "Year 5 - Year 6": "Year 5 ถึง Year 6",
  "Year 10 - Year 13": "Year 10 ถึง Year 13",
  // CDSC
  "Kindergarten, half day (7:50-13:00), age 3-6": "อนุบาล (Kindergarten) ครึ่งวัน (7:50 ถึง 13:00) อายุ 3 ถึง 6 ปี",
  "Kindergarten, full day (7:50-15:30, Fridays to 13:30), age 3-6": "อนุบาล (Kindergarten) เต็มวัน (7:50 ถึง 15:30 วันศุกร์ถึง 13:30) อายุ 3 ถึง 6 ปี",
  "Flex - grade 4": "Flex ถึง grade 4",
  "Class 5 - 6, Regular": "Class 5 ถึง 6 นักเรียนทั่วไป (Regular)",
  "Class 5 - 6, GFL (German as a foreign language) students": "Class 5 ถึง 6 นักเรียน GFL (ภาษาเยอรมันเป็นภาษาต่างประเทศ)",
  "Class 7 - 8, Regular": "Class 7 ถึง 8 นักเรียนทั่วไป (Regular)",
  "Class 7 - 8, GFL students (only grade 7)": "Class 7 ถึง 8 นักเรียน GFL (เฉพาะ grade 7)",
  "Grades 9 - 10 (excluding upper secondary school)": "Grades 9 ถึง 10 (ไม่รวมมัธยมปลาย)",
  "Grades 10 - 12 (upper school)": "Grades 10 ถึง 12 (ระดับมัธยมปลาย)",
  "Grades 10 - 12 (upper school), French Intensive": "Grades 10 ถึง 12 (ระดับมัธยมปลาย) French Intensive",
};

/**
 * Generic "X-Y" or "X - Y" level ranges ("Year 1-2", "Year 1 - Year 2") are
 * written with a hyphen in the English data. Thai writes "ถึง" instead, matching
 * the rest of the site. Anything in ROW_LABEL_TH wins; other labels get this rewrite.
 */
export function rowLabelTh(label: string): string {
  if (ROW_LABEL_TH[label]) return ROW_LABEL_TH[label];
  return label.replace(/\s+-\s+/g, " ถึง ").replace(/(\d)-(\w)/g, "$1 ถึง $2");
}

export const INCLUSION_LABEL_TH: Record<Inclusion, string> = {
  "lunch": "อาหารกลางวัน",
  "snacks": "ของว่าง",
  "textbooks": "หนังสือเรียน",
  "residential-trips": "กิจกรรมค้างคืนนอกสถานที่",
  "eal": "การสนับสนุนภาษาอังกฤษ",
  "transport": "รถรับส่ง",
  "uniform": "ชุดนักเรียน",
  "exam-fees": "ค่าสอบ",
  "after-school": "กิจกรรมหลังเลิกเรียน",
};

export const ONE_TIME_LABEL_TH: Record<keyof OneTimeFees, string> = {
  "application": "ค่าสมัคร",
  "registration": "ค่าลงทะเบียนหรือค่าแรกเข้า",
  "refundableDeposit": "เงินมัดจำที่ขอคืนได้",
  "waitingPool": "ค่าธรรมเนียมบัญชีรอ",
};
