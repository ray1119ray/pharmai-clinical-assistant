// PharmAI Clinical Liaison PoC - Core Clinical Knowledge Base & Interactive Logic

const DRUG_DB = {
  warfarin: {
    id: 'warfarin',
    name: 'Warfarin 5 mg Tab',
    zhName: '華法林抗凝血錠',
    regimen: '每日 1 次，每次 1 顆（固定傍晚飯後）',
    enRegimen: 'Take 1 tablet (5 mg) once daily at the same evening time',
    idRegimen: 'Minum 1 tablet sekali sehari pada sore/malam hari di jam yang sama',
    viRegimen: 'Uống 1 viên mỗi ngày một lần vào buổi chiều tối cố định giờ',
    atc: 'B01AA03',
    highAlert: true,
    foodNote: '避免食用柚子／葡萄柚、蔓越莓汁；深綠色蔬菜（菠菜、花椰菜等含維生素 K 食物）請維持「固定定量」，勿突然大量增減。',
    enFood: 'Avoid grapefruit/pomelo; keep daily intake of leafy green vegetables (Vitamin K) consistent.',
    idFood: 'Hindari jeruk bali/grapefruit; konsumsi sayuran hijau harus dalam jumlah yang konsisten setiap hari.',
    viFood: 'Tránh ăn bưởi; giữ lượng rau xanh đậm (chứa Vitamin K) ổn định mỗi ngày, không tăng giảm đột ngột.',
    redFlags: '刷牙異常流血不止、黑便／血尿、不明原因大片瘀青、劇烈頭痛或眩暈。',
    enRedFlags: 'Unusual gum bleeding, black tarry stools, pink/red urine, severe bruising or headache.',
    idRedFlags: 'Gusi berdarah terus-menerus, BAB hitam, urin merah, memar besar atau sakit kepala hebat.',
    viRedFlags: 'Chảy máu chân răng kéo dài, phân đen, nước tiểu đỏ, bầm tím bất thường hoặc đau đầu dữ dội.',
    renalRule: null
  },
  amiodarone: {
    id: 'amiodarone',
    name: 'Amiodarone 200 mg Tab',
    zhName: '臟得樂心律不整錠',
    regimen: '每日 1 次，每次 1 顆（隨餐或飯後服用）',
    enRegimen: 'Take 1 tablet (200 mg) once daily with meals',
    idRegimen: 'Minum 1 tablet sekali sehari sesudah makan',
    viRegimen: 'Uống 1 viên mỗi ngày một lần ngay sau bữa ăn',
    atc: 'C01BD01',
    highAlert: true,
    foodNote: '絕對禁止食用葡萄柚／柚子（會抑制 CYP3A4 代謝導致藥物濃度暴增）；外出請做好防曬避免光敏感。',
    enFood: 'Strictly avoid grapefruit/pomelo. Use sun protection outdoors due to photosensitivity.',
    idFood: 'Dilarang makan jeruk bali/grapefruit. Gunakan pelindung matahari saat di luar ruangan.',
    viFood: 'Tuyệt đối không ăn bưởi. Che chắn nắng kỹ khi ra ngoài để tránh nhạy cảm ánh sáng.',
    redFlags: '心跳過慢（< 50 次/分）、乾咳或呼吸急促、皮膚變藍灰色、視力模糊或黃疸。',
    enRedFlags: 'Very slow heartbeat (<50 bpm), new dry cough/shortness of breath, blurred vision, yellowing skin.',
    idRedFlags: 'Detak jantung sangat lambat, batuk kering/sesak napas, gangguan penglihatan, kulit menguning.',
    viRedFlags: 'Nhịp tim quá chậm (<50 lần/phút), ho khan hoặc khó thở, mờ mắt, vàng da.',
    renalRule: null
  },
  ibuprofen: {
    id: 'ibuprofen',
    name: 'Ibuprofen 400 mg Tab',
    zhName: '布洛芬消炎止痛錠 (NSAID)',
    regimen: '每日 3 次，需要時飯後 1 顆（症狀緩解即停用）',
    enRegimen: 'Take 1 tablet up to 3 times daily after meals as needed for pain',
    idRegimen: 'Minum 1 tablet sesudah makan bila nyeri saja (maksimal 3 kali sehari)',
    viRegimen: 'Uống 1 viên sau bữa ăn khi đau (tối đa 3 lần/ngày)',
    atc: 'M01AE01',
    highAlert: false,
    foodNote: '請務必於飯後搭配足量溫開水服用，避免空腹刺激胃黏膜及避免飲酒。',
    enFood: 'Take with food and a full glass of water; avoid alcohol.',
    idFood: 'Wajib diminum sesudah makan dengan air putih yang cukup; hindari alkohol.',
    viFood: 'Bắt buộc uống sau khi ăn với nhiều nước lọc; tránh rượu bia.',
    redFlags: '胃痛、解黑便、尿量明顯減少、下肢水腫或呼吸喘。',
    enRedFlags: 'Stomach pain, black stools, decreased urine output, leg swelling.',
    idRedFlags: 'Nyeri lambung, BAB hitam, jumlah urin berkurang drastis, kaki bengkak.',
    viRedFlags: 'Đau dạ dày, đi ngoài phân đen, tiểu ít rõ rệt, phù chân.',
    renalRule: (crcl) => crcl < 45 ? {
      severity: 'critical',
      title: '腎功能不全高風險用藥警示：Ibuprofen (NSAID)',
      detail: `病人預估 CrCl 為 ${crcl} mL/min (< 45 mL/min)。NSAID 會抑制腎絲球入球小動脈前列腺素合成，極易誘發急性腎損傷 (AKI)，建議改用 Acetaminophen 或局部外用止痛劑。`
    } : null
  },
  metformin: {
    id: 'metformin',
    name: 'Metformin 500 mg Tab',
    zhName: '美弗明降血糖錠',
    regimen: '每日 2 次，早晚餐隨餐各 1 顆',
    enRegimen: 'Take 1 tablet (500 mg) twice daily with breakfast and dinner',
    idRegimen: 'Minum 1 tablet 2 kali sehari bersama makan pagi dan malam',
    viRegimen: 'Uống 1 viên x 2 lần/ngày ngay trong bữa sáng và tối',
    atc: 'A10BA02',
    highAlert: false,
    foodNote: '隨餐服用可減少腸胃不適；避免過量飲酒。若需接受含顯影劑檢查請提前告知醫護人員暫停用藥。',
    enFood: 'Take with meals to reduce stomach upset. Notify doctor before iodinated contrast imaging.',
    idFood: 'Minum bersama makanan. Beritahu dokter jika akan menjalani pemeriksaan CT scan dengan kontras.',
    viFood: 'Uống cùng bữa ăn để giảm khó chịu dạ dày. Báo bác sĩ trước khi chụp chiếu có thuốc cản quang.',
    redFlags: '異常極度疲倦、持續嘔吐腹痛、呼吸急促深快（疑似乳酸中毒警訊）。',
    enRedFlags: 'Severe unusual fatigue, persistent vomiting, fast/deep breathing (lactic acidosis warning).',
    idRedFlags: 'Kelelahan ekstrem, muntah terus-menerus, napas cepat dan dalam.',
    viRedFlags: 'Mệt mỏi cực độ bất thường, nôn ói liên tục, thở nhanh sâu.',
    renalRule: (crcl) => {
      if (crcl < 30) {
        return {
          severity: 'critical',
          title: '腎功能禁忌警示：Metformin 於 CrCl < 30 mL/min 應停用',
          detail: `預估 CrCl 為 ${crcl} mL/min (< 30 mL/min)，乳酸中毒風險顯著上升，屬仿單禁忌，建議照會醫師停用並改換其他不經腎臟排泄之降糖藥（如 Linagliptin）。`
        };
      }
      if (crcl < 45) {
        return {
          severity: 'warning',
          title: '腎功能劑量審核：Metformin 於 CrCl 30–44 mL/min 建議減半量並密切監測',
          detail: `預估 CrCl 為 ${crcl} mL/min，建議每日總劑量不超過 1,000 mg，不建議新起始使用，並每 3 個月追蹤腎功能。`
        };
      }
      return null;
    }
  },
  rivaroxaban: {
    id: 'rivaroxaban',
    name: 'Rivaroxaban 20 mg Tab',
    zhName: '拜瑞妥膜衣錠 (DOAC)',
    regimen: '每日 1 次，每次 1 顆（務必隨晚餐服用以確保吸收率）',
    enRegimen: 'Take 1 tablet once daily WITH the evening meal (food required for absorption)',
    idRegimen: 'Minum 1 tablet sekali sehari BERSAMA makan malam (wajib dengan makanan)',
    viRegimen: 'Uống 1 viên mỗi ngày một lần CÙNG bữa ăn tối (bắt buộc ăn no để hấp thu thuốc)',
    atc: 'B01AF01',
    highAlert: true,
    foodNote: '15 mg 與 20 mg 劑型「必須隨餐服用」生體可用率才能達 80% 以上（空腹吸收僅 66%）；勿自行停藥以免中風風險飆升。',
    enFood: '15 mg and 20 mg tablets MUST be taken with food for full absorption. Never stop abruptly.',
    idFood: 'Dosis 15 mg & 20 mg WAJIB diminum bersama makanan agar terserap baik. Jangan hentikan obat sendiri.',
    viFood: 'Hàm lượng 15 mg & 20 mg BẮT BUỘC uống ngay sau ăn để thuốc hấp thu đủ. Không tự ý ngưng thuốc.',
    redFlags: '咳血、解黑便、茶色或紅色尿液、跌倒撞擊頭部後頭痛嘔吐。',
    enRedFlags: 'Coughing blood, black stools, red/dark brown urine, head injury or severe headache.',
    idRedFlags: 'Batuk darah, BAB hitam, urin merah/cokelat tua, terjatuh atau benturan kepala.',
    viRedFlags: 'Ho ra máu, phân đen, nước tiểu đỏ/nâu sẫm, té ngã đập đầu.',
    renalRule: (crcl) => {
      if (crcl < 15) {
        return {
          severity: 'critical',
          title: '腎功能禁忌：Rivaroxaban 於 CrCl < 15 mL/min 不建議使用',
          detail: `預估 CrCl 為 ${crcl} mL/min (< 15 mL/min)，藥物暴露量大幅增加，建議照會醫師評估替代抗凝血策略。`
        };
      }
      if (crcl <= 50) {
        return {
          severity: 'warning',
          title: '腎功能減量建議：Rivaroxaban 20 mg 應調降為 15 mg QD 隨晚餐',
          detail: `病人預估 CrCl 為 ${crcl} mL/min (介於 15–50 mL/min)。依非瓣膜性心房顫動仿單指引，建議將 Rivaroxaban 20 mg QD 調降為 15 mg QD 隨晚餐服用以降低大出血風險。`
        };
      }
      return null;
    }
  },
  itraconazole: {
    id: 'itraconazole',
    name: 'Itraconazole 100 mg Cap',
    zhName: '適撲諾抗黴菌膠囊',
    regimen: '每日 2 次，早晚飯後立即服用 1 顆',
    enRegimen: 'Take 1 capsule twice daily immediately after a full meal',
    idRegimen: 'Minum 1 kapsul 2 kali sehari segera sesudah makan penuh',
    viRegimen: 'Uống 1 viên x 2 lần/ngày ngay sau bữa ăn no',
    atc: 'J02AC02',
    highAlert: false,
    foodNote: '膠囊劑型需胃酸協助吸收，請於正餐後立即服用；治療期間避免飲酒及葡萄柚。',
    enFood: 'Take capsules right after a full meal (acidic environment aids absorption); avoid alcohol.',
    idFood: 'Minum kapsul segera sesudah makan; hindari minuman beralkohol.',
    viFood: 'Uống viên nang ngay sau bữa ăn chính; tránh uống rượu bia.',
    redFlags: '茶色尿、眼白或皮膚變黃、右上腹疼痛、下肢水腫或呼吸喘（肝毒性或心衰竭警訊）。',
    enRedFlags: 'Dark urine, yellowing eyes/skin, right upper abdominal pain, ankle swelling.',
    idRedFlags: 'Urin berwarna gelap, mata/kulit kuning, nyeri perut kanan atas, kaki bengkak.',
    viRedFlags: 'Nước tiểu sẫm màu, vàng mắt/da, đau hạ sườn phải, phù chân.',
    renalRule: null
  },
  amlodipine: {
    id: 'amlodipine',
    name: 'Amlodipine 5 mg Tab',
    zhName: '脈優降血壓錠',
    regimen: '每日 1 次，早上固定時間服用 1 顆',
    enRegimen: 'Take 1 tablet (5 mg) once daily in the morning',
    idRegimen: 'Minum 1 tablet sekali sehari setiap pagi',
    viRegimen: 'Uống 1 viên mỗi ngày một lần vào buổi sáng',
    atc: 'C08CA01',
    highAlert: false,
    foodNote: '避免大量食用葡萄柚／柚子；起身時請放慢動作預防姿態性頭暈，建議每日固定量測並記錄血壓。',
    enFood: 'Avoid large amounts of grapefruit. Stand up slowly to avoid dizziness; record daily BP.',
    idFood: 'Hindari jeruk bali berlebihan. Bangun perlahan agar tidak pusing; catat tensi harian.',
    viFood: 'Tránh ăn nhiều bưởi. Đứng dậy từ từ để tránh chóng mặt; đo huyết áp mỗi ngày.',
    redFlags: '雙腳踝嚴重水腫、血壓過低伴隨昏厥、胸悶心悸加劇。',
    enRedFlags: 'Severe ankle swelling, fainting/very low blood pressure, worsening chest tightness.',
    idRedFlags: 'Pergelangan kaki bengkak parah, pingsan/tensi terlalu rendah, nyeri dada.',
    viRedFlags: 'Phù nặng mắt cá chân, choáng ngất do tụt huyết áp, tức ngực.',
    renalRule: null
  },
  empagliflozin: {
    id: 'empagliflozin',
    name: 'Empagliflozin 10 mg Tab',
    zhName: '恩排糖膜衣錠 (SGLT2i)',
    regimen: '每日 1 次，早上服用 1 顆（飯前飯後皆可）',
    enRegimen: 'Take 1 tablet (10 mg) once daily in the morning with or without food',
    idRegimen: 'Minum 1 tablet sekali sehari di pagi hari',
    viRegimen: 'Uống 1 viên mỗi ngày một lần vào buổi sáng',
    atc: 'A10BK03',
    highAlert: false,
    foodNote: '藥物會由尿液排出糖分，日常請維持充足水分攝取（心衰限水者依醫囑）並保持會陰部清潔乾燥。生病禁食或手術前 3 天須諮詢停藥（Sick-day rule）。',
    enFood: 'Stay adequately hydrated and maintain genital hygiene. Hold 3 days prior to major surgery.',
    idFood: 'Minum air yang cukup dan jaga kebersihan area intim setelah buang air kecil.',
    viFood: 'Uống đủ nước và giữ vệ sinh vùng kín sạch khô để ngừa nhiễm nấm đường tiểu.',
    redFlags: '解尿灼熱疼痛、生殖器搔癢紅腫，或即使血糖不高卻出現噁心嘔吐、腹痛呼吸喘（正常血糖酮酸中毒 eDKA 警訊）。',
    enRedFlags: 'Painful urination, genital itching, or nausea/vomiting/shortness of breath (euglycemic DKA risk).',
    idRedFlags: 'Nyeri saat buang air kecil, gatal area intim, atau mual muntah hebat dan sesak.',
    viRedFlags: 'Tiểu buốt rát, ngứa vùng kín, hoặc buồn nôn/đau bụng/khó thở (nguy cơ nhiễm toan ceton).',
    renalRule: null
  },
  atorvastatin: {
    id: 'atorvastatin',
    name: 'Atorvastatin 20 mg Tab',
    zhName: '立普妥降血脂錠',
    regimen: '每日 1 次，每次 1 顆（一天中固定時間服用）',
    enRegimen: 'Take 1 tablet (20 mg) once daily at a consistent time',
    idRegimen: 'Minum 1 tablet sekali sehari pada jam yang tetap',
    viRegimen: 'Uống 1 viên mỗi ngày một lần vào khung giờ cố định',
    atc: 'C10AA05',
    highAlert: false,
    foodNote: '請避免飲用葡萄柚汁／柚子與紅麴保健食品（紅麴含類似 Statin 成分會加劇肌肉病變風險）。',
    enFood: 'Avoid grapefruit juice and red yeast rice supplements (increases myopathy risk).',
    idFood: 'Hindari jus grapefruit/jeruk bali dan suplemen angkak (beras ragi merah).',
    viFood: 'Tránh ăn bưởi và không dùng chung thực phẩm chức năng men gạo đỏ.',
    redFlags: '不明原因嚴重肌肉痠痛無力、尿液呈深茶色／可樂色（橫紋肌溶解警訊）。',
    enRedFlags: 'Unexplained severe muscle pain/weakness, dark cola-colored urine (rhabdomyolysis).',
    idRedFlags: 'Nyeri atau lemah otot hebat tanpa sebab, urin berwarna gelap seperti teh pekat.',
    viRedFlags: 'Đau nhức hoặc yếu cơ nghiêm trọng không rõ nguyên nhân, nước tiểu màu nâu sẫm.',
    renalRule: null
  },
  respimat: {
    id: 'respimat',
    name: 'Tiotropium/Olodaterol Respimat',
    zhName: '適倍樂舒沛噴吸入劑',
    regimen: '每日 1 次，固定時間吸入 2 噴（轉、開、按三步驟）',
    enRegimen: 'Inhale 2 puffs once daily at the same time each day (Turn, Open, Press)',
    idRegimen: 'Hirup 2 semprotan sekali sehari pada waktu yang sama (Putar, Buka, Tekan)',
    viRegimen: 'Hít 2 nhát mỗi ngày một lần vào giờ cố định (Xoay, Mở, Ấn)',
    atc: 'R03AL06',
    highAlert: false,
    foodNote: '首次裝匣須朝地面試噴至出現氣霧後再多噴 3 次排氣；吸入時先吐氣、含緊吸嘴深吸氣同時按壓，閉氣 5–10 秒。僅供保養不可當急性氣喘救急用。',
    enFood: 'Prime new cartridge before first use. Exhale fully, seal lips, press while breathing in slowly, hold breath 5-10s.',
    idFood: 'Buang napas dulu, rapatkan bibir pada mouthpiece, tekan sambil tarik napas perlahan, tahan 5-10 detik.',
    viFood: 'Thở ra hết, ngậm kín ống ngậm, vừa ấn vừa hít sâu chậm, nín thở 5-10 giây.',
    redFlags: '吸入後反而胸悶喘鳴加劇（支氣管痙攣）、心悸手抖嚴重、排尿困難或眼痛視力模糊（青光眼惡化）。',
    enRedFlags: 'Paradoxical wheezing right after inhalation, severe palpitations, urinary retention, eye pain.',
    idRedFlags: 'Sesak makin parah setelah dihirup, jantung berdebar kencang, sulit buang air kecil, nyeri mata.',
    viRedFlags: 'Khò khè khó thở tăng ngay sau khi hít, tim đập nhanh, bí tiểu hoặc đau nhức mắt.',
    renalRule: null
  },
  glimepiride: {
    id: 'glimepiride',
    name: 'Glimepiride 2 mg Tab',
    zhName: '瑪爾胰降血糖錠 (SU)',
    regimen: '每日 1 次，隨第一餐（早餐）服用 1 顆',
    enRegimen: 'Take 1 tablet (2 mg) once daily with breakfast',
    idRegimen: 'Minum 1 tablet sekali sehari bersama sarapan pagi',
    viRegimen: 'Uống 1 viên mỗi ngày một lần ngay đầu bữa ăn sáng',
    atc: 'A10BB12',
    highAlert: true,
    foodNote: '服藥後務必按時進食不可空腹略過正餐；外出請隨身攜帶方糖或含糖果汁以備低血糖急救（15 法則）。',
    enFood: 'Never skip meals after taking this tablet. Carry glucose/candy for hypoglycemia treatment.',
    idFood: 'Jangan melewatkan makan sesudah minum obat ini. Selalu bawa permen/gula untuk berjaga hipoglikemia.',
    viFood: 'Không được bỏ bữa sau khi uống thuốc. Luôn mang theo kẹo/đường phòng hạ đường huyết.',
    redFlags: '冒冷汗、手抖、心悸、強烈飢餓感、頭暈意識不清（低血糖發作，請立即補充 15g 速效糖分）。',
    enRedFlags: 'Cold sweats, shakiness, palpitations, dizziness/confusion (hypoglycemia: take 15g fast sugar immediately).',
    idRedFlags: 'Keringat dingin, gemetar, jantung berdebar, pusing (tanda gula darah turun: segera beri air gula).',
    viRedFlags: 'Vã mồ hôi lạnh, run tay, tim đập nhanh, choáng váng (hạ đường huyết: uống ngay nước đường).',
    renalRule: (crcl) => crcl < 30 ? {
      severity: 'warning',
      title: '高齡腎功能不全低血糖高風險：Glimepiride',
      detail: `預估 CrCl 為 ${crcl} mL/min (< 30 mL/min)，活性代謝物易蓄積引發遷延性嚴重低血糖，建議改用低血糖風險較低之藥物或由 1 mg 極低劑量審慎監測。`
    } : null
  },
  levofloxacin: {
    id: 'levofloxacin',
    name: 'Levofloxacin 750 mg Tab',
    zhName: '可樂必妥抗生素膜衣錠',
    regimen: '依腎功能調整頻次服用（請完成完整抗生素療程，勿自行停藥）',
    enRegimen: 'Take as directed by renal-adjusted schedule; complete the full antibiotic course',
    idRegimen: 'Minum sesuai jadwal; habiskan seluruh antibiotik sesuai anjuran dokter',
    viRegimen: 'Uống đúng lịch theo chức năng thận; uống đủ liều kháng sinh, không tự ngưng',
    atc: 'J01MA12',
    highAlert: false,
    foodNote: '與鈣片、鐵劑、鎂鋁胃藥（制酸劑）或牛奶優格必須「間隔至少 2 小時」服用，否則金屬離子螯合會使抗生素失效！',
    enFood: 'Separate by at least 2 hours from calcium, iron, antacids, or dairy products (chelation blocks absorption).',
    idFood: 'Beri jarak minimal 2 jam dari tablet kalsium, zat besi, obat maag, atau susu.',
    viFood: 'Uống cách ít nhất 2 giờ với viên canxi, sắt, thuốc dạ dày hoặc sữa để tránh mất tác dụng thuốc.',
    redFlags: '腳後跟／阿基里斯腱疼痛腫脹（肌腱炎警訊，請立即休息並回診）、嚴重水瀉、手腳麻木或意識混亂。',
    enRedFlags: 'Achilles tendon/heel pain or swelling, severe watery diarrhea, numbness/tingling, confusion.',
    idRedFlags: 'Nyeri atau bengkak pada tendon tumit kaki, diare hebat, kesemutan atau kebingungan.',
    viRedFlags: 'Đau hoặc sưng gân gót chân, tiêu chảy nặng, tê bì tay chân hoặc lú lẫn.',
    renalRule: (crcl) => {
      if (crcl < 20) {
        return {
          severity: 'critical',
          title: '抗生素腎功能減量警示：Levofloxacin 750 mg QD 劑量過高',
          detail: `預估 CrCl 為 ${crcl} mL/min (< 20 mL/min)。750 mg 療程應調整為：首劑 750 mg × 1 次，之後改為 500 mg Q48H，避免中樞神經毒性、QT 延長與肌腱病變。`
        };
      }
      if (crcl < 50) {
        return {
          severity: 'warning',
          title: '抗生素腎功能頻次調整建議：Levofloxacin 應改為 750 mg Q48H',
          detail: `預估 CrCl 為 ${crcl} mL/min (介於 20–49 mL/min)。依 Sanford Guide 腎功能劑量指引，750 mg 高劑量處方應調整頻次為「每 48 小時 1 次 (750 mg Q48H)」。`
        };
      }
      return null;
    }
  },
  gabapentin: {
    id: 'gabapentin',
    name: 'Gabapentin 300 mg Cap',
    zhName: '鎮頑癲神經痛膠囊',
    regimen: '依處方頻次服用（初期易嗜睡頭暈，高齡者請防跌倒）',
    enRegimen: 'Take as prescribed; causes drowsiness/dizziness—use fall precautions',
    idRegimen: 'Minum sesuai resep; waspada kantuk dan pusing agar pasien tidak jatuh',
    viRegimen: 'Uống theo đơn; thuốc có thể gây buồn ngủ, chóng mặt nên cần phòng ngừa té ngã',
    atc: 'N03AX12',
    highAlert: false,
    foodNote: '避免飲酒或與其他鎮靜安眠藥併用以免加重嗜睡；若需停藥應循序漸減不可驟停。',
    enFood: 'Avoid alcohol and sedatives. Do not stop abruptly without medical advice.',
    idFood: 'Hindari alkohol. Dampingi lansia saat berjalan ke kamar mandi malam hari.',
    viFood: 'Tránh rượu bia. Hỗ trợ người cao tuổi khi đi lại ban đêm để tránh ngã.',
    redFlags: '嚴重嗜睡叫不醒、走路不穩易跌倒、呼吸變慢或水腫。',
    enRedFlags: 'Extreme somnolence/difficulty waking, severe ataxia/falls, shallow breathing.',
    idRedFlags: 'Sangat mengantuk sulit dibangunkan, jalan sempoyongan, napas melambat.',
    viRedFlags: 'Ngủ gà ngủ gật khó đánh thức, đi đứng loạng choạng, thở chậm.',
    renalRule: (crcl) => {
      if (crcl < 30) {
        return {
          severity: 'critical',
          title: '腎功能過量高風險：Gabapentin 300 mg TID (900 mg/day) 易致中樞神經毒性',
          detail: `Gabapentin 100% 由腎臟原型排泄！病人 CrCl 僅 ${crcl} mL/min (15–29 mL/min)，建議每日總劑量上限為 200–700 mg（建議調降為 100–300 mg QD 睡前），以避免嚴重嗜睡、肌陣攣與跌倒。`
        };
      }
      if (crcl < 60) {
        return {
          severity: 'warning',
          title: '腎功能劑量審核：Gabapentin 於 CrCl 30–59 mL/min 建議減量為 BID',
          detail: `預估 CrCl 為 ${crcl} mL/min，建議調降頻次為 200–300 mg BID 並觀察嗜睡與步態穩定度。`
        };
      }
      return null;
    }
  },
  calcium: {
    id: 'calcium',
    name: 'Calcium Carbonate 500 mg Tab',
    zhName: '碳酸鈣錠',
    regimen: '每日 3 次，隨餐咬碎或配水服用 1 顆',
    enRegimen: 'Take 1 tablet 3 times daily with meals',
    idRegimen: 'Minum 1 tablet 3 kali sehari bersama makan',
    viRegimen: 'Uống 1 viên x 3 lần/ngày cùng bữa ăn',
    atc: 'A12AA04',
    highAlert: false,
    foodNote: '隨餐服用吸收較佳並可結合磷離子；多喝水與攝取膳食纖維可預防便秘。與抗生素或甲狀腺素須錯開 2 小時以上。',
    enFood: 'Take with meals. Separate from fluoroquinolone/tetracycline antibiotics by at least 2 hours.',
    idFood: 'Minum bersama makanan. Beri jeda minimal 2 jam dari obat antibiotik.',
    viFood: 'Uống cùng bữa ăn. Phải uống cách kháng sinh ít nhất 2 giờ.',
    redFlags: '嚴重便秘腹脹、噁心食慾不振（高血鈣警訊）。',
    enRedFlags: 'Severe constipation, persistent nausea or confusion (hypercalcemia signs).',
    idRedFlags: 'Sembelit parah, mual terus-menerus.',
    viRedFlags: 'Táo bón nặng, buồn nôn chán ăn kéo dài.',
    renalRule: null
  }
};

const DDI_RULES = [
  {
    pair: ['warfarin', 'amiodarone'],
    severity: 'critical',
    tag: 'Major DDI · CYP2C9 抑制',
    title: 'Warfarin ＋ Amiodarone：抗凝血作用顯著增強，大出血風險極高',
    mechanism: 'Amiodarone 強效抑制 CYP2C9 與 CYP3A4，使 Warfarin 清除率下降，INR 通常於併用 1–2 週內顯著上升並持續數週。',
    action: '建議將 Warfarin 經驗性減量 30%–50%，並於併用後 3–5 天內密集追蹤 PT/INR 及衛教出血警訊。'
  },
  {
    pair: ['warfarin', 'ibuprofen'],
    severity: 'critical',
    tag: 'Major DDI · 出血加成',
    title: 'Warfarin ＋ Ibuprofen (NSAID)：上消化道與全身性出血風險倍增',
    mechanism: 'NSAID 抑制血小板凝集並直接損傷胃十二指腸黏膜，與抗凝血劑併用使嚴重消化道出血風險提高 3–4 倍。',
    action: '建議照會醫師停用口服 NSAID，改以 Acetaminophen (每日 ≤ 2–3 g) 或局部外用藥替代；若必須併用應加開 PPI 護胃。'
  },
  {
    pair: ['rivaroxaban', 'itraconazole'],
    severity: 'critical',
    tag: 'Contraindicated / Avoid · CYP3A4 & P-gp 雙重強抑制',
    title: 'Rivaroxaban ＋ Itraconazole：DOAC 血中濃度上升逾 2.5 倍，建議避免併用',
    mechanism: 'Itraconazole 為強效 CYP3A4 與 P-glycoprotein 雙重抑制劑，大幅阻斷 Rivaroxaban 代謝與排泄，極易引發危及生命之大出血。',
    action: '依仿單屬於「應避免併用」！建議照會醫師評估更換不抑制 CYP3A4 之抗黴菌藥物（如 Terbinafine，視適應症）或調整抗凝血方案。'
  },
  {
    pair: ['levofloxacin', 'calcium'],
    severity: 'warning',
    tag: 'Moderate DDI · 金屬離子螯合',
    title: 'Levofloxacin ＋ Calcium Carbonate：二價鈣離子螯合導致抗生素吸收失敗',
    mechanism: '碳酸鈣中之 Ca²⁺ 會於腸道與 Fluoroquinolone 類抗生素形成不溶性螯合物，使抗生素生體可用率下降達 40%–60%，導致感染治療失敗。',
    action: '無須停藥，但須於藥袋與衛教單明確標示錯開時間：建議先服 Levofloxacin，間隔至少 2 小時後再服用碳酸鈣。'
  },
  {
    pair: ['rivaroxaban', 'ibuprofen'],
    severity: 'critical',
    tag: 'Major DDI · 出血加成',
    title: 'Rivaroxaban ＋ Ibuprofen：抗凝血劑併用 NSAID 顯著增加出血風險',
    mechanism: '抑制血小板功能與胃黏膜保護機制受損，與 DOAC 產生藥效學出血加成。',
    action: '建議改用 Acetaminophen 止痛並加強監測黑便、血尿等出血徵兆。'
  }
];

const SCENARIOS = {
  afib_ckd: {
    age: 78,
    sex: 'F',
    weight: 52,
    scr: 1.6,
    allergy: '心房顫動、第 2 型糖尿病、CKD Stage 3b；無已知藥物過敏 (NKDA)',
    meds: ['warfarin', 'amiodarone', 'ibuprofen', 'metformin'],
    audience: 'elderly'
  },
  doac_caregiver: {
    age: 81,
    sex: 'M',
    weight: 58,
    scr: 1.8,
    allergy: '非瓣膜性心房顫動、高血壓、甲癬治療中；主要由印尼籍家庭看護協助給藥',
    meds: ['rivaroxaban', 'itraconazole', 'amlodipine'],
    audience: 'bilingual_id'
  },
  chronic_inhaler: {
    age: 72,
    sex: 'M',
    weight: 68,
    scr: 1.1,
    allergy: 'COPD 慢性阻塞性肺病、第 2 型糖尿病、高血脂症；初診開立 Respimat 吸入劑',
    meds: ['empagliflozin', 'glimepiride', 'atorvastatin', 'respimat'],
    audience: 'elderly'
  },
  renal_abx: {
    age: 69,
    sex: 'F',
    weight: 48,
    scr: 2.1,
    allergy: '社區型肺炎住院轉門診續用抗生素、糖尿病神經病變疼痛、骨質疏鬆補鈣中',
    meds: ['levofloxacin', 'gabapentin', 'calcium'],
    audience: 'standard'
  }
};

const NARANJO_ITEMS = [
  { q: '1. 先前是否有確切文獻或仿單報告過此藥物不良反應？', scores: [{ label: '是 (+1)', val: 1 }, { label: '否/未知 (0)', val: 0 }], def: 1 },
  { q: '2. 不良反應是否於投予疑似藥物「之後」才發生？', scores: [{ label: '是 (+2)', val: 2 }, { label: '否 (-1)', val: -1 }, { label: '未知 (0)', val: 0 }], def: 2 },
  { q: '3. 停藥或給予拮抗劑後，不良反應是否改善（Dechallenge）？', scores: [{ label: '是 (+1)', val: 1 }, { label: '否/未停藥 (0)', val: 0 }], def: 1 },
  { q: '4. 再次投予該藥時，不良反應是否再度出現（Rechallenge）？', scores: [{ label: '是 (+2)', val: 2 }, { label: '未再投予/未知 (0)', val: 0 }, { label: '否 (-1)', val: -1 }], def: 0 },
  { q: '5. 是否有其他非藥物病因（如原發疾病惡化）可單獨解釋此反應？', scores: [{ label: '無其他原因 (+2)', val: 2 }, { label: '有其他可能 (-1)', val: -1 }, { label: '未知 (0)', val: 0 }], def: 0 },
  { q: '6. 血中藥物濃度或檢驗指標（如 INR / CrCl）是否達毒性或過量範圍？', scores: [{ label: '是 (+1)', val: 1 }, { label: '否/未測 (0)', val: 0 }], def: 1 }
];

const PYTHON_AUTOMATION_CODE = `#!/usr/bin/env python3
"""
藥劑部高警訊藥品異常耗用與近效期自動預警腳本 (Pharmacy Inventory Anomaly & Expiry Radar)
功能：讀取每日/每週調劑耗用 CSV 報表，以移動平均 + Z-score 偵測異常突增請領，並標記 90 天內近效期批號。
"""
import csv
import statistics
from datetime import datetime, date

def analyze_dispensing_log(csv_path: str, z_threshold: float = 2.0, expiry_warn_days: int = 90):
    records = []
    with open(csv_path, mode="r", encoding="utf-8-sig") as f:
        reader = csv.DictReader(f)
        for row in reader:
            records.append(row)

    by_drug = {}
    for r in records:
        by_drug.setdefault(r["drug_code"], []).append(r)

    alerts = []
    today = date(2026, 12, 22)

    for code, rows in by_drug.items():
        qtys = [float(x["daily_qty"]) for x in rows[:-1]]
        latest = rows[-1]
        latest_qty = float(latest["daily_qty"])
        mean_q = statistics.mean(qtys)
        std_q = statistics.stdev(qtys) if len(qtys) > 1 else 1.0
        z_score = (latest_qty - mean_q) / (std_q if std_q > 0 else 1.0)

        exp_date = datetime.strptime(latest["lot_expiry"], "%Y-%m-%d").date()
        days_left = (exp_date - today).days

        if z_score >= z_threshold:
            alerts.append(
                f"[耗用異常突增] {latest['drug_name']} ({code}): 當日耗用 {latest_qty:.0f} "
                f"(歷史均量 {mean_q:.1f}, Z={z_score:.2f}) -> 建議確認安全庫存與處方開立趨勢"
            )
        if days_left <= expiry_warn_days:
            alerts.append(
                f"[近效期預警] {latest['drug_name']} 批號 {latest['lot_no']}: "
                f"剩餘 {days_left} 天到期 ({latest['lot_expiry']}) -> 建議啟動先進先出移撥"
            )
    return alerts
`;

let state = {
  currentScenario: 'afib_ckd',
  meds: [...SCENARIOS.afib_ckd.meds],
  geminiApiKey: ''
};

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

function calculateCrCl() {
  const age = parseFloat(document.getElementById('pt-age').value) || 70;
  const weight = parseFloat(document.getElementById('pt-weight').value) || 60;
  const scr = parseFloat(document.getElementById('pt-scr').value) || 1.0;
  const sex = document.getElementById('pt-sex').value;
  const factor = sex === 'F' ? 0.85 : 1.0;
  const raw = ((140 - age) * weight * factor) / (72 * scr);
  const crcl = Math.max(5, Math.round(raw * 10) / 10);

  document.getElementById('crcl-display').textContent = `${crcl.toFixed(1)} mL/min`;
  document.getElementById('crcl-formula-detail').textContent =
    `[(140 - ${age}) × ${weight}kg${sex === 'F' ? ' × 0.85' : ''}] / (72 × ${scr} mg/dL) = ${crcl.toFixed(1)}`;
  return { age, weight, scr, sex, crcl };
}

function evaluateClinicalAlerts(crcl) {
  const alerts = [];

  // 1. DDI Screening
  for (const rule of DDI_RULES) {
    if (state.meds.includes(rule.pair[0]) && state.meds.includes(rule.pair[1])) {
      alerts.push({
        severity: rule.severity,
        tag: rule.tag,
        title: rule.title,
        detail: `${rule.mechanism} 臨床建議：${rule.action}`
      });
    }
  }

  // 2. Renal Screening
  for (const medId of state.meds) {
    const drug = DRUG_DB[medId];
    if (drug && typeof drug.renalRule === 'function') {
      const res = drug.renalRule(crcl);
      if (res) {
        alerts.push({
          severity: res.severity,
          tag: '腎功能劑量初篩',
          title: res.title,
          detail: res.detail
        });
      }
    }
  }

  return alerts;
}

function renderMedSelector() {
  const sel = document.getElementById('med-selector');
  sel.innerHTML = '';
  Object.values(DRUG_DB).forEach((d) => {
    const opt = document.createElement('option');
    opt.value = d.id;
    opt.textContent = `${d.name} (${d.zhName})`;
    sel.appendChild(opt);
  });
}

function renderMedList() {
  const ul = document.getElementById('med-list');
  ul.innerHTML = '';
  state.meds.forEach((medId) => {
    const d = DRUG_DB[medId];
    if (!d) return;
    const li = document.createElement('li');
    li.className = 'med-item';
    li.innerHTML = `
      <div>
        <div class="med-name">${d.name} ${d.highAlert ? '<span style="color:#9e1c1c;font-size:0.74rem;">[高警訊]</span>' : ''}</div>
        <div class="med-meta">${d.zhName} · ATC: ${d.atc}</div>
      </div>
      <button type="button" class="med-remove" data-remove="${d.id}" title="移除此藥品">移除</button>
    `;
    ul.appendChild(li);
  });

  ul.querySelectorAll('[data-remove]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-remove');
      state.meds = state.meds.filter((m) => m !== id);
      refreshAll();
    });
  });
}

function renderAlerts(alerts) {
  const box = document.getElementById('clinical-alerts-container');
  if (alerts.length === 0) {
    box.innerHTML = `
      <div class="alert-card alert-ok">
        <div class="alert-title">
          <span>目前處方未偵測到高風險交互作用或腎功能劑量禁忌</span>
          <span class="severity-tag">PASS</span>
        </div>
        <div>仍請藥師依病人臨床症狀與檢驗值進行常規調劑覆核與用藥指導。</div>
      </div>
    `;
    return;
  }

  box.innerHTML = alerts
    .map((a) => {
      const cls = a.severity === 'critical' ? 'alert-critical' : 'alert-warning';
      const levelLabel = a.severity === 'critical' ? '高風險需介入' : '建議調整／錯開';
      return `
        <div class="alert-card ${cls}">
          <div class="alert-title">
            <span>${a.title}</span>
            <span class="severity-tag">${a.tag} · ${levelLabel}</span>
          </div>
          <div>${a.detail}</div>
        </div>
      `;
    })
    .join('');
}

function renderHandout(pt, alerts) {
  const mode = document.getElementById('edu-audience').value;
  const sheet = document.getElementById('handout-sheet');
  sheet.classList.toggle('large-font', mode === 'elderly');

  const drugs = state.meds.map((id) => DRUG_DB[id]).filter(Boolean);
  const dateStr = new Date().toISOString().slice(0, 10);

  let title = '個人化安心用藥指導單';
  let subtitle = `衛教日期：${dateStr} ｜ 適用對象：${pt.age} 歲${pt.sex === 'F' ? '女性' : '男性'}（去識別化模擬單）`;
  let greeting = '您好！藥師已為您核對本次處方，請依照下列時間與注意事項按時服藥：';

  if (mode === 'elderly') {
    title = '長輩安心吃藥提醒單（大字清楚版）';
    greeting = '阿公／阿嬤您好：藥師幫您把這次的藥整理好了，字放大讓您看得清楚，請照下面時間吃藥喔！';
  } else if (mode === 'bilingual_id') {
    title = '個人化用藥衛教單｜Panduan Minum Obat Pasien (繁中／印尼語雙語)';
    greeting = '請照護者協助依下列時間給藥並留意警訊｜Mohon bantu pasien minum obat sesuai jadwal & perhatikan tanda bahaya berikut:';
  } else if (mode === 'bilingual_vi') {
    title = '個人化用藥衛教單｜Hướng Dẫn Sử Dụng Thuốc (繁中／越南語雙語)';
    greeting = '請照護者協助依下列時間給藥並留意警訊｜Xin hỗ trợ bệnh nhân uống thuốc đúng giờ và lưu ý các dấu hiệu cảnh báo sau:';
  } else if (mode === 'english') {
    title = 'Personalized Medication Counseling Sheet';
    subtitle = `Date: ${dateStr} | Patient Profile: ${pt.age} y/o ${pt.sex === 'F' ? 'Female' : 'Male'} (Simulated PoC)`;
    greeting = 'Your pharmacist has reviewed your medications. Please follow the dosing schedule and safety precautions below:';
  }

  const rowsHtml = drugs
    .map((d) => {
      if (mode === 'english') {
        return `
          <tr>
            <td><strong>${d.name}</strong></td>
            <td>${d.enRegimen}</td>
            <td>${d.enFood}</td>
            <td>${d.enRedFlags}</td>
          </tr>
        `;
      }
      if (mode === 'bilingual_id') {
        return `
          <tr>
            <td><strong>${d.name}</strong><br/><span style="color:#495d68;">${d.zhName}</span></td>
            <td>${d.regimen}<br/><em style="color:#0d6e6e;">${d.idRegimen}</em></td>
            <td>${d.foodNote}<br/><em style="color:#0d6e6e;">${d.idFood}</em></td>
            <td>${d.redFlags}<br/><em style="color:#9e1c1c;">${d.idRedFlags}</em></td>
          </tr>
        `;
      }
      if (mode === 'bilingual_vi') {
        return `
          <tr>
            <td><strong>${d.name}</strong><br/><span style="color:#495d68;">${d.zhName}</span></td>
            <td>${d.regimen}<br/><em style="color:#0d6e6e;">${d.viRegimen}</em></td>
            <td>${d.foodNote}<br/><em style="color:#0d6e6e;">${d.viFood}</em></td>
            <td>${d.redFlags}<br/><em style="color:#9e1c1c;">${d.viRedFlags}</em></td>
          </tr>
        `;
      }
      return `
        <tr>
          <td><strong>${d.zhName}</strong><br/><span style="font-size:0.85em;color:#495d68;">${d.name}</span></td>
          <td>${d.regimen}</td>
          <td>${d.foodNote}</td>
          <td>${d.redFlags}</td>
        </tr>
      `;
    })
    .join('');

  const headers =
    mode === 'english'
      ? ['Medication', 'How & When to Take', 'Food & Lifestyle Precautions', 'When to Seek Immediate Care']
      : ['藥品名稱', '服藥時間與用法', '飲食禁忌與生活提醒', '需立即回診之警訊症狀'];

  const specialReminder =
    alerts.length > 0
      ? `<div class="handout-section" style="background:#fef8ec;border:1px solid #f3dfb8;padding:0.75rem 0.9rem;border-radius:8px;">
          <h3 style="margin-top:0;color:#8c5308;">${mode === 'english' ? 'Pharmacist Priority Safety Notes' : '藥師特別叮嚀（處方重點提醒）'}</h3>
          <ul style="margin:0;padding-left:1.2rem;">
            ${alerts.map((a) => `<li><strong>${a.title}</strong></li>`).join('')}
          </ul>
        </div>`
      : '';

  const missedDoseText =
    mode === 'english'
      ? 'Missed Dose Rule: Take it as soon as you remember unless it is almost time for your next dose. NEVER double the dose to catch up.'
      : mode === 'bilingual_id'
      ? '忘記服藥原則：想起來時請盡快補服；若已接近下一次服藥時間則跳過，絕對不可一次吃雙倍劑量！ / Jika lupa minum obat: Jangan pernah menggandakan dosis pada jadwal berikutnya.'
      : mode === 'bilingual_vi'
      ? '忘記服藥原則：想起來時請盡快補服；若已接近下一次服藥時間則跳過，絕對不可一次吃雙倍劑量！ / Nếu quên uống thuốc: Tuyệt đối không uống gấp đôi liều vào lần kế tiếp.'
      : '忘記吃藥怎麼辦？想起時若離下次吃藥還有超過一半以上時間，可立即補吃；若已接近下次服藥時間，請跳過這次，下次照原時間吃即可，「絕對不可以一次吃兩倍藥量」！';

  sheet.innerHTML = `
    <div class="handout-header">
      <div>
        <h2>${title}</h2>
        <div style="font-size:0.82rem;color:#495d68;">${subtitle}</div>
      </div>
      <div style="font-size:0.8rem;font-weight:700;color:#0d6e6e;">藥劑部臨床藥事衛教（藥師覆核版）</div>
    </div>
    <p style="margin-top:0;margin-bottom:0.85rem;">${greeting}</p>
    <div style="overflow-x:auto;">
      <table class="handout-table">
        <thead>
          <tr>
            <th>${headers[0]}</th>
            <th>${headers[1]}</th>
            <th>${headers[2]}</th>
            <th>${headers[3]}</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml || '<tr><td colspan="4">請先從左側加入至少一項處方藥品。</td></tr>'}
        </tbody>
      </table>
    </div>
    ${specialReminder}
    <div class="handout-section" style="margin-bottom:0;font-size:0.88em;color:#495d68;">
      <strong>${missedDoseText}</strong>
    </div>
  `;
}

function renderSoap(pt, alerts) {
  const allergy = document.getElementById('pt-allergy').value;
  const medLines = state.meds
    .map((id, i) => {
      const d = DRUG_DB[id];
      return d ? `  ${i + 1}. ${d.name} (${d.zhName}) — ${d.regimen}` : '';
    })
    .join('\n');

  const assessmentLines =
    alerts.length > 0
      ? alerts.map((a, idx) => `  [${idx + 1}] (${a.tag}) ${a.title}\n      說明：${a.detail}`).join('\n')
      : '  [1] 經審核目前處方劑量與病人預估腎功能 (CrCl) 相符，未見顯著高風險交互作用。';

  const planLines =
    alerts.length > 0
      ? `  1. 建議照會開方醫師針對上述 ${alerts.length} 項藥物治療問題 (DRP) 評估劑量調整或替代方案。\n  2. 執行病人／主要照護者個人化用藥指導，重點衛教高警訊出血／低血糖／腎毒性警訊與錯開服藥時間。\n  3. 預計於下次門診或 3–7 天內追蹤相關檢驗值（如 SCr、eGFR、PT/INR 或臨床症狀變化）。`
      : `  1. 依處方完成調劑覆核並提供病人分眾用藥衛教單。\n  2. 持續常規追蹤用藥順從性與慢性病控制指標。`;

  const soap = `[臨床藥事照護 SOAP 紀錄與處方照會草稿]
評估日期：${new Date().toISOString().slice(0, 10)}

S (Subjective 主觀資料)：
  病人病史與過敏背景：${allergy}。執行門診／住院高警訊與多重用藥藥事審核。

O (Objective 客觀資料)：
  生理指標：${pt.age} 歲 ${pt.sex === 'F' ? '女性' : '男性'}，體重 ${pt.weight} kg，SCr ${pt.scr} mg/dL
  腎功能評估：預估 CrCl = ${pt.crcl.toFixed(1)} mL/min (Cockcroft-Gault 公式)
  現行處方藥品：
${medLines || '  （無藥品）'}

A (Assessment 藥事專業評估)：
${assessmentLines}

P (Plan 建議處置計畫)：
${planLines}

—— 藥師簽章：_________________（本草稿由 PharmAI 輔助生成，經執業藥師專業覆核確認）`;

  document.getElementById('soap-output').value = soap;
}

function renderNaranjo() {
  const container = document.getElementById('naranjo-questions');
  container.innerHTML = NARANJO_ITEMS.map((item, idx) => {
    const opts = item.scores
      .map((s) => `<option value="${s.val}" ${s.val === item.def ? 'selected' : ''}>${s.label}</option>`)
      .join('');
    return `
      <div class="naranjo-item">
        <span>${item.q}</span>
        <select data-naranjo-idx="${idx}" aria-label="${item.q}">${opts}</select>
      </div>
    `;
  }).join('');

  container.querySelectorAll('select').forEach((sel) => {
    sel.addEventListener('change', updateNaranjoScore);
  });
  updateNaranjoScore();
}

function updateNaranjoScore() {
  let score = 0;
  document.querySelectorAll('[data-naranjo-idx]').forEach((sel) => {
    score += parseInt(sel.value, 10) || 0;
  });

  let category = '存疑 (Doubtful, ≤0 分)';
  if (score >= 9) category = '確定 (Definite, ≥9 分)';
  else if (score >= 5) category = '極有可能 (Probable, 5–8 分)';
  else if (score >= 1) category = '可能 (Possible, 1–4 分)';

  const badge = document.getElementById('naranjo-score-badge');
  badge.textContent = `目前總分：${score} 分（${category}）`;
  return { score, category };
}

function runPhiRedaction() {
  const raw = document.getElementById('raw-clinical-text').value;
  let count = 0;

  const replaceCount = (str, regex, token) =>
    str.replace(regex, () => {
      count += 1;
      return token;
    });

  let safe = raw;
  // Taiwan National ID / ARC
  safe = replaceCount(safe, /\b[A-Z][1289]\d{8}\b/gi, '[身分證號已遮蔽]');
  // Taiwan Mobile or Landline
  safe = replaceCount(safe, /\b09\d{2}[-\s]?\d{3}[-\s]?\d{3}\b/g, '[電話已遮蔽]');
  // Chart / Medical Record Number (7-10 digits)
  safe = replaceCount(safe, /(?:病歷號[：:\s]*)\d{6,10}/g, '病歷號：[病歷號已遮蔽]');
  // Birthdate YYYY/MM/DD or YYYY-MM-DD
  safe = replaceCount(safe, /\b(19|20)\d{2}[\/\-](0?[1-9]|1[0-2])[\/\-](0?[1-9]|[12]\d|3[01])\b/g, '[生日已遮蔽]');
  // Common Chinese Patient Name Prefix Patterns (病患XXX / 病人XXX / 姓名：XXX)
  safe = replaceCount(safe, /(病患|病人|姓名[：:\s]*)([\u4e00-\u9fa5]{2,4})/g, '$1[姓名已遮蔽]');

  const structuredPrompt = `你是一位協助醫院臨床藥師的專業藥事 AI 助手。以下為已完成去識別化處理的臨床諮詢情境：
"""
${safe}
"""
請依據實證藥學指引，以繁體中文條列回覆：
1. 潛在藥物交互作用或副作用機轉評估
2. 建議藥師向病患／家屬確認之關鍵問題與回診紅旗警訊 (Red Flags)
3. 口語化、溫暖且精準的衛教回覆草稿（供藥師覆核後回覆）`;

  document.getElementById('redacted-prompt-text').value = structuredPrompt;
  document.getElementById('redaction-stats').textContent =
    `本地資安掃描完成：已自動攔截並遮蔽 ${count} 處敏感個人識別資訊（PHI/PII），無任何資料上傳外部伺服器。`;
}

async function polishWithGemini() {
  if (!state.geminiApiKey) {
    document.getElementById('api-modal').classList.add('open');
    showToast('請先填入選配之 Gemini API Key，或直接使用內建實證衛教單');
    return;
  }
  const sheet = document.getElementById('handout-sheet');
  const currentText = sheet.innerText;
  const btn = document.getElementById('btn-llm-polish');
  btn.disabled = true;
  btn.textContent = 'AI 潤飾中...';

  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(state.geminiApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `請在不改變任何藥品劑量、頻次與醫療安全警訊的前提下，將以下藥師用藥衛教內容補充一段約 100 字的「溫暖關懷結語與居家備忘三重點」（純文字，勿包含任何病患姓名）：\n\n${currentText}`
                }
              ]
            }
          ]
        })
      }
    );
    const data = await resp.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error(data?.error?.message || 'API 未回傳內容');

    const noteDiv = document.createElement('div');
    noteDiv.className = 'handout-section';
    noteDiv.style.cssText = 'margin-top:0.9rem;padding:0.8rem 1rem;background:#e6f3f2;border-radius:8px;';
    noteDiv.innerHTML = `<h3 style="margin-top:0;">AI 溫暖關懷衛教結語（Gemini 即時生成 · 待藥師覆核）</h3><div style="white-space:pre-wrap;"></div>`;
    noteDiv.querySelector('div').textContent = text.trim();
    sheet.appendChild(noteDiv);
    showToast('已完成 Gemini AI 衛教語氣潤飾！');
  } catch (err) {
    showToast(`API 呼叫失敗：${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = 'AI 語氣潤飾';
  }
}

function loadScenario(key) {
  const sc = SCENARIOS[key];
  if (!sc) return;
  state.currentScenario = key;
  state.meds = [...sc.meds];

  document.getElementById('pt-age').value = sc.age;
  document.getElementById('pt-sex').value = sc.sex;
  document.getElementById('pt-weight').value = sc.weight;
  document.getElementById('pt-scr').value = sc.scr;
  document.getElementById('pt-allergy').value = sc.allergy;
  document.getElementById('edu-audience').value = sc.audience;

  document.querySelectorAll('.scenario-chip').forEach((chip) => {
    chip.classList.toggle('active', chip.getAttribute('data-scenario') === key);
  });

  refreshAll();
}

function refreshAll() {
  const pt = calculateCrCl();
  renderMedList();
  const alerts = evaluateClinicalAlerts(pt.crcl);
  renderAlerts(alerts);
  renderHandout(pt, alerts);
  renderSoap(pt, alerts);
}

function initApp() {
  renderMedSelector();
  renderNaranjo();
  document.getElementById('python-script-preview').textContent = PYTHON_AUTOMATION_CODE;
  runPhiRedaction();

  // Scenario buttons
  document.querySelectorAll('.scenario-chip').forEach((chip) => {
    chip.addEventListener('click', () => loadScenario(chip.getAttribute('data-scenario')));
  });

  document.getElementById('btn-reset-case').addEventListener('click', () => {
    loadScenario(state.currentScenario);
    showToast('已重設為預設臨床模擬參數');
  });

  // Patient inputs live update
  ['pt-age', 'pt-sex', 'pt-weight', 'pt-scr', 'pt-allergy', 'edu-audience'].forEach((id) => {
    document.getElementById(id).addEventListener('input', refreshAll);
    document.getElementById(id).addEventListener('change', refreshAll);
  });

  // Add medication
  document.getElementById('btn-add-med').addEventListener('click', () => {
    const val = document.getElementById('med-selector').value;
    if (!state.meds.includes(val)) {
      state.meds.push(val);
      refreshAll();
      showToast(`已加入 ${DRUG_DB[val].name}`);
    } else {
      showToast('該藥品已在目前處方清單中');
    }
  });

  // Tabs
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', b === btn ? 'true' : 'false');
      });
      document.querySelectorAll('.tab-pane').forEach((p) => {
        p.classList.toggle('active', p.id === target);
      });
    });
  });

  // Copy & Print actions
  document.getElementById('btn-copy-handout').addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('handout-sheet').innerText);
    showToast('已複製用藥衛教單內容！');
  });

  document.getElementById('btn-print-handout').addEventListener('click', () => {
    window.print();
  });

  document.getElementById('btn-copy-soap').addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('soap-output').value);
    showToast('已複製 SOAP 藥事照會草稿！');
  });

  document.getElementById('btn-append-adr').addEventListener('click', () => {
    const { score, category } = updateNaranjoScore();
    const soapEl = document.getElementById('soap-output');
    soapEl.value += `\n\n[附錄：Naranjo 藥物不良反應因果關係評估]\n  總分：${score} 分 → 判定級距：${category}，建議依院內藥品不良反應通報流程完成線上登錄。`;
    showToast('已將 Naranjo ADR 評估附加至 SOAP 草稿！');
  });

  document.getElementById('raw-clinical-text').addEventListener('input', runPhiRedaction);

  document.getElementById('btn-copy-redacted').addEventListener('click', () => {
    navigator.clipboard.writeText(document.getElementById('redacted-prompt-text').value);
    showToast('已複製去識別化安全 AI Prompt！');
  });

  document.getElementById('btn-copy-python').addEventListener('click', () => {
    navigator.clipboard.writeText(PYTHON_AUTOMATION_CODE);
    showToast('已複製藥庫耗用異常偵測 Python 腳本！');
  });

  document.getElementById('btn-llm-polish').addEventListener('click', polishWithGemini);

  // Modal events
  const modal = document.getElementById('api-modal');
  document.getElementById('btn-open-api-modal').addEventListener('click', () => modal.classList.add('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });

  document.getElementById('btn-save-api').addEventListener('click', () => {
    state.geminiApiKey = document.getElementById('gemini-api-key').value.trim();
    modal.classList.remove('open');
    document.getElementById('engine-status-badge').textContent = state.geminiApiKey
      ? '實證規則引擎 ＋ Gemini API 本地安全模式已就緒'
      : '內建實證規則引擎運作中（零個資外傳）';
    showToast(state.geminiApiKey ? '已暫存 Gemini API Key（僅限本次瀏覽階段）' : '已切換回內建離線實證引擎');
  });

  document.getElementById('btn-clear-api').addEventListener('click', () => {
    state.geminiApiKey = '';
    document.getElementById('gemini-api-key').value = '';
    modal.classList.remove('open');
    document.getElementById('engine-status-badge').textContent = '內建實證規則引擎運作中（零個資外傳）';
    showToast('已清除 API Key');
  });

  loadScenario('afib_ckd');
}

document.addEventListener('DOMContentLoaded', initApp);
