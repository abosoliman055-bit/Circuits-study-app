/* Curated starter course dataset mapped to the 23 extracted Markdown sources. */
window.CircuitsData = {
  examDate: "2026-12-23T10:00:00+02:00",
  examDetails: {
    course: "Electric Circuits (ECE 121 / دوائر كهربية)",
    date: "23/12/2026",
    time: "10:00 AM – 12:00 PM"
  },
  noteCount: 23,
  courseFiles: [
    { path: "extracted_notes/Circuits_Lecture - 7.md", kind: "lecture", lessonId: "superposition-star-delta", topic: "Superposition Theorem; Star–Delta Transformation" },
    { path: "extracted_notes/Circuits_Week10_Lecture-10.md", kind: "lecture", lessonId: "ac-steady-state", topic: "Sinusoidal steady state; impedance; nodal, mesh, Thevenin methods" },
    { path: "extracted_notes/Circuits_Week10_Section8.md", kind: "section", lessonId: "superposition-star-delta", topic: "Superposition Theorem" },
    { path: "extracted_notes/Circuits_Week11_ Section 9.md", kind: "section", lessonId: "ac-waveforms", topic: "AC/DC, sinusoids, phasors and impedance" },
    { path: "extracted_notes/Circuits_Week11_Lecture-11.md", kind: "lecture", lessonId: "ac-power", topic: "Complex power, load impedance and power factor" },
    { path: "extracted_notes/Circuits_Week13_Section_11.md", kind: "section", lessonId: "section-11-figures", topic: "Image-based Section 11; OCR contains no readable text" },
    { path: "extracted_notes/Circuits_Week2_Lecture2.md", kind: "lecture", lessonId: "circuit-fundamentals", topic: "Ohm's Law, Kirchhoff's Laws, dependent sources, power" },
    { path: "extracted_notes/Circuits_Week3_Lecture-3.md", kind: "lecture", lessonId: "nodal-analysis", topic: "Nodal Voltage Analysis" },
    { path: "extracted_notes/Circuits_Week4_Lecture4.md", kind: "lecture", lessonId: "mesh-analysis", topic: "Mesh Current Analysis and circuit power" },
    { path: "extracted_notes/Circuits_Week5_Lecture5.md", kind: "lecture", lessonId: "dependent-source-analysis", topic: "Mesh and nodal analysis with dependent sources" },
    { path: "extracted_notes/Circuits_Week6_Lecture-6.md", kind: "lecture", lessonId: "thevenin-equivalent", topic: "Thevenin analysis with nodal and mesh methods" },
    { path: "extracted_notes/Circuits_Week9_Lecture-9.md", kind: "lecture", lessonId: "ac-waveforms", topic: "Sinusoidal voltage, phasors, sinusoidal steady state" },
    { path: "extracted_notes/Components_and_Wiring.md", kind: "supplement", lessonId: "components-wiring", topic: "Component symbols, units and polarity" },
    { path: "extracted_notes/DOC-20261016-WA0004.md", kind: "section", lessonId: "mesh-analysis", topic: "Section 34 mesh-current exercises" },
    { path: "extracted_notes/DOC-20261030-WA0007 (1).md", kind: "section", lessonId: "thevenin-equivalent", topic: "Section 6 Thevenin's Theorem" },
    { path: "extracted_notes/Electric_Circuits_Section_10 (1).md", kind: "section", lessonId: "ac-steady-state", topic: "AC phasor nodal and mesh analysis" },
    { path: "extracted_notes/Electric_Circuits_Section_5_edited.md", kind: "section", lessonId: "nodal-analysis", topic: "Node-Voltage Method based on KCL" },
    { path: "extracted_notes/Final Circuits  model 1 answer.md", kind: "exam", lessonId: null, topic: "2025 Model 1 final; mesh, nodal, Thevenin, AC load, circuit currents" },
    { path: "extracted_notes/Final Review.md", kind: "exam-review", lessonId: null, topic: "Nodal, mesh, Thevenin, maximum power and RLC review problems" },
    { path: "extracted_notes/Question Bank.md", kind: "question-bank", lessonId: null, topic: "Thirteen grouped figures: nodal, mesh, Thevenin, Star–Delta and related questions" },
    { path: "extracted_notes/sec 1.md", kind: "section", lessonId: "section-1-figures", topic: "Section 1 scanned figures; OCR contains no readable question text" },
    { path: "extracted_notes/Sec 2.md", kind: "section", lessonId: "section-2-figures", topic: "Section 2 scanned figures; OCR contains no readable question text" },
    { path: "extracted_notes/sec 3.md", kind: "section", lessonId: "section-3-nodal", topic: "Nodal-analysis exercises and node-voltage rules" }
  ],
  lectures: [
    {
      id: "circuit-fundamentals", title: "Circuit fundamentals", lecture: "Lecture 2", sourceType: "lecture",
      source: "extracted_notes/Circuits_Week2_Lecture2.md", image: "assets/circuits/Circuits_Week2_Lecture2/embedded/image-001-xref-6.png",
      summary: "Ohm's Law, Kirchhoff's Laws, dependent sources, and the passive sign convention for power.",
      sections: [
        { heading: "Ohm's Law", body: "يربط قانون أوم بين الجهد والتيار والمقاومة. عيّن القطبية واتجاه التيار أولاً، ثم استخدم العلاقة لإيجاد المجهول.", formula: "v = iR" },
        { heading: "Kirchhoff's Laws", body: "قانون التيار KCL يحفظ الشحنة عند العقدة؛ وقانون الجهد KVL يحفظ الطاقة حول أي مسار مغلق. نختار الإشارات والاتجاهات بشكل متسق.", formula: "\\sum i_k = 0, \\qquad \\sum v_k = 0" },
        { heading: "القدرة والعناصر الفعّالة والسلبية", body: "وفق Passive Sign Convention، إذا دخل التيار الطرف الموجب فـ $p=vi$ موجب والعنصر يمتص القدرة. إذا خرج التيار من الطرف الموجب فالقدرة سالبة والعنصر يسلّمها. المصادر قد تكون فعّالة أو سلبية بحسب نقطة التشغيل.", formula: "p = vi = i^2R = \\frac{v^2}{R}" },
        { heading: "Dependent sources", body: "المصدر المعتمد قيمته مرتبطة بمتغير آخر في الدائرة. لا يُحذف عند كتابة معادلات العقد أو الحلقات؛ أضف علاقة المتغير المتحكم به." }
      ],
      example: { title: "Lecture 2 · دائرة القدرة", body: "في المثال المرسوم بالمحاضرة، استخرج النص معادلتي الحلقة والعلاقة بين تيارات الفروع.", steps: ["اكتب KVL: $-100+3I_1+2I_2+40=0$، ومعادلة المصدر: $I_1+5=I_2$.", "بالحل: $I_1=10\\,\\mathrm{A}$ و$I_2=15\\,\\mathrm{A}$. ينتج من معادلة الفرع في الصفحة التالية $V_x=70\\,\\mathrm{V}$.", "بعد مطابقة القطبية والاتجاهات في الرسم، احسب قدرة كل عنصر بـ$p=vi$ وصنّفها ممتصة أو مسلّمة."] }
    },
    {
      id: "nodal-analysis", title: "Nodal voltage analysis", lecture: "Lecture 3 · Section 5 method", sourceType: "lecture",
      source: "extracted_notes/Circuits_Week3_Lecture-3.md · Electric_Circuits_Section_5_edited.md", image: "assets/circuits/Circuits_Week3_Lecture-3/embedded/image-001-xref-6.png",
      summary: "اختيار عقدة مرجعية، كتابة KCL، ثم إيجاد جهود العقد والتيارات والقدرة.",
      sections: [
        { heading: "الفكرة", body: "نختار ground مرجعاً للجهد ونسمّي جهود العقد الأخرى. عند كل عقدة مجهولة نكتب KCL، ونعبّر عن تيار المقاومة بفرق الجهد على قيمتها.", formula: "\\sum_k \\frac{V_n-V_k}{R_{nk}} = I_{\\text{injected}}" },
        { heading: "الخطوات", body: "١) حدّد العقد واختر المرجع. ٢) عيّن الجهود المجهولة. ٣) اكتب KCL باتجاهات معلومة. ٤) أضف علاقة المصدر المعتمد إن وجد. ٥) حل النظام واستخرج المطلوب." },
        { heading: "مصدر جهد موصول بالمرجع", body: "إذا كان مصدر الجهد بين العقدة والمرجع، يحدد جهد العقدة مباشرة بقيمة المصدر مع مراعاة القطبية. المصدر بين عقدتين قد يتطلب supernode." }
      ],
      example: { title: "Section 3 · استخراج جهد عقدة", body: "تطلب مسائل Section 3 إيجاد جهود العقد أو $V_o$ ثم استخدام النتائج لحساب القدرة في مقاومة أو مصدر.", steps: ["سمِّ جهود العقد المجهولة بالنسبة إلى ground كما في الشكل.", "اكتب KCL عند كل عقدة، مستخدماً $i=(V_a-V_b)/R$ لكل مقاومة.", "حل المعادلات ثم احسب $V_o$ والتيار والقدرة المطلوبة من فرق الجهد الفعلي."] }
    },
    {
      id: "mesh-analysis", title: "Mesh current analysis", lecture: "Lecture 4 · Section 34", sourceType: "lecture",
      source: "extracted_notes/Circuits_Week4_Lecture4.md", image: "assets/circuits/Circuits_Week4_Lecture4/embedded/image-001-xref-6.png",
      summary: "حل دوائر المستوي بتيارات الحلقات وKVL، بما فيها الفروع المشتركة.",
      sections: [
        { heading: "طريقة Mesh", body: "عيّن كل mesh مستقل وافترض اتجاهاً لتياره. اكتب KVL حول كل حلقة؛ جهد مقاومة مشتركة يتناسب مع فرق تياري الحلقتين.", formula: "\\left(\\sum R_{\\text{mesh}}\\right)I_m - \\sum R_{\\text{shared}}I_{adj} = V_m" },
        { heading: "مصدر تيار بين حلقتين", body: "إذا كان مصدر التيار مشتركاً بين meshين، كوّن supermesh حولهما واكتب معادلة فرق التيارين من قيمة المصدر واتجاهه." },
        { heading: "إيجاد القدرة", body: "بعد حل التيارات، استخرج تيار الفرع وطبّق $P=I^2R$ على المقاومة. للمصدر استخدم قطبيته واتجاه التيار لتحديد القدرة الممتصة أو المسلّمة." }
      ],
      example: { title: "Lecture 4 · تيار مقاومة", body: "تتضمن المحاضرة مسائل لإيجاد التيار في مقاومة $20\\,\\Omega$ بطرق Mesh/Nodal ومسألة قدرة مقاومة $2\\,\\Omega$.", steps: ["لـMesh: اكتب KVL لكل حلقة واتفق على اتجاهات التيارات.", "للمقاومة المشتركة استخدم $R(I_m-I_n)$ في معادلة الحلقة.", "حل النظام، ثم حدّد تيار المقاومة من تيار الحلقة أو فرق تياري الحلقتين."] }
    },
    {
      id: "dependent-source-analysis", title: "Dependent-source analysis", lecture: "Lecture 5", sourceType: "lecture",
      source: "extracted_notes/Circuits_Week5_Lecture5.md", image: "assets/circuits/Circuits_Week5_Lecture5/embedded/image-001-xref-6.png",
      summary: "دمج معادلة المصدر المتحكم به مع معادلات KCL/KVL في Nodal وMesh.",
      sections: [
        { heading: "مصادر تعتمد على متغير الدائرة", body: "المصدر المعتمد لا يُطفأ ولا يُستبدل عند حل الدائرة. احتفظ برمزه في المعادلات، وعبّر عن قيمة المصدر بدلالة تيار أو جهد التحكم.", formula: "v_s = \\mu v_x \\quad\\text{or}\\quad i_s = g v_x" },
        { heading: "Nodal مع مصدر معتمد", body: "اكتب KCL كما في الطريقة العقدية العادية، ثم أضف معادلة المتغير المتحكم به بجهود العقد. حل المعادلات معاً." },
        { heading: "Mesh مع مصدر معتمد", body: "اكتب KVL لكل mesh، مع إضافة علاقة المصدر المعتمد بتيار أو جهد التحكم. إذا ظهر المصدر بين meshين، عالج القيد بطريقة supermesh مع علاقة التيار." }
      ],
      example: { title: "تتبّع متغير التحكم", body: "في مثال lecture 5 تظهر مصادر متحكم بها في مسائل Mesh وNodal.", steps: ["عرّف متغير التحكم $v_x$ أو $i_x$ حسب الرسم.", "اكتب KCL أو KVL مع إبقاء المصدر المعتمد في الدائرة.", "استبدل قيمة المصدر بتعبيره بدلالة متغير التحكم، ثم حل النظام."] }
    },
    {
      id: "thevenin-equivalent", title: "Thevenin's theorem", lecture: "Lecture 6 · Section 6", sourceType: "lecture",
      source: "extracted_notes/Circuits_Week6_Lecture-6.md", image: "assets/circuits/Circuits_Week6_Lecture-6/embedded/image-001-xref-6.png",
      summary: "استبدل شبكة خطية كما تُرى من طرفي الحمل بمصدر Thevenin ومقاومة على التوالي.",
      sections: [
        { heading: "المكافئ", body: "أزل الحمل وحدّد الطرفين. جهد الدائرة المفتوحة هو $V_{Th}$. المقاومة المكافئة المنظورة من الطرفين هي $R_{Th}$، ثم أعد توصيل الحمل.", formula: "V_{Th}=V_{OC}, \\qquad R_{Th}=\\frac{V_{OC}}{I_{SC}}" },
        { heading: "إيجاد المقاومة", body: "للمصادر المستقلة فقط: عطّل مصدر الجهد بقصر ومصدر التيار بفتح، ثم احسب المقاومة المنظورة من الطرفين. مع مصادر معتمدة، أبقها فعالة واستخدم مصدر اختبار أو نسبة $V_{OC}/I_{SC}$." },
        { heading: "القدرة العظمى", body: "في شبكة مقاومية خطية، تتحقق القدرة العظمى للحمل عندما تساوي مقاومة الحمل مقاومة Thevenin.", formula: "R_L=R_{Th}, \\qquad P_{max}=\\frac{V_{Th}^2}{4R_{Th}}" }
      ],
      example: { title: "فحص الحمل بعد Thevenin", body: "المعادلات بعد الاختزال أبسط من الشبكة الأصلية.", steps: ["أوجد $V_{Th}$ عبر الطرفين والحمل مفصول.", "أوجد $R_{Th}$ بالطريقة المناسبة لنوع المصادر.", "أعد الحمل: $I_L=V_{Th}/(R_{Th}+R_L)$، ثم قارن $R_L$ بـ$R_{Th}$ لمسألة القدرة العظمى."] }
    },
    {
      id: "superposition-star-delta", title: "Superposition & Star–Delta", lecture: "Lecture 7 · Section 8", sourceType: "lecture",
      source: "extracted_notes/Circuits_Lecture - 7.md", image: "assets/circuits/Circuits_Lecture - 7/embedded/image-001-xref-6.png",
      summary: "حل تأثير المصادر المستقلة كلٌّ على حدة، وتحويل شبكات المقاومات بين Y وΔ.",
      sections: [
        { heading: "Superposition Theorem", body: "احسب مساهمة كل مصدر مستقل منفرداً ثم اجمع الجهود أو التيارات المطلوبة جبرياً. عند تفعيل مصدر واحد، استبدل مصادر الجهد المستقلة الأخرى بقصر ومصادر التيار المستقلة بفتح. لا تُطفأ المصادر المعتمدة.", formula: "x = \\sum_{k=1}^{N} x_k" },
        { heading: "مهم: القدرة", body: "لا تطبّق التراكب مباشرة على القدرة؛ احسب الجهد أو التيار الكلي أولاً، ثم احسب القدرة منه." },
        { heading: "Delta إلى Star", body: "كل مقاومة في Y تساوي حاصل ضرب مقاومتي Δ المجاورتين للعقدة مقسوماً على مجموع مقاومات Δ.", formula: "R_A=\\frac{R_{AB}R_{CA}}{R_{AB}+R_{BC}+R_{CA}}" },
        { heading: "Star إلى Delta", body: "كل مقاومة Δ تساوي مجموع جداءات أزواج مقاومات Y مقسوماً على مقاومة Y المقابلة للضلع.", formula: "R_{AB}=R_A+R_B+\\frac{R_AR_B}{R_C}" }
      ],
      example: { title: "تطبيق التحويل", body: "يعرض Lecture 7 تحويل Star–Delta ومسائل لإيجاد تيارات المقاومات.", steps: ["سمِّ مقاومات الشبكة وأطرافها كما في شكل السؤال.", "اختر الاتجاه الصحيح للتحويل واستخدم مجموع المقاومات في المقام.", "استبدل الشبكة المكافئة ثم أوجد التيار المطلوب باستخدام KCL/KVL أو اختزال المقاومات."] }
    },
    {
      id: "ac-waveforms", title: "Sinusoids & phasors", lecture: "Lecture 9 · Section 9", sourceType: "lecture",
      source: "extracted_notes/Circuits_Week9_Lecture-9.md", image: "assets/circuits/Circuits_Week9_Lecture-9/embedded/image-001-xref-6.png",
      summary: "تمثيل الإشارات الجيبية بالسعة والتردد والطور، والتحويل إلى Phasors.",
      sections: [
        { heading: "مقادير الجيب", body: "توصف الإشارة الجيبية بالسعة العظمى، والتردد الزاوي، والطور. التردد هو مقلوب الفترة، والتردد الزاوي يساوي $2\\pi f$.", formula: "v(t)=V_m\\cos(\\omega t+\\phi), \\quad \\omega=2\\pi f, \\quad T=\\frac{1}{f}" },
        { heading: "الطور والتقدّم والتأخّر", body: "الطور الموجب يزيح الموجة إلى اليسار (leading) والسالب يزيحها إلى اليمين (lagging). وحّد صيغة sine/cosine قبل مقارنة الزوايا." },
        { heading: "Phasor", body: "في الحالة الجيبية المستقرة نمثّل السعة والطور بكمية مركّبة، ونستبدل الاشتقاق والانتقال الزمني بعلاقات ممانعة جبرية.", formula: "V=V_m\\angle\\phi \\;\\text{(peak)} \\quad\\text{or}\\quad V=V_{rms}\\angle\\phi" },
        { heading: "المفاعلة", body: "يتحول عنصر L/C إلى ممانعة تعتمد على التردد. في مسائل المجال الزمني، احسب الجهد والتيار من قانون العنصر واتجاه المرجع." }
      ],
      example: { title: "Lecture 9 · تردد وطور", body: "الإشارة المعطاة: $v=12\\cos(60t+45^\\circ)$ على محث $0.1\\,\\mathrm{H}$.", steps: ["من الإشارة: $V_m=12\\,\\mathrm{V}$، و$\\omega=60\\,\\mathrm{rad/s}$، و$\\phi=45^\\circ$.", "التردد $f=\\omega/(2\\pi)$، والفترة $T=1/f$.", "للمحث $X_L=\\omega L=6\\,\\Omega$، ويُحسب تيار الفيزور من $I=V/(j\\omega L)$ مع الحفاظ على مرجع الطور."] }
    },
    {
      id: "ac-steady-state", title: "AC steady-state analysis", lecture: "Lecture 10 · Section 10", sourceType: "lecture",
      source: "extracted_notes/Circuits_Week10_Lecture-10.md", image: "assets/circuits/Circuits_Week10_Lecture-10/embedded/image-001-xref-6.png",
      summary: "استخدم الممانعات والفيزورات لحل دوائر AC بطرق Nodal وMesh وThevenin.",
      sections: [
        { heading: "ممانعات العناصر", body: "المقاومة حقيقية، والمحث والمكثف يضيفان مفاعلة مركبة. استخدم قيمة $\\omega$ المعطاة في الدائرة.", formula: "Z_R=R, \\qquad Z_L=j\\omega L, \\qquad Z_C=\\frac{1}{j\\omega C}" },
        { heading: "Nodal وMesh في AC", body: "تعمل معادلات KCL/KVL نفسها في مجال الفيزورات، لكن استبدل $R$ بممانعة $Z$. التيارات والجهود أعداد مركبة، لذا حافظ على الطور." },
        { heading: "ممانعة الدخل", body: "اختزل الممانعات المتسلسلة والمتوازية من طرفي الدخل. احسب الجزء الحقيقي والمفاعلة من $Z=R+jX$ عند الحاجة." },
        { heading: "Thevenin في AC", body: "يمكن تكوين مكافئ Thevenin بالفيزورات؛ استخدم ممانعة Thevenin المركبة $Z_{Th}$ بدلاً من مقاومة DC." }
      ],
      example: { title: "Lecture 10 · تيار محث", body: "تتضمن المحاضرة مسائل لإيجاد ممانعة الدخل وتيار المحث باستخدام Mesh أو Nodal أو Thevenin.", steps: ["حوّل كل عنصر إلى ممانعته عند التردد المعطى.", "اكتب معادلات الفيزور بالطريقة المطلوبة، مع متغيرات مركبة.", "حل التيار المطلوب، ثم تحقّق من المقدار والزاوية ووحدات الممانعة."] }
    },
    {
      id: "ac-power", title: "AC power & power factor", lecture: "Lecture 11 · Model Exam", sourceType: "lecture",
      source: "extracted_notes/Circuits_Week11_Lecture-11.md", image: "assets/circuits/Circuits_Week11_Lecture-11/embedded/image-001-xref-6.png",
      summary: "احسب القدرة الفعالة والمتفاعلة والظاهرية والقدرة المركبة من RMS والـpower factor.",
      sections: [
        { heading: "Complex power", body: "باستخدام قيم RMS، القدرة المركبة هي حاصل ضرب فيزور الجهد في مرافق فيزور التيار. الجزء الحقيقي قدرة فعالة والخيالي قدرة متفاعلة.", formula: "S=P+jQ=VI^*=|S|\\angle\\phi" },
        { heading: "Power factor", body: "عامل القدرة $pf=P/|S|=\\cos\\phi$. تيار lagging يعني حملاً ذا مفاعلة حثية (عادةً $Q>0$ باصطلاح الحمل)، وleading يعني سعوي.", formula: "|S|=\\frac{P}{pf}, \\qquad Q=P\\tan\\phi" },
        { heading: "قيمة RMS والتيار", body: "للحمل أحادي الطور $|S|=V_{rms}I_{rms}$. استخدم RMS مع معادلات القدرة ولا تخلطها مع قيمة القمة." },
        { heading: "تحقق توازن القدرة", body: "مجموع القدرة المركبة التي تسلّمها المصادر يساوي مجموع ما تمتصه الأحمال (مع اصطلاح الإشارة المختار)." }
      ],
      example: { title: "Model 1 · حمل عند 240 V", body: "حمل أحادي الطور يعمل عند $240\\,\\mathrm{V_{rms}}$، يمتص $8\\,\\mathrm{kW}$ عند عامل قدرة متأخر $0.8$.", steps: ["$|S|=P/pf=8/0.8=10\\,\\mathrm{kVA}$.", "زاوية الطور $\\phi=\\cos^{-1}(0.8)=36.87^\\circ$؛ إذن $Q=P\\tan\\phi=6\\,\\mathrm{kVAR}$ (lagging).", "$I=|S|/V=10000/240=41.67\\,\\mathrm{A_{rms}}$.", "للممانعة: $|Z|=V/I=5.76\\,\\Omega$ وزاويتها $+36.87^\\circ$ وفق اصطلاح الحمل."] }
    },
    {
      id: "components-wiring", title: "Components & wiring reference", lecture: "Supplement · Components and Wiring", sourceType: "section",
      source: "extracted_notes/Components_and_Wiring.md", image: "assets/circuits/Components_and_Wiring/pages/page-001.png",
      summary: "مراجعة سريعة لرموز العناصر ووحداتها والقطبية قبل قراءة الدائرة أو تركيبها.",
      sections: [
        { heading: "العناصر ووحداتها", body: "المقاومة $R$ بوحدة الأوم، المحث $L$ بالهنري، والمكثف $C$ بالفاراد. في AC تظهر الممانعات من نفس النوع بوحدة الأوم.", formula: "Z_R=R, \\qquad Z_L=j\\omega L, \\qquad Z_C=\\frac{1}{j\\omega C}" },
        { heading: "تمييز القطبية", body: "المقاومة والمحث والمكثف السيراميكي غير قطبية عادةً. المكثف الإلكتروليتي قطبي؛ تحقق من العلامة والطرف الطويل وفق المخطط." },
        { heading: "LED والتوصيل", body: "توضح الورقة أن LED يحتاج مقاومة على التوالي، وأن تصنيف جهد المكثف يجب ألا يقل عن جهد التغذية. راجع رمز العنصر واتجاهه قبل التوصيل." }
      ],
      example: { title: "قراءة رمز العنصر", body: "استخدم صفحات الملخص المصورة لمطابقة العنصر الفعلي بالرمز واتجاه قطبيته.", steps: ["حدّد نوع العنصر من الرمز والمرجع R/L/C.", "تحقق من الوحدة أو قطبية الطرف إذا كان العنصر مستقطباً.", "تأكد من وجود مقاومة series مع LED ومن ملاءمة تصنيف جهد المكثف."] }
    },
    {
      id: "section-1-figures", title: "Section 1 · Diagram practice", lecture: "Section 1 · scanned source", sourceType: "section",
      source: "extracted_notes/sec 1.md", image: "assets/circuits/sec 1/pages/page-001.png",
      summary: "الملف الأصلي ممسوح ضوئياً ولم يتعرف OCR على نص المسألة؛ استخدم الرسم الأصلي لتحديد المعطيات.",
      sections: [
        { heading: "قراءة الرسم قبل الحل", body: "النص المستخرج لا يكشف موضوع المسألة أو قيمها بأمانة. افتح الرسم المرفق وحدّد العقد والفروع والمصادر والاتجاهات قبل اختيار KCL أو KVL." },
        { heading: "قالب الحل", body: "اكتب المعطيات والوحدات، عرّف المجهولات، واختر مرجعاً للجهد واتجاهات للتيار. بعد ذلك طبّق قانون الدائرة الموافق للرموز الموجودة في الرسم." }
      ],
      example: { title: "Worked method · قراءة Section 1", body: "تُترك القيم والمطلوبات للرسم الأصلي لأن النص غير قابل للاستخراج.", steps: ["افتح صورة صفحة Section 1 وتأكد من كل قيمة وقطبية.", "سجّل المطلوب كما يظهر في الرسم، ثم عيّن اتجاهات مرجعية.", "اكتب معادلات KCL/KVL المناسبة وتحقق من الوحدات وتوازن القدرة."] }
    },
    {
      id: "section-2-figures", title: "Section 2 · Diagram practice", lecture: "Section 2 · scanned source", sourceType: "section",
      source: "extracted_notes/Sec 2.md", image: "assets/circuits/Sec 2/embedded/image-001-xref-11.png",
      summary: "ملف Section 2 قائم على الأشكال مع نص OCR محدود؛ راجع الصورة لتحديد المطلوب والقيم.",
      sections: [
        { heading: "استخراج المعلومات", body: "لا تُستنتج قيم أو موضوع غير مقروء من OCR. استخدم صور صفحات الملف لتسجيل أسماء العقد والعناصر وقيم المصادر والمطلوب." },
        { heading: "اختيار المنهج", body: "إذا كان المطلوب جهود عقد، استخدم Nodal/KCL. إذا كان المطلوب تيارات الحلقات، استخدم Mesh/KVL. احسب القدرة بعد إيجاد المتغيرات المطلوبة." }
      ],
      example: { title: "Worked method · قراءة Section 2", body: "ابدأ من الرسم الفعلي لأن وصفه النصي غير مكتمل.", steps: ["اقرأ التوصيلات والقطبيات من الصورة.", "حدّد المتغير المطلوب والطريقة المناسبة من مفاهيم المحاضرات.", "تحقق من الإشارات واتزان القدرة قبل اعتماد النتيجة."] }
    },
    {
      id: "section-3-nodal", title: "Section 3 · Nodal exercises", lecture: "Section 3", sourceType: "section",
      source: "extracted_notes/sec 3.md", image: "assets/circuits/sec 3/embedded/image-001-xref-17.png",
      summary: "تمارين Section 3 تطلب جهود العقد و$V_o$ وقدرة المقاومة أو المصادر باستخدام Nodal.",
      sections: [
        { heading: "قواعد مصدر الجهد", body: "إذا اتصل مصدر جهد بين العقدة والمرجع، يساوي جهد العقدة قيمة المصدر بإشارة القطبية." },
        { heading: "مطلوبات التمارين", body: "تشمل الورقة إيجاد node voltages، وإيجاد $V_1,V_2$، وإيجاد $V_o$ ثم القدرة المستهلكة في مقاومة $4\\,\\Omega$، ومسألة قدرة المصادر.", formula: "i_{ab}=\\frac{V_a-V_b}{R_{ab}}" }
      ],
      example: { title: "Ex 4 · جهد وقدرة", body: "المطلوب في Ex 4 هو إيجاد $V_o$ بالدائرة ثم القدرة المستهلكة في مقاومة $4\\,\\Omega$.", steps: ["اكتب KCL لكل عقدة مجهولة باستخدام فروق الجهود على المقاومات.", "حل النظام لإيجاد $V_o$ والجهد على مقاومة $4\\,\\Omega$.", "احسب القدرة المستهلكة من $P=V_R^2/4$ أو $I_R^2(4)$."] }
    },
    {
      id: "ac-section-11-figures", title: "Section 11 · Image-based practice", lecture: "Section 11 · scanned source", sourceType: "section",
      source: "extracted_notes/Circuits_Week13_Section_11.md", image: "assets/circuits/Circuits_Week13_Section_11/embedded/image-001-xref-4.png",
      summary: "الـOCR لا يحتوي نصاً قابلاً للقراءة لهذا الملف؛ استخدم صفحات Section 11 المصورة للتحقق من موضوع المسائل.",
      sections: [
        { heading: "Source note", body: "الصفحات المستخرجة في هذا الملف صور فقط. لا تُعرض هنا معادلات أو إجابات مفترضة؛ افتح الشكل المرجعي وحدّد المطلوب من المصدر." },
        { heading: "طريقة المراجعة", body: "استخرج الرموز والوحدات والاتجاهات من الرسم، ثم اربط السؤال بالطريقة المناسبة من موضوعات Nodal, Mesh, Thevenin أو AC بعد التحقق من مضمونه." }
      ],
      example: { title: "Worked method · الرجوع للمصدر", body: "لا توجد صياغة نصية قابلة للتحقق في نسخة OCR.", steps: ["اقرأ صفحة المسألة من الصورة الأصلية.", "اكتب المطلوب كما هو والقيم مع الوحدات.", "حل بالمنهج الظاهر في السؤال، ثم راجع الإشارات والنتيجة."] }
    }
  ],
  practiceTabs: [
    { id: "lectures", label: "Lectures", sublabel: "Lecture PDFs" },
    { id: "sections", label: "Sections", sublabel: "Section PDFs" },
    { id: "bank", label: "Question Bank", sublabel: "Question Bank.pdf" },
    { id: "exams", label: "Past Exams", sublabel: "Finals & reviews" }
  ],
  questions: {
    lectures: [
      {
        id: "lecture2-power", title: "Power delivered or absorbed by each element", topic: "Lecture 2 · Ohm's Law and power", source: "Circuits_Week2_Lecture2.md · Pages 6–8",
        prompt: "For the circuit shown, find the power delivered or absorbed by each element. Use the indicated voltage polarities and current directions.",
        required: ["Find the mesh currents shown in the diagram.", "Find the indicated branch voltage.", "Calculate and classify each element's power."],
        image: "assets/practice/question-only/Circuits_Week2_Lecture2_page-006_question.png",
        solution: ["The extracted equations are $-100+3I_1+2I_2+40=0$ and $I_1+5=I_2$.", "Solving gives $I_1=10\\,\\mathrm{A}$ and $I_2=15\\,\\mathrm{A}$; the following page gives $V_x=70\\,\\mathrm{V}$.", "Use the diagram's polarity and current references with $p=vi$. Positive power is absorbed; negative power is delivered."]
      },
      {
        id: "lecture2-dependent-power", title: "Power with a dependent source", topic: "Lecture 2 · Dependent sources", source: "Circuits_Week2_Lecture2.md · Page 11",
        prompt: "For the circuit with the 45 A source and dependent voltage source, find the power delivered or absorbed by each element.",
        required: ["Find the controlling current $i_x$.", "Find the dependent-source voltage and the resistor currents.", "Classify each element's power using the indicated polarities."],
        image: "assets/practice/question-only/Circuits_Week2_Lecture2_page-011_question.png",
        solution: ["From the right-loop KVL, $i_x=15\\,\\mathrm{A}$ and the voltage across the current source is $90\\,\\mathrm{V}$.", "The dependent source voltage is $2i_x=30\\,\\mathrm{V}$; use Ohm's Law to find the resistor currents.", "The extracted power table reports a total of $4050\\,\\mathrm{W}$ delivered and absorbed. Apply the pictured signs to each element."]
      },
      {
        id: "lecture2-power-network", title: "Power in a multi-source network", topic: "Lecture 2 · Power and PSC", source: "Circuits_Week2_Lecture2.md · Page 14",
        prompt: "For the shown multi-source circuit, find the power delivered or absorbed by every element.",
        required: ["Solve the node and branch currents.", "Find each element voltage with the marked polarity.", "Calculate and classify the element powers."],
        image: "assets/practice/question-only/Circuits_Week2_Lecture2_page-014_question.png",
        solution: ["Use KCL at the labeled nodes to find the indicated branch currents.", "Apply KVL and Ohm's Law to determine each resistor and source voltage.", "For each element use $p=vi$ with the passive sign convention, then verify that total power balances."]
      },
      {
        id: "lecture3-power-1", title: "Nodal analysis and element power · Exercise 1", topic: "Lecture 3 · Nodal Analysis", source: "Circuits_Week3_Lecture-3.md · Page 2",
        prompt: "Use Nodal Analysis to find the power delivered or absorbed by each element in the first lecture circuit.",
        required: ["Determine all unknown node voltages.", "Calculate the branch currents.", "Find and classify each element's power."],
        image: "assets/circuits/Circuits_Week3_Lecture-3/pages/page-002.png",
        solution: ["Choose the reference node and write KCL at the three unknown nodes.", "Solve the nodal equations and use branch voltage differences to find currents.", "Apply $p=vi$ under the shown polarity/current references and check total power balance."]
      },
      {
        id: "lecture3-power-2", title: "Nodal analysis and element power · Exercise 2", topic: "Lecture 3 · Nodal Analysis", source: "Circuits_Week3_Lecture-3.md · Page 5",
        prompt: "Use Nodal Analysis to find the power delivered or absorbed by each element in the second lecture circuit.",
        required: ["Use the voltage-source constraints and the reference node.", "Find the unknown node voltage(s) and branch currents.", "Classify the power of each source and resistor."],
        image: "assets/circuits/Circuits_Week3_Lecture-3/pages/page-005.png",
        solution: ["Set the fixed node voltages from the grounded voltage sources.", "Write KCL at the remaining node and calculate all branch currents.", "Use the indicated references for signed power; verify that delivered and absorbed power totals agree."]
      },
      {
        id: "lecture3-nodal", title: "Find the current through a 20 Ω resistor", topic: "Lecture 3 · Nodal Voltage Analysis", source: "Circuits_Week3_Lecture-3.md",
        prompt: "Use Nodal Voltage Analysis for the circuit shown in the lecture note and find the current through the indicated $20\\,\\Omega$ resistor.",
        required: ["Choose the reference node.", "Write KCL at each unknown node.", "Calculate the $20\\,\\Omega$ branch current."],
        image: "assets/circuits/Circuits_Week3_Lecture-3/pages/page-008.png",
        solution: ["Assign node voltages relative to the selected reference.", "Write KCL at the non-reference nodes using $i=(V_a-V_b)/R$.", "Use the solved voltage difference across the $20\\,\\Omega$ resistor: $I_{20}=V_{20}/20$. Read branch polarity from the diagram."]
      },
      {
        id: "lecture4-power-elements", title: "Mesh analysis and element power", topic: "Lecture 4 · Mesh Analysis", source: "Circuits_Week4_Lecture4.md · Page 3",
        prompt: "For the three-mesh circuit, find the power delivered or absorbed by each element.",
        required: ["Write KVL equations for the independent meshes.", "Solve for the three mesh currents.", "Find each element's signed power and check conservation."],
        image: "assets/circuits/Circuits_Week4_Lecture4/pages/page-003.png",
        solution: ["Write one KVL equation per mesh, accounting for shared-resistor current differences.", "Solve the simultaneous equations and derive each branch current.", "Use the marked polarities and $p=vi$; verify the algebraic sum of element powers is zero."]
      },
      {
        id: "lecture4-nodal-20", title: "Nodal current through the 20 Ω load", topic: "Lecture 4 · Nodal Analysis", source: "Circuits_Week4_Lecture4.md · Page 6",
        prompt: "Use Nodal Analysis to find the current through the indicated $20\\,\\Omega$ resistor.",
        required: ["Choose a reference node and label the unknown node voltages.", "Write KCL at the non-reference nodes.", "Calculate the current through the $20\\,\\Omega$ load."],
        image: "assets/circuits/Circuits_Week4_Lecture4/pages/page-006.png",
        solution: ["Set up the node equations from the source and resistor connections.", "Solve the simultaneous equations for the voltage across the load.", "Use $I_{20}=V_{20}/20\\,\\Omega$ with the direction shown."]
      },
      {
        id: "lecture4-mesh-20", title: "Mesh current through the 20 Ω load", topic: "Lecture 4 · Mesh Analysis", source: "Circuits_Week4_Lecture4.md · Page 13",
        prompt: "Use Mesh Analysis to find the current through the same indicated $20\\,\\Omega$ resistor.",
        required: ["Define mesh currents and apply KVL.", "Include the current-source constraint.", "Find the load current from the mesh currents."],
        image: "assets/circuits/Circuits_Week4_Lecture4/pages/page-013.png",
        solution: ["Write KVL for the independent loops and use the source constraint for the third mesh.", "Solve for the mesh currents.", "Map the load branch current to the relevant mesh-current difference and check its reference direction."]
      },
      {
        id: "lecture4-mesh", title: "Mesh current and resistor power", topic: "Lecture 4 · Mesh Analysis", source: "Circuits_Week4_Lecture4.md · Page 16",
        prompt: "Use Mesh Analysis to find the power dissipated in the $2\\,\\Omega$ resistor shown in the lecture circuit.",
        required: ["Define one mesh current for each independent loop.", "Solve the mesh equations.", "Find the resistor current and its dissipated power."],
        image: "assets/circuits/Circuits_Week4_Lecture4/pages/page-016.png",
        solution: ["Write KVL around each independent loop, retaining the shared-resistor current difference.", "Solve simultaneously for mesh currents.", "Determine the current in the $2\\,\\Omega$ resistor and compute $P=I_R^2(2)$. The scan's diagram supplies its actual connections and source values."]
      },
      {
        id: "lecture5-nodal-dependent-1", title: "Dependent-source power by Nodal Analysis", topic: "Lecture 5 · Nodal Analysis", source: "Circuits_Week5_Lecture5.md · Page 2",
        prompt: "Use Nodal Analysis for the first dependent-source circuit and find the power delivered or absorbed by every element.",
        required: ["Define the controlling variable and dependent-source relation.", "Write KCL at the unknown nodes.", "Find the element powers and classify each source."],
        image: "assets/circuits/Circuits_Week5_Lecture5/pages/page-002.png",
        solution: ["Keep the dependent source active and express its value using the controlling variable.", "Use the source constraints with KCL to solve the node voltages.", "Calculate branch currents and signed powers using the passive sign convention."]
      },
      {
        id: "lecture5-mesh-dependent-1", title: "Dependent-source power by Mesh Analysis", topic: "Lecture 5 · Mesh Analysis", source: "Circuits_Week5_Lecture5.md · Page 6",
        prompt: "Use Mesh Analysis for the first dependent-source circuit and find the power delivered or absorbed by every element.",
        required: ["Define mesh currents and the controlling current.", "Write KVL and the dependent-source constraint.", "Calculate and classify the element powers."],
        image: "assets/circuits/Circuits_Week5_Lecture5/pages/page-006.png",
        solution: ["Keep the dependent source active and relate its controlling variable to the mesh currents.", "Write KVL for each independent mesh and solve the resulting equations.", "Use branch currents, element voltages, and the passive sign convention to determine power."]
      },
      {
        id: "lecture5-nodal-dependent-2", title: "Dependent-source network by Nodal Analysis", topic: "Lecture 5 · Nodal Analysis", source: "Circuits_Week5_Lecture5.md · Page 9",
        prompt: "For the second dependent-source circuit, use Nodal Analysis to find the power delivered or absorbed by each element.",
        required: ["Set the reference node and identify the dependent-source control variable.", "Write KCL including the source constraints.", "Calculate signed power for every element."],
        image: "assets/circuits/Circuits_Week5_Lecture5/pages/page-009.png",
        solution: ["Write the node equations using the shown independent sources and dependent-source relation.", "Solve the equations for node voltages, then calculate branch currents.", "Use $p=vi$ with the displayed references to classify each element."]
      },
      {
        id: "lecture5-mesh-dependent-2", title: "Dependent-source network by Mesh Analysis", topic: "Lecture 5 · Mesh Analysis", source: "Circuits_Week5_Lecture5.md · Page 12",
        prompt: "For the second dependent-source circuit, use Mesh Analysis to find the power delivered or absorbed by each element.",
        required: ["Define consistent mesh currents.", "Write KVL and the dependent-source control equation.", "Find the element powers and verify power balance."],
        image: "assets/circuits/Circuits_Week5_Lecture5/pages/page-012.png",
        solution: ["Write KVL around each independent mesh and include the dependent-source equation.", "Solve the simultaneous equations for the mesh currents.", "Calculate each element's signed power and verify that supplied and absorbed powers balance."]
      },
      {
        id: "lecture6-thevenin", title: "Thevenin current through a resistor", topic: "Lecture 6 · Thevenin Analysis", source: "Circuits_Week6_Lecture-6.md",
        prompt: "Use Thevenin's theorem to find the current through the indicated $2\\,\\Omega$ resistor in the lecture circuit.",
        required: ["Identify the load terminals and remove the load.", "Find $V_{Th}$ and $R_{Th}$.", "Reconnect the load and calculate its current."],
        image: "assets/circuits/Circuits_Week6_Lecture-6/pages/page-002.png",
        solution: ["Remove the $2\\,\\Omega$ load and calculate the open-circuit voltage across its terminals.", "Find the equivalent resistance at those terminals, retaining any dependent source or using a test source as required.", "Reconnect the load: $I_L=V_{Th}/(R_{Th}+2\\,\\Omega)$, with direction set by the selected polarity."]
      },
      {
        id: "lecture6-thevenin-20", title: "Thevenin current through the 20 Ω load", topic: "Lecture 6 · Thevenin Analysis", source: "Circuits_Week6_Lecture-6.md · Page 9",
        prompt: "Use Thevenin's theorem to find the current through the indicated $20\\,\\Omega$ resistor.",
        required: ["Remove the load and find the open-circuit terminal voltage.", "Determine the Thevenin resistance seen by the load.", "Reconnect the $20\\,\\Omega$ load and calculate its current."],
        image: "assets/circuits/Circuits_Week6_Lecture-6/pages/page-009.png",
        solution: ["Find $V_{Th}$ across the load terminals with the load removed.", "Deactivate independent sources and calculate $R_{Th}$ at the terminals.", "Use $I_{20}=V_{Th}/(R_{Th}+20\\,\\Omega)$ with the indicated direction."]
      },
      {
        id: "lecture7-superposition", title: "Current in each resistor using Superposition", topic: "Lecture 7 · Superposition", source: "Circuits_Lecture - 7.md · Page 10",
        prompt: "For the 360 V resistor network, find the current in each resistor using Superposition.",
        required: ["Consider each independent source separately.", "Deactivate other independent voltage/current sources correctly.", "Add each resistor's current contributions algebraically."],
        image: "assets/practice/question-only/Circuits_Lecture-7_page-010_circuit.png",
        solution: ["For each independent-source contribution, replace other ideal voltage sources with shorts and ideal current sources with opens.", "Solve the resulting resistor network for each branch current.", "Add the signed current contributions. Do not superpose power; calculate it only after finding total voltage or current."]
      },
      {
        id: "lecture9-inductor", title: "Sinusoid applied to an inductor", topic: "Lecture 9 · Sinusoidal Voltage", source: "Circuits_Week9_Lecture-9.md",
        prompt: "The voltage $v=12\\cos(60t+45^\\circ)$ is applied to a $0.1\\,\\mathrm{H}$ inductor. Find its current using the reference convention in the source.",
        required: ["Identify amplitude, phase, and angular frequency.", "Find inductive reactance.", "Determine current magnitude and phase."],
        image: null,
        solution: ["The voltage phasor is $12\\angle45^\\circ$ V peak and $\\omega=60\\,\\mathrm{rad/s}$.", "$X_L=\\omega L=60(0.1)=6\\,\\Omega$.", "$I=V/(jX_L)=2\\angle(-45^\\circ)$ A peak; the inductor current lags voltage by $90^\\circ$. Convert peak to RMS only if requested."]
      },
      {
        id: "lecture9-capacitor", title: "Sinusoid applied to a capacitor", topic: "Lecture 9 · Capacitive Reactance", source: "Circuits_Week9_Lecture-9.md · Page 9",
        prompt: "The voltage $v=25\\sin(100t-15^\\circ)$ is applied to a $50\\,\\mu\\mathrm{F}$ capacitor. Find its steady-state current.",
        required: ["Find the capacitor reactance at $\\omega=100\\,\\mathrm{rad/s}$.", "Convert the source to a phasor using the given sine reference.", "Find the current magnitude, phase, and time-domain form."],
        image: null,
        solution: ["$X_C=1/(\\omega C)=1/(100\\cdot50\\,\\mu\\mathrm{F})=200\\,\\Omega$.", "Using the source's sine-reference phasor, $I=V/(-jX_C)=0.125\\angle75^\\circ\\,\\mathrm{A}$.", "Thus $i(t)=0.125\\sin(100t+75^\\circ)\\,\\mathrm{A}$."]
      },
      {
        id: "lecture9-rc-current", title: "Find the current in an RC circuit", topic: "Lecture 9 · AC Impedance", source: "Circuits_Week9_Lecture-9.md · Page 10",
        prompt: "For the shown series RC circuit, find $i(t)$ from the source and element values in the lecture figure.",
        required: ["Determine $X_C$ and the total complex impedance.", "Find the current phasor from the source voltage.", "Convert the current back to the time domain."],
        image: "assets/practice/question-only/Circuits_Week9_Lecture-9_page-010_question.png",
        solution: ["At the stated $\\omega=4\\,\\mathrm{rad/s}$, the figure gives $Z=5-j2.5\\,\\Omega$.", "$I=10\\angle0^\\circ/(5-j2.5)=1.7889\\angle26.565^\\circ\\,\\mathrm{A}$.", "$i(t)=1.7889\\cos(4t+26.565^\\circ)\\,\\mathrm{A}$."]
      },
      {
        id: "lecture9-input-impedance", title: "Find the AC input impedance", topic: "Lecture 9 · Input Impedance", source: "Circuits_Week9_Lecture-9.md · Page 11",
        prompt: "Find the input impedance of the shown circuit at $\\omega=50\\,\\mathrm{rad/s}$.",
        required: ["Convert each R, L, and C element to complex impedance.", "Reduce the network using series and parallel combinations.", "Give $Z_{in}$ in rectangular form."],
        image: "assets/practice/question-only/Circuits_Week9_Lecture-9_page-011_question.png",
        solution: ["The lecture gives $Z_1=-j10\\,\\Omega$, $Z_2=3-j2\\,\\Omega$, and $Z_3=8+j10\\,\\Omega$.", "$Z_{in}=Z_1+(Z_2Z_3)/(Z_2+Z_3)$.", "The extracted result is $Z_{in}=3.22-j11.07\\,\\Omega$."]
      },
      {
        id: "lecture10-input-impedance", title: "Input impedance of an RLC network", topic: "Lecture 10 · Sinusoidal Steady State", source: "Circuits_Week10_Lecture-10.md · Page 4",
        prompt: "Find the input impedance of the shown circuit at $\\omega=50\\,\\mathrm{rad/s}$.",
        required: ["Convert each element to complex impedance.", "Reduce the series-parallel network.", "Report $Z_{in}$ in rectangular form."],
        image: "assets/circuits/Circuits_Week10_Lecture-10/embedded/image-001-xref-62.png",
        solution: ["The element impedances are $Z_1=-j10\\,\\Omega$, $Z_2=3-j2\\,\\Omega$, and $Z_3=8+j10\\,\\Omega$.", "$Z_{in}=Z_1+(Z_2Z_3)/(Z_2+Z_3)$.", "The lecture result is $Z_{in}=3.22-j11.07\\,\\Omega$."]
      },
      {
        id: "lecture10-resistance-reactance", title: "Find resistance and reactance from sinusoidal signals", topic: "Lecture 10 · Impedance", source: "Circuits_Week10_Lecture-10.md · Page 6",
        prompt: "Given $v=200\\sin(100t+52^\\circ)$ and $i=10\\sin(100t+108^\\circ)$, find the circuit resistance and reactance.",
        required: ["Find the impedance magnitude and phase from $V/I$.", "Convert the impedance to rectangular form.", "Identify whether the reactance is inductive or capacitive."],
        image: null,
        solution: ["$Z=(200\\angle52^\\circ)/(10\\angle108^\\circ)=20\\angle(-56^\\circ)\\,\\Omega$.", "$R=20\\cos56^\\circ=11.18\\,\\Omega$ and $X=20\\sin(-56^\\circ)=-16.58\\,\\Omega$.", "The negative reactance is capacitive, so $Z=11.18-j16.58\\,\\Omega$."]
      },
      {
        id: "lecture10-branch-currents", title: "Find the source and branch currents", topic: "Lecture 10 · AC Current Division", source: "Circuits_Week10_Lecture-10.md · Page 7",
        prompt: "For the shown AC network, find the source current $i_s$ and branch currents $i_1$ and $i_2$.",
        required: ["Calculate the inductor and capacitor reactances at the given frequency.", "Find the two branch impedances and branch-current phasors.", "Add branch currents as phasors to obtain $i_s$."],
        image: null,
        solution: ["At $\\omega=10000\\,\\mathrm{rad/s}$, the branch impedances are $Z_1=8+j6\\,\\Omega$ and $Z_2=3-j4\\,\\Omega$.", "$I_1=5\\angle-36.87^\\circ\\,\\mathrm{A}$ and $I_2=10\\angle53.13^\\circ\\,\\mathrm{A}$.", "$I_s=I_1+I_2=11.18\\angle26.565^\\circ\\,\\mathrm{A}$."]
      },
      {
        id: "lecture10-mesh-inductor", title: "Inductor current using Mesh", topic: "Lecture 10 · Mesh Analysis", source: "Circuits_Week10_Lecture-10.md · Page 8",
        prompt: "For the shown AC circuit, determine the inductor current using Mesh Analysis.",
        required: ["Convert the inductors and capacitor to complex impedances.", "Write the two complex mesh equations.", "Solve for the inductor-current phasor."],
        image: "assets/practice/question-only/Circuits_Week10_Lecture-10_inductor-circuit.png",
        solution: ["Use $Z_{L1}=j8\\,\\Omega$ and $Z_C=-j6\\,\\Omega$ in the mesh equations.", "Solve the simultaneous phasor equations and take the current difference through the shared inductor.", "The lecture result is $I_L=6.096\\angle-32.13^\\circ\\,\\mathrm{A}$."]
      },
      {
        id: "lecture10-nodal-inductor", title: "Inductor current using Nodal", topic: "Lecture 10 · Nodal Analysis", source: "Circuits_Week10_Lecture-10.md · Page 9",
        prompt: "For the same AC circuit, determine the inductor current using Nodal Analysis.",
        required: ["Write complex KCL at the unknown node.", "Solve for the node-voltage phasor.", "Find the inductor current from its voltage and impedance."],
        image: "assets/practice/question-only/Circuits_Week10_Lecture-10_inductor-circuit.png",
        solution: ["Use the branch admittances corresponding to $3\\,\\Omega$, $j8\\,\\Omega$, and $-j6\\,\\Omega$.", "Solve the node equation for $V_1$.", "The lecture result is $I_L=V_1/(j8)=6.096\\angle-32.13^\\circ\\,\\mathrm{A}$."]
      },
      {
        id: "lecture10-thevenin-inductor", title: "Inductor current using Thevenin", topic: "Lecture 10 · Thevenin Analysis", source: "Circuits_Week10_Lecture-10.md · Page 10",
        prompt: "For the same AC circuit, find the inductor current using Thevenin's theorem.",
        required: ["Remove the inductor load and find the open-circuit Thevenin voltage.", "Find the complex Thevenin impedance at the terminals.", "Reconnect the inductor and calculate its current phasor."],
        image: "assets/practice/question-only/Circuits_Week10_Lecture-10_inductor-circuit.png",
        solution: ["Find $V_{Th}$ across the inductor terminals with the load removed.", "Deactivate independent sources and calculate the complex impedance seen at the terminals.", "Reconnect $j8\\,\\Omega$ and use $I_L=V_{Th}/(Z_{Th}+j8\\,\\Omega)$."]
      },
      {
        id: "lecture11-load-power", title: "Complex power and impedance of a load", topic: "Lecture 11 · Complex Power", source: "Circuits_Week11_Lecture-11.md · Page 7",
        prompt: "A load operates at $240\\,\\mathrm{V_{rms}}$ and absorbs $8\\,\\mathrm{kW}$ at a lagging power factor of 0.8. Find its complex power and impedance.",
        required: ["Find apparent and reactive power.", "Find the RMS load current.", "Find the load impedance in polar and rectangular forms."],
        image: null,
        solution: ["$|S|=P/pf=10\\,\\mathrm{kVA}$ and, for $\\phi=\\cos^{-1}(0.8)$ lagging, $Q=6\\,\\mathrm{kVAR}$; hence $S=8+j6\\,\\mathrm{kVA}$.", "$I=P/(V\\,pf)=41.67\\,\\mathrm{A_{rms}}$.", "$Z=V/I=5.76\\angle36.87^\\circ=4.608+j3.456\\,\\Omega$."]
      },
      {
        id: "lecture11-source-load-power", title: "Load and source power in an AC line", topic: "Lecture 11 · Complex Power", source: "Circuits_Week11_Lecture-11.md · Page 8",
        prompt: "A $39+j26\\,\\Omega$ load is fed through a $1+j4\\,\\Omega$ line from a $250\\,\\mathrm{V_{rms}}$ source. Find the load current and voltage, load power, and power supplied by the source.",
        required: ["Find the total impedance and load-current phasor.", "Find the load voltage and its average and reactive power.", "Find the average and reactive power supplied by the source."],
        image: "assets/practice/question-only/Circuits_Week11_Lecture-11_load-circuit.png",
        solution: ["$Z_T=(39+j26)+(1+j4)=40+j30\\,\\Omega$ and $I_L=250/(40+j30)=5\\angle-36.87^\\circ\\,\\mathrm{A}$.", "$V_L=I_L(39+j26)=234.36\\angle-3.18^\\circ\\,\\mathrm{V}$; $P_L=975\\,\\mathrm{W}$ and $Q_L=650\\,\\mathrm{var}$.", "The source supplies $P_s=1000\\,\\mathrm{W}$ and $Q_s=750\\,\\mathrm{var}$."]
      },
      {
        id: "lecture6-thevenin-max-power", title: "Thevenin current and maximum power transfer", topic: "Lecture 6 · Thevenin's Theorem", source: "Circuits_Week6_Lecture-6.md",
        prompt: "A Thevenin equivalent has $V_{Th}=35\\,\\mathrm{V}$ and $R_{Th}=15\\,\\Omega$. With a $20\\,\\Omega$ load connected, find the load current. Then find the load resistance and maximum power for maximum power transfer.",
        required: ["Calculate the current through the $20\\,\\Omega$ load.", "Determine the load resistance for maximum power.", "Calculate the maximum load power."],
        image: null,
        solution: ["$I_{20\\Omega}=35/(15+20)=1\\,\\mathrm{A}$.", "Maximum power occurs at $R_L=R_{Th}=15\\,\\Omega$.", "$P_{max}=V_{Th}^2/(4R_{Th})=35^2/(4\\cdot15)\\approx20.42\\,\\mathrm{W}$."]
      }
    ],
    sections: [
      {
        id: "section3-nodal-2", title: "Section 3 · Nodal voltages · Exercise 2", topic: "Sections · Nodal Analysis", source: "sec 3.md · Exercise 2",
        prompt: "Obtain the node voltages for the two-node circuit in Section 3, Exercise 2.",
        required: ["Choose the reference node.", "Write KCL at nodes 1 and 2.", "Solve for both node voltages."],
        image: "assets/practice/question-only/sec3_page-008_question.png",
        solution: ["Set the bottom conductor as reference and label the two unknown node voltages.", "Write KCL using the 2 Ω, 6 Ω, and 7 Ω branches and the 1 A and 4 A sources.", "Solve the two simultaneous equations and report both node voltages."]
      },
      {
        id: "section3-nodal-3", title: "Section 3 · Find V1 and V2 · Exercise 3", topic: "Sections · Nodal Analysis", source: "sec 3.md · Exercise 3",
        prompt: "For the circuit in Section 3, Exercise 3, find node voltages $V_1$ and $V_2$.",
        required: ["Select the reference node.", "Write the nodal equations including the 12 A and 6 A sources.", "Solve for $V_1$ and $V_2$."],
        image: "assets/practice/question-only/sec3_page-009_question.png",
        solution: ["Use the bottom node as the reference and express resistor currents as voltage differences divided by resistance.", "Write KCL at nodes $V_1$ and $V_2$ with the 10 Ω, 5 Ω, 4 Ω, and 2 Ω branches.", "Solve the simultaneous equations for $V_1$ and $V_2$."]
      },
      {
        id: "section3-nodal-4", title: "Section 3 · Resistor power · Exercise 4", topic: "Sections · Nodal Analysis and Power", source: "sec 3.md · Exercise 4",
        prompt: "Use Nodal Analysis to find $V_o$ in Section 3, Exercise 4, then find the power consumed by the 4 Ω resistor.",
        required: ["Find the labeled node voltage $V_o$.", "Determine the voltage across the 4 Ω resistor.", "Calculate its consumed power."],
        image: "assets/practice/question-only/sec3_page-010_question.png",
        solution: ["Write KCL at the unknown nodes using the source and resistor values shown.", "Use the indicated voltage reference to determine the 4 Ω resistor voltage.", "Calculate $P_4=V_4^2/(4\\,\\Omega)$."]
      },
      {
        id: "section3-nodal-5", title: "Section 3 · Source power · Exercise 5", topic: "Sections · Nodal Analysis and Power", source: "sec 3.md · Exercise 5",
        prompt: "Find the node voltages in Section 3, Exercise 5, then find the power of each source.",
        required: ["Write the source constraint and nodal KCL equations.", "Solve all node voltages and source currents.", "Classify the power of each source."],
        image: "assets/practice/question-only/sec3_page-011_question.png",
        solution: ["Use the indicated reference and include the 2 V source constraint in the node equations.", "Solve for node voltages and calculate the current through each source.", "Apply the passive sign convention to determine whether each source delivers or absorbs power."]
      },
      {
        id: "section5-nodal", title: "Section 5 · Nodal voltage method", topic: "Sections · KCL", source: "Electric_Circuits_Section_5_edited.md",
        prompt: "Apply the Section 5 Node-Voltage Method to the circuit diagram. Write KCL at its labeled nodes and solve for the requested node quantities.",
        required: ["Choose the reference node.", "Write KCL at nodes a and b.", "Solve for the requested voltages, currents, or power."],
        image: null,
        solution: ["Express each resistor current as its voltage difference divided by resistance.", "Use the source-to-reference voltage condition if present, and include dependent-source constraints.", "Solve the node equations and use the resulting values to calculate the requested branch quantity."]
      },
      {
        id: "section6-thevenin", title: "Section 6 · Thevenin equivalent", topic: "Sections · Thevenin's Theorem", source: "DOC-20261030-WA0007 (1).md",
        prompt: "Find the Thevenin equivalent at terminals (a,b) in the Section 6 circuit, then reconnect the load and calculate the requested load quantity.",
        required: ["Remove the load and find $V_{Th}=V_{ab}$.", "Find $R_{Th}$ at the terminals.", "Reconnect the load and solve the requested current or voltage."],
        image: null,
        solution: ["Calculate the open-circuit voltage across terminals a,b using an earlier method such as nodal or mesh.", "Find the equivalent resistance seen at a,b. Deactivate independent sources only; keep dependent sources active and use a test source or $V_{OC}/I_{SC}$ when needed.", "Reconnect the load to the Thevenin source and solve the reduced circuit."]
      },
      {
        id: "section8-superposition", title: "Section 8 · Superposition", topic: "Sections · Superposition Theorem", source: "Circuits_Week10_Section8.md",
        prompt: "Use Superposition to calculate the current $I$ through $R_2$ in the multi-source circuit shown.",
        required: ["Activate one independent source at a time.", "Deactivate other independent voltage/current sources correctly.", "Add the signed current contributions."],
        image: null,
        solution: ["For each case, keep one independent source active. Replace other ideal voltage sources with shorts and ideal current sources with opens.", "Do not deactivate dependent sources. Solve for $I_{R2}$ due to each active source.", "Sum contributions algebraically, preserving the reference direction. Do not sum power contributions."]
      },
      {
        id: "section9-ac", title: "Section 9 · AC and impedance", topic: "Sections · Sinusoids and Phasors", source: "Circuits_Week11_ Section 9.md",
        prompt: "Use the Section 9 reference sheet and the pictured AC waveform/circuit to identify the sinusoid parameters and calculate the requested impedance or phasor quantity.",
        required: ["Record amplitude, angular frequency, phase, period, and frequency where shown.", "Convert R, L, and C into their impedances.", "Calculate the requested phasor using the diagram values."],
        image: null,
        solution: ["Write the waveform in a consistent sine or cosine convention and read $V_m$, $\\omega$, and $\\phi$.", "Use $f=\\omega/(2\\pi)$, $T=1/f$, $Z_L=j\\omega L$, and $Z_C=1/(j\\omega C)$.", "Apply phasor Ohm's Law $V=ZI$ with the circuit's reference direction."]
      },
      {
        id: "section10-ac-analysis", title: "Section 10 · AC nodal and mesh", topic: "Sections · Phasor Analysis", source: "Electric_Circuits_Section_10 (1).md",
        prompt: "Solve the AC circuit in the Section 10 figure using the requested Nodal or Mesh method. Determine the indicated node voltages or branch quantities.",
        required: ["Convert every element to complex impedance.", "Write complex KCL or KVL equations.", "Solve for the requested phasor quantity."],
        image: null,
        solution: ["Use the given source phasors and $Z_R$, $Z_L$, and $Z_C$.", "For nodal analysis, write complex KCL at each unknown node; for mesh, write complex KVL in independent loops.", "Solve the simultaneous equations and report both magnitude and phase."]
      },
      {
        id: "section34-mesh", title: "Section 34 · Mesh-current exercises", topic: "Sections · Mesh Analysis", source: "DOC-20261016-WA0004.md",
        prompt: "Use Mesh Analysis for the section exercises: find the branch currents $i_a,i_b$ (Ex. 2), find $i_o$ and the power delivered by the 20 V source (Ex. 3), or find the power delivered by the 5 A source (Ex. 4), using the selected diagram.",
        required: ["Define clockwise mesh currents and write KVL.", "Find the requested branch current(s).", "Calculate and classify the source power when required."],
        image: "assets/circuits/DOC-20261016-WA0004/pages/page-005.png",
        solution: ["Write one KVL equation per independent mesh; for a shared resistor use the difference of adjacent mesh currents.", "Use the diagram's source constraints to relate mesh and branch currents.", "Compute source power from its terminal voltage and current. Negative PSC power means power delivered."]
      },
      {
        id: "section1-visual", title: "Section 1 · Scanned circuit figures", topic: "Sections · Figure-based source", source: "sec 1.md",
        prompt: "Work the circuit exercise from the Section 1 scanned page. The OCR did not preserve the question text; read the actual diagram before choosing the unknown and method.",
        required: ["Transcribe the values and exact requested quantity from the scan.", "Set reference directions and apply the relevant circuit law.", "Show equations and check units."],
        image: null,
        solution: ["The question wording and values are not readable in extracted text; use the attached original scan rather than assumed values.", "After identifying the requested variable, apply KCL/KVL/Ohm's Law as appropriate.", "Verify the result against the polarity and current arrows in the source."]
      },
      {
        id: "section2-visual", title: "Section 2 · Scanned circuit figures", topic: "Sections · Figure-based source", source: "Sec 2.md",
        prompt: "Work the circuit exercise from the Section 2 scanned figures. Use the attached original page to identify the circuit values and requested quantity.",
        required: ["Read component values, source polarities, and labels from the figure.", "Select a suitable nodal, mesh, or reduction method.", "Calculate and check the requested result."],
        image: null,
        solution: ["The extracted OCR does not preserve reliable question wording or numeric values.", "Use the original figure, set consistent references, and form the method's equations.", "Check the computed result against the figure and power/sign convention."]
      },
      {
        id: "section11-visual", title: "Section 11 · Scanned practice", topic: "Sections · Source figure", source: "Circuits_Week13_Section_11.md",
        prompt: "Review and solve the Section 11 exercise from its scanned diagram. Its PDF text layer is empty, so inspect the image for the actual statement and data.",
        required: ["Transcribe the problem from the scan.", "Identify the relevant circuit method and unknowns.", "Solve and verify using the displayed references."],
        image: null,
        solution: ["No reliable problem text was extracted from this section. Do not infer the diagram values from the page title.", "Read the source image, then write the equations using the matching course law.", "Substitute the source values and verify units and reference signs."]
      },
      {
        id: "section9-ac-parameters", title: "Section 9 · AC parameters and instantaneous current", topic: "Sections · Sinusoids and Phasors", source: "Circuits_Week11_ Section 9.md",
        prompt: "For $i(t)=141.4\\sin(314t)\\,\\mathrm{A}$, find the maximum current, frequency, period, and instantaneous current at $t=3\\,\\mathrm{ms}$.",
        required: ["Identify the maximum current and angular frequency.", "Calculate the frequency and period.", "Evaluate the instantaneous current at $t=3\\,\\mathrm{ms}$."],
        image: null,
        solution: ["$I_m=141.4\\,\\mathrm{A}$ and $\\omega=314\\,\\mathrm{rad/s}$.", "$f=\\omega/(2\\pi)\\approx49.97\\,\\mathrm{Hz}$ and $T=1/f\\approx0.0200\\,\\mathrm{s}$.", "$i(0.003)=141.4\\sin(314\\cdot0.003)\\approx114.4\\,\\mathrm{A}$."]
      },
      {
        id: "circuits-week11-p11-ex", title: "Pure inductive coil analysis", topic: "Sections · AC Circuits and Phasors", source: "Circuits_Week11_ Section 9.md · Page 11",
        prompt: "A pure inductive coil draws $10\\,\\mathrm{A_{rms}}$ from a $230\\,\\mathrm{V_{rms}}$, $50\\,\\mathrm{Hz}$ supply. Find its inductive reactance and inductance, then write the voltage and current in the time domain. Take the supply voltage as the sine reference.",
        required: ["Find the inductive reactance $X_L$.", "Find the inductance $L$.", "Write the time-domain voltage and current."],
        image: null,
        solution: ["$X_L=V_{rms}/I_{rms}=230/10=23\\,\\Omega$.", "$L=X_L/(2\\pi f)=23/(2\\pi\\cdot50)\\approx0.0732\\,\\mathrm{H}$.", "$v(t)=230\\sqrt2\\sin(314t)\\,\\mathrm{V}$ and $i(t)=10\\sqrt2\\sin(314t-90^\\circ)\\,\\mathrm{A}$."]
      },
      {
        id: "circuits-week11-p12-ex", title: "Capacitor circuit analysis", topic: "Sections · AC Circuits and Phasors", source: "Circuits_Week11_ Section 9.md · Page 12",
        prompt: "A $318\\,\\mu\\mathrm{F}$ capacitor is connected across a $230\\,\\mathrm{V_{rms}}$, $50\\,\\mathrm{Hz}$ supply. Find its capacitive reactance and RMS current, then write the voltage and current in the time domain. Take the supply voltage as the sine reference.",
        required: ["Find the capacitive reactance $X_C$.", "Find the RMS current.", "Write the time-domain voltage and current."],
        image: null,
        solution: ["$X_C=1/(2\\pi fC)=1/(2\\pi\\cdot50\\cdot318\\,\\mu\\mathrm{F})\\approx10.01\\,\\Omega$.", "$I_{rms}=230/X_C\\approx22.98\\,\\mathrm{A}$.", "$v(t)=230\\sqrt2\\sin(314t)\\,\\mathrm{V}$ and $i(t)=22.98\\sqrt2\\sin(314t+90^\\circ)\\,\\mathrm{A}$."]
      },
      {
        id: "circuits-week13-prob1", title: "Parallel RLC circuit analysis", topic: "Section 11 · AC Circuits", source: "Circuits_Week13_Section_11.pdf",
        prompt: "A parallel RLC circuit has $R=100\\,\\Omega$, $L=20\\,\\mathrm{mH}$, and $C=10\\,\\mu\\mathrm{F}$. It is supplied with $35\\,\\mathrm{V_{rms}}$ at $500\\,\\mathrm{Hz}$. Find the total impedance, supply current, branch currents, and complex power.",
        required: ["Calculate the total equivalent impedance.", "Calculate the supply current and each branch current.", "Find the real power $P$, reactive power $Q$, and apparent power $|S|$."],
        image: null,
        solution: ["At $\\omega=2\\pi(500)$, $Y=1/R+1/(j\\omega L)+j\\omega C$; therefore $Z_{eq}=1/Y\\approx54.21\\angle-57.17^\\circ\\,\\Omega$.", "$I_s=35/Z_{eq}\\approx0.6456\\angle57.17^\\circ\\,\\mathrm{A}$. The branch currents are $I_R=0.350\\angle0^\\circ\\,\\mathrm{A}$, $I_L=0.557\\angle-90^\\circ\\,\\mathrm{A}$, and $I_C=1.100\\angle90^\\circ\\,\\mathrm{A}$.", "$S=VI_s^*\\approx12.25-j18.99\\,\\mathrm{VA}$, so $P=12.25\\,\\mathrm{W}$, $Q=-18.99\\,\\mathrm{var}$ (capacitive), and $|S|\\approx22.60\\,\\mathrm{VA}$."]
      },
      {
        id: "section11-prob2", title: "Section 11 · Parallel AC circuit analysis", topic: "Section 11 · AC Circuits", source: "Circuits_Week13_Section_11.pdf",
        prompt: "A parallel circuit has two branches: branch 1 is $100\\,\\Omega$ in series with $1\\,\\mathrm{H}$, and branch 2 is $50\\,\\Omega$ in series with $79.5\\,\\mu\\mathrm{F}$. The circuit is connected to a $200\\,\\mathrm{V_{rms}}$, $50\\,\\mathrm{Hz}$ source. Find the branch currents, total current, power factor, and total power.",
        required: ["Find the current in each branch.", "Find the total source current.", "Find the total power factor and state whether it is leading or lagging.", "Find the total real, reactive, and apparent power."],
        image: null,
        solution: ["$I_1=200/(100+j314.16)\\approx0.607\\angle-72.34^\\circ\\,\\mathrm{A}$ and $I_2=200/(50-j40.05)\\approx3.122\\angle38.69^\\circ\\,\\mathrm{A}$.", "$I_T=I_1+I_2\\approx2.959\\angle27.66^\\circ\\,\\mathrm{A}$.", "$pf=\\cos(27.66^\\circ)\\approx0.886$ leading.", "$S=V I_T^*\\approx524.23-j274.72\\,\\mathrm{VA}$, so $P\\approx524.23\\,\\mathrm{W}$, $Q\\approx-274.72\\,\\mathrm{var}$, and $|S|\\approx591.85\\,\\mathrm{VA}$."]
      },
      {
        id: "sec2-page9-element-power", title: "Section 2 · Power balance in a five-element circuit", topic: "Sections · Power and Passive Sign Convention", source: "Sec 2.md · Page 9",
        prompt: "In a five-element circuit, $p_1=-205\\,\\mathrm{W}$, $p_2=60\\,\\mathrm{W}$, $p_4=45\\,\\mathrm{W}$, and $p_5=30\\,\\mathrm{W}$. Use power balance to find whether element 3 receives or delivers power, and determine its power.",
        required: ["Apply conservation of power to the five elements.", "Determine the sign and magnitude of $p_3$.", "State whether element 3 absorbs or delivers power."],
        image: null,
        solution: ["The algebraic sum of element powers is zero: $p_1+p_2+p_3+p_4+p_5=0$.", "$p_3=-(-205+60+45+30)=70\\,\\mathrm{W}$.", "The positive sign means element 3 absorbs (receives) $70\\,\\mathrm{W}$."]
      }
    ],
    questionBank: [
      {
        id: "bank-figure-1", title: "Question Bank · Figure 1 · Nodal analysis", topic: "Question Bank · Questions 1–5", source: "Question Bank.md · Page 1",
        prompt: "Perform nodal voltage analysis on Figure 1. Find node voltages $V_1,V_2,V_3$, the current through the $2\\,\\Omega$ resistor, and the power/state of the $30\\,\\mathrm{A}$ source.",
        required: ["Find $V_1,V_2,V_3$.", "Find the $2\\,\\Omega$ branch current.", "Find the 30 A source power and classify active/passive."],
        image: "assets/practice/question-only/Question Bank_page-001_question.png",
        solution: ["The extracted solution gives $V_2=110\\,\\mathrm{V}$, and the equations $5V_1-2V_2-3V_3=3.6V_x$, $5V_3-V_1=60$, $V_x=V_1-V_3$.", "Solving gives $V_1=140\\,\\mathrm{V}$ and $V_3=40\\,\\mathrm{V}$; thus the indicated $2\\,\\Omega$ current is obtained from its displayed voltage drop divided by 2.", "Use the source terminal voltage and arrow from the diagram for power; the extracted text's multiple-choice source-power labels are garbled, so confirm the sign with the pictured polarity."]
      },
      {
        id: "bank-figure-2", title: "Question Bank · Figure 2 · Nodal analysis", topic: "Question Bank · Questions 6–10", source: "Question Bank.md · Page 3",
        prompt: "Perform nodal voltage analysis on Figure 2 and answer Questions 6–10: find the three node voltages, the $2\\,\\Omega$ branch current, and the power/state of the $120\\,\\mathrm{A}$ source.",
        required: ["Find the three labeled node voltages.", "Calculate current through the $2\\,\\Omega$ resistor.", "Classify the 120 A source and calculate its power."],
        image: "assets/practice/question-only/Question Bank_page-003_question.png",
        solution: ["Write KCL at each unknown node and use any source-to-reference constraint shown.", "Solve the simultaneous node equations and calculate $I_{2\\Omega}=V_{2\\Omega}/2$ with the displayed polarity.", "Compute source power from its terminal voltage/current under PSC; the source's sign depends on the figure's arrow and polarity."]
      },
      {
        id: "bank-figure-3", title: "Question Bank · Figure 3 · Nodal analysis", topic: "Question Bank · Questions 11–15", source: "Question Bank.md · Page 5",
        prompt: "Perform nodal voltage analysis on Figure 3 to answer Questions 11–15: determine the three node voltages, the current through the $2\\,\\Omega$ resistor, and the source power/state.",
        required: ["Find all labeled node voltages.", "Find current through the $2\\,\\Omega$ resistor.", "Determine the current source power and active/passive state."],
        image: "assets/practice/question-only/Question Bank_page-005_question.png",
        solution: ["Label node voltages as shown and write a KCL equation for each unknown node.", "Solve the system, then use Ohm's Law for the $2\\,\\Omega$ branch.", "Use the voltage polarity and current arrow at the source to determine the signed power."]
      },
      {
        id: "bank-figure-4", title: "Question Bank · Figure 4 · Mesh currents", topic: "Question Bank · Questions 16–20", source: "Question Bank.md · Page 7",
        prompt: "Use Mesh Current Analysis on Figure 4 and answer Questions 16–20 from the source sheet.",
        required: ["Find the labeled mesh currents.", "Find the requested branch current(s).", "Use the diagram's remaining labels to complete Questions 16–20."],
        image: "assets/practice/question-only/Question Bank_page-007_question.png",
        solution: ["Set a consistent direction for every mesh current and write KVL.", "Use the difference of mesh currents in shared branches, and apply source constraints.", "Solve the equations, then map the requested values to the multiple-choice items in the source."]
      },
      {
        id: "bank-figure-5", title: "Question Bank · Figure 5 · Thevenin", topic: "Question Bank · Figure 5", source: "Question Bank.md · Page 9",
        prompt: "Find the Thevenin equivalent across terminals A and B in Figure 5 and answer the associated load questions.",
        required: ["Find the open-circuit voltage $V_{Th}$.", "Find the equivalent resistance $R_{Th}$.", "Reconnect the load and find requested current/voltage or power."],
        image: "assets/practice/question-only/Question Bank_page-009_question.png",
        solution: ["Remove the load and solve for $V_{AB}=V_{Th}$.", "Find the resistance seen at A–B, handling independent and dependent sources correctly.", "Use the reduced Thevenin circuit to calculate the requested load quantity."]
      },
      {
        id: "bank-figure-6", title: "Question Bank · Figure 6 · Thevenin", topic: "Question Bank · Figure 6", source: "Question Bank.md · Page 11",
        prompt: "Perform Thevenin analysis across A and B for Question Bank Figure 6.",
        required: ["Calculate $V_{Th}$ at A–B.", "Calculate $R_{Th}$ looking into A–B.", "Use the equivalent to answer the load items."],
        image: "assets/practice/question-only/Question Bank_page-011_question.png",
        solution: ["Find terminal open-circuit voltage.", "Determine terminal equivalent resistance with the source rules appropriate to the circuit.", "Reconnect the depicted load and solve using $I_L=V_{Th}/(R_{Th}+R_L)$ when the equivalent is resistive."]
      },
      {
        id: "bank-figure-7", title: "Question Bank · Figure 7 · Thevenin", topic: "Question Bank · Figure 7", source: "Question Bank.md · Page 13",
        prompt: "Perform Thevenin analysis across A and B for Figure 7 and answer the listed terminal/load questions.",
        required: ["Determine $V_{Th}$.", "Determine $R_{Th}$.", "Calculate the requested load response from the equivalent circuit."],
        image: "assets/practice/question-only/Question Bank_page-013_question.png",
        solution: ["Use the source circuit with the load removed to get the open-circuit voltage.", "Find the resistance seen from A–B; retain dependent sources and use the appropriate test-source method if present.", "Reconnect the load and solve the simple equivalent."]
      },
      {
        id: "bank-figure-8", title: "Question Bank · Figure 8 · Star–Delta", topic: "Question Bank · Questions 30–33", source: "Question Bank.md · Page 16",
        prompt: "Perform the Star–Delta transformation for Figure 8 and answer Questions 30–33.",
        required: ["Identify the Y and Δ terminals/resistors.", "Compute the requested equivalent resistances.", "Use the transformed network to answer the listed circuit quantities."],
        image: "assets/practice/question-only/Question Bank_page-016_question.png",
        solution: ["Use $R_A=R_{AB}R_{CA}/\\sum R_\\Delta$ for Δ→Y or $R_{AB}=R_A+R_B+R_AR_B/R_C$ for Y→Δ.", "Apply cyclic formulas to the other branches.", "Check each equivalent between the same terminal pair before using it in a further reduction."]
      },
      {
        id: "bank-figure-9", title: "Question Bank · Figure 9 · Star–Delta", topic: "Question Bank · Question 34", source: "Question Bank.md · Page 19",
        prompt: "Perform the Star–Delta transformation in Figure 9 and answer Question 34.",
        required: ["Identify the three-terminal network.", "Transform to the equivalent Y or Δ network.", "Calculate the requested value from the transformed circuit."],
        image: "assets/practice/question-only/Question Bank_page-019_question.png",
        solution: ["Choose the conversion direction that simplifies the surrounding topology.", "Use the correct cyclic resistance formula and preserve terminal labels.", "Reduce the circuit and calculate the quantity requested in the figure."]
      },
      {
        id: "bank-figure-10", title: "Question Bank · Figure 10", topic: "Question Bank · Question 35", source: "Question Bank.md · Page 21",
        prompt: "Solve the circuit in Figure 10 for Question 35. The scanned source contains the exact required value and options.",
        required: ["Read the requested quantity and circuit references from Figure 10.", "Set up the corresponding circuit equations.", "Select/compute the value for Question 35."],
        image: "assets/practice/question-only/Question_Bank_page-021_question.png",
        solution: ["The OCR text does not retain the specific wording for Question 35; use the source figure for its exact target.", "Apply the displayed circuit law and solve using the shown values.", "Compare the computed value with the listed options."]
      },
      {
        id: "bank-figure-11", title: "Question Bank · Figure 11", topic: "Question Bank · Question 36", source: "Question Bank.md · Page 22",
        prompt: "Solve Question 36 using the circuit in Figure 11.",
        required: ["Read the target quantity and labels from the figure.", "Write the required circuit relation(s).", "Calculate the requested answer."],
        image: "assets/practice/question-only/Question_Bank_page-022_question.png",
        solution: ["The question text for item 36 is not retained in OCR; inspect the figure for the exact quantity.", "Use Ohm's Law, KCL/KVL, or the transformation indicated by the diagram.", "Substitute the displayed values and compare with the original options."]
      },
      {
        id: "bank-figure-12", title: "Question Bank · Figure 12", topic: "Question Bank · Questions 37–39", source: "Question Bank.md · Page 24",
        prompt: "Answer Questions 37–39 from Question Bank Figure 12 using the displayed circuit.",
        required: ["Read all three requested values from the figure.", "Form the required circuit equations.", "Solve for Questions 37–39."],
        image: "assets/practice/question-only/Question Bank_page-024_question.png",
        solution: ["OCR does not preserve the full text of items 37–39; use the original figure for the exact targets and source values.", "Write consistent reference directions and solve the circuit using its indicated method.", "Check units and the source answer choices."]
      },
      {
        id: "bank-figure-13", title: "Question Bank · Figure 13 · Resistor voltage", topic: "Question Bank · Questions 40–43", source: "Question Bank.md · Page 26",
        prompt: "Answer Questions 40–43 for Figure 13. The first extracted item asks for the voltage across the resistor.",
        required: ["Find the resistor voltage.", "Complete the remaining three items using the original figure.", "Show the circuit relationships used."],
        image: "assets/practice/question-only/Question Bank_page-026_question.png",
        solution: ["Read the circuit labels and all item statements from the source figure; OCR explicitly preserves item 40 as the voltage across the resistor.", "Use the displayed circuit relations to calculate the resistor voltage and the other requested values.", "Check polarity and compare results with the original options."]
      }
    ],
    pastExams: [
      {
        id: "model1-mesh", title: "Final Model 1 · Mesh Analysis", topic: "2025 Final · Questions 1–5", source: "Final Circuits  model 1 answer.md · Page 1",
        prompt: "Use Mesh Analysis for Question 1 of the 2025 Model 1 final. Find $I_1,I_2,I_3$, current through the $5\\,\\Omega$ resistor, and the power/state of the $90\\,\\mathrm{V}$ source.",
        required: ["Find $I_1,I_2,I_3$.", "Find the $5\\,\\Omega$ resistor current.", "Classify the 90 V source as active/passive and find its power."],
        image: "assets/practice/question-only/Final_Circuits_Model1_q1_question.png",
        solution: ["Write KVL for independent meshes and use current constraints for any shared source branch.", "Map mesh-current differences to the $5\\,\\Omega$ resistor and solve the equations.", "Compute source power using its marked voltage and current directions. The extracted text contains answer choices but no answer key, so verify signs against the pictured circuit."]
      },
      {
        id: "model1-nodal", title: "Final Model 1 · Nodal Analysis", topic: "2025 Final · Questions 6–10", source: "Final Circuits  model 1 answer.md · Page 2",
        prompt: "Use Nodal Analysis for Question 2 of the 2025 Model 1 final. Find $V_1,V_2,V_3,V_x$ and the power/state of the $75\\,\\mathrm{V}$ source.",
        required: ["Find $V_1,V_2,V_3,V_x$.", "Write and solve the nodal equations.", "Determine the 75 V source power and active/passive state."],
        image: "assets/practice/question-only/Final_Circuits_Model1_q2_question.png",
        solution: ["Select the reference node and write KCL for each unknown node; include source constraints.", "Solve the node equations and obtain $V_x$ using its shown polarity.", "Use the source branch current and polarity for signed power. The extracted file lists multiple-choice options but does not identify a key."]
      },
      {
        id: "model1-thevenin", title: "Final Model 1 · Thevenin & maximum power", topic: "2025 Final · Questions 11–15", source: "Final Circuits  model 1 answer.md · Page 2–3",
        prompt: "For Question 3 of the 2025 Model 1 final, use Thevenin Analysis to find $V_{Th}$ and $R_{Th}$, the current through a $25\\,\\Omega$ load, the load resistance for maximum power, and maximum power.",
        required: ["Find $V_{Th}$ and $R_{Th}$.", "Find current with $R_L=25\\,\\Omega$.", "Find $R_L$ for maximum power and $P_{max}$."],
        image: "assets/practice/question-only/Final_Circuits_Model1_q3_question.png",
        solution: ["Remove the load to find the open-circuit terminal voltage $V_{Th}$.", "Find $R_{Th}$ from the source network, then $I_{25}=V_{Th}/(R_{Th}+25\\,\\Omega)$.", "For a resistive Thevenin circuit, $R_L=R_{Th}$ and $P_{max}=V_{Th}^2/(4R_{Th})$. Use the figure values to choose the matching options."]
      },
      {
        id: "model1-ac-load", title: "Final Model 1 · AC load", topic: "2025 Final · Questions 16–20", source: "Final Circuits  model 1 answer.md · Page 3",
        prompt: "A load operates at $240\\,\\mathrm{V_{rms}}$, absorbs $8\\,\\mathrm{kW}$ average power at lagging power factor 0.8. Find complex apparent power, reactive power, load current, and impedance.",
        required: ["Find $|S|$ and $Q$.", "Find load RMS current.", "Find load impedance magnitude and phase."],
        image: "assets/practice/question-only/Final_Circuits_Model1_q4_question.png",
        solution: ["$|S|=P/pf=8/0.8=10\\,\\mathrm{kVA}$; $\\phi=\\cos^{-1}(0.8)=36.87^\\circ$.", "For lagging PF, $Q=P\\tan\\phi=6\\,\\mathrm{kVAR}$ and $I=|S|/240=41.67\\,\\mathrm{A_{rms}}$.", "$Z=V/I=5.76\\angle36.87^\\circ\\,\\Omega$ (inductive/lagging load)."]
      },
      {
        id: "model1-current-network", title: "Final Model 1 · Current network", topic: "2025 Final · Question 5", source: "Final Circuits  model 1 answer.md · Page 3",
        prompt: "For the final exam's last shown circuit, find $i_s$, $i_1$, and $i_2$.",
        required: ["Read the source and branch references in the figure.", "Write the needed KCL/KVL equations.", "Solve for $i_s,i_1,i_2$."],
        image: "assets/practice/question-only/Final_Circuits_Model1_q5_question.png",
        solution: ["Identify nodes and branch directions in the question's figure.", "Apply KCL/KVL and Ohm's Law to the shown network.", "Solve simultaneously. The extracted text does not include component details for this final figure; use the image to establish the actual values."]
      },
      {
        id: "review-nodal-5ohm", title: "Final Review · Nodal current and source power", topic: "Final Review · Nodal", source: "Final Review.md · Page 2",
        prompt: "Use Nodal Voltage Analysis to find the current through the $5\\,\\Omega$ resistor, then determine whether the $12\\,\\mathrm{A}$ current source delivers or absorbs power.",
        required: ["Choose a reference node and solve node voltages.", "Find the current through $5\\,\\Omega$.", "Find the 12 A source power and classify it."],
        image: "assets/circuits/Final Review/pages/page-002.png",
        solution: ["Write KCL at each unknown node using the displayed $20\\,\\Omega$, $5\\,\\Omega$, $10\\,\\Omega$, and $30\\,\\Omega$ branches and source constraints.", "Calculate $I_5=(V_{left}-V_{right})/5\\,\\Omega$ using the diagram's reference.", "Find the voltage across the 12 A source; with its arrow and polarity apply $p=vi$ to classify delivered or absorbed power."]
      },
      {
        id: "review-nodal-power", title: "Final Review · Nodal element powers", topic: "Final Review · Nodal and power", source: "Final Review.md · Page 10",
        prompt: "For the circuit on Final Review page 10, use Nodal Analysis to find the power delivered or absorbed by each element.",
        required: ["Determine the node voltages.", "Find each branch current.", "Calculate signed power for every source and resistor."],
        image: "assets/circuits/Final Review/pages/page-010.png",
        solution: ["Write KCL at unknown nodes using the source and resistance labels in the page image.", "Calculate branch currents from node-voltage differences.", "Use PSC for each element and verify algebraically that the total signed power is zero."]
      },
      {
        id: "review-mesh-4ohm", title: "Final Review · Mesh current and source power", topic: "Final Review · Mesh", source: "Final Review.md · Page 17",
        prompt: "Use Mesh Current Analysis to find current through the $4\\,\\Omega$ resistor, then determine the power delivered or absorbed by the $10\\,\\mathrm{A}$ source.",
        required: ["Write mesh equations for the pictured network.", "Find the $4\\,\\Omega$ branch current.", "Calculate signed power of the 10 A source."],
        image: "assets/circuits/Final Review/pages/page-017.png",
        solution: ["Define mesh directions and write KVL, accounting for shared elements and the current source constraint.", "Solve for mesh currents and derive the $4\\,\\Omega$ resistor current.", "Use the source voltage from the solved network with the $10\\,\\mathrm{A}$ arrow to determine signed power."]
      },
      {
        id: "review-thevenin-4ohm", title: "Final Review · Thevenin and maximum power", topic: "Final Review · Thevenin", source: "Final Review.md · Page 21",
        prompt: "Use Thevenin's theorem to find current through the $4\\,\\Omega$ resistor, then determine $R$ for maximum power in the circuit shown.",
        required: ["Find the Thevenin equivalent at the load terminals.", "Find current through the $4\\,\\Omega$ resistor.", "Determine the load resistance for maximum power."],
        image: "assets/circuits/Final Review/pages/page-021.png",
        solution: ["Remove the load and calculate $V_{Th}$ and $R_{Th}$.", "Reconnect $4\\,\\Omega$ and calculate its branch current from the reduced circuit.", "For a resistive network, maximum transfer occurs at $R_L=R_{Th}$. Use the target terminals shown in the figure."]
      },
      {
        id: "review-thevenin-11ohm", title: "Final Review · Thevenin with 11 Ω load", topic: "Final Review · Thevenin", source: "Final Review.md · Page 28",
        prompt: "Use Thevenin's theorem to find current through the $11\\,\\Omega$ resistor and determine the resistance $R$ for maximum power in the circuit shown.",
        required: ["Determine the Thevenin equivalent.", "Find current through the 11 Ω resistor.", "Find the load resistance for maximum power."],
        image: "assets/circuits/Final Review/pages/page-028.png",
        solution: ["Find the open-circuit terminal voltage and equivalent resistance seen by the load.", "Calculate $I_{11}=V_{Th}/(R_{Th}+11\\,\\Omega)$ for a resistive equivalent.", "Set the variable load equal to $R_{Th}$ for maximum power."]
      },
      {
        id: "review-thevenin-13ohm", title: "Final Review · Thevenin with 13 Ω load", topic: "Final Review · Thevenin", source: "Final Review.md · Page 37",
        prompt: "Use Thevenin's theorem to find current through the $13\\,\\Omega$ resistor in the circuit shown.",
        required: ["Identify the 13 Ω load terminals.", "Find the Thevenin equivalent seen by the load.", "Calculate the load current."],
        image: "assets/circuits/Final Review/pages/page-037.png",
        solution: ["Remove the $13\\,\\Omega$ load and find $V_{Th}$ across its terminals.", "Calculate $R_{Th}$ as seen from the same terminals.", "Reconnect the load and use $I_{13}=V_{Th}/(R_{Th}+13\\,\\Omega)$ when the network is resistive."]
      },
      {
        id: "review-rlc-voltage", title: "Final Review · RLC voltage and source power", topic: "Final Review · AC", source: "Final Review.md · Page 53",
        prompt: "For the AC circuit shown, find the voltage across the resistor, the inductor, and the capacitor, and the power delivered by the source.",
        required: ["Find $V_R$, $V_L$, and $V_C$.", "Use the AC element/phasor relationships from the circuit.", "Determine power delivered by the source."],
        image: "assets/practice/question-only/Final Review_page-053_question.png",
        solution: ["Convert the source and elements to the representation used in the figure (phasors for sinusoidal steady state).", "Solve the series/parallel network using $Z_R$, $Z_L$, and $Z_C$, then find each element voltage.", "Calculate average source power using RMS values and the sign convention; ideal L and C have zero average power over a cycle."]
      }
    ]
  },
  flashcards: [
    { front: "Ohm's Law", back: "$V=IR$. For a resistor, current follows the chosen voltage reference and resistance." },
    { front: "Passive sign convention", back: "Current entering the positive-voltage terminal gives $p=vi>0$: the element absorbs power." },
    { front: "Power delivered", back: "Under PSC, $p<0$ means the element delivers power. Check both the current arrow and voltage polarity." },
    { front: "Resistor power", back: "$P=VI=I^2R=V^2/R$ for a resistor." },
    { front: "Kirchhoff's Current Law (KCL)", back: "Algebraic current sum at a node is zero: $\\sum I_{in}=\\sum I_{out}$." },
    { front: "Kirchhoff's Voltage Law (KVL)", back: "Algebraic voltage sum around a closed loop is zero: $\\sum V=0$." },
    { front: "Nodal resistor current", back: "From node a to b: $I_{ab}=(V_a-V_b)/R$." },
    { front: "Reference node", back: "The selected ground is 0 V; all unknown node voltages are measured relative to it." },
    { front: "Voltage source to reference", back: "If a voltage source directly joins a node to reference, the node voltage is fixed by the source polarity." },
    { front: "Mesh shared resistor", back: "If mesh currents share R, its drop in mesh 1 is $R(I_1-I_2)$ for consistent directions." },
    { front: "Supermesh", back: "For a current source between meshes, write KVL around the outer supermesh and add the current-source constraint." },
    { front: "Dependent source", back: "Keep it active; add its controlling voltage/current relation to the KCL/KVL equations." },
    { front: "Superposition principle", back: "Find each independent-source contribution separately, then add voltage/current responses algebraically." },
    { front: "Deactivate an ideal voltage source", back: "Set it to 0 V: replace it with a short circuit." },
    { front: "Deactivate an ideal current source", back: "Set it to 0 A: replace it with an open circuit." },
    { front: "Superposition and dependent sources", back: "Do not deactivate dependent sources when finding an individual independent-source contribution." },
    { front: "Superposition and power", back: "Do not superpose power. Add the source contributions to V or I first, then calculate power." },
    { front: "Thevenin voltage", back: "$V_{Th}=V_{OC}$ at the load terminals." },
    { front: "Thevenin resistance using open/short", back: "For a linear network, $R_{Th}=V_{OC}/I_{SC}$." },
    { front: "Thevenin independent sources", back: "Turn off independent sources (V source→short, I source→open) to find terminal resistance." },
    { front: "Thevenin dependent sources", back: "Keep dependent sources active; use a test source or $V_{OC}/I_{SC}$." },
    { front: "Thevenin load current", back: "$I_L=V_{Th}/(R_{Th}+R_L)$ for a resistive Thevenin equivalent." },
    { front: "Maximum power transfer", back: "For a resistive network, $R_L=R_{Th}$ and $P_{max}=V_{Th}^2/(4R_{Th})$." },
    { front: "Delta-to-Star: leg at A", back: "$R_A=R_{AB}R_{CA}/(R_{AB}+R_{BC}+R_{CA})$; the numerator uses the two Δ resistors touching A." },
    { front: "Star-to-Delta: side AB", back: "$R_{AB}=R_A+R_B+(R_AR_B/R_C)$; use cyclic versions for BC and CA." },
    { front: "Sinusoid frequency", back: "$\\omega=2\\pi f$ and $T=1/f$." },
    { front: "Sinusoidal waveform", back: "$v(t)=V_m\\cos(\\omega t+\\phi)$ has peak amplitude $V_m$, angular frequency $\\omega$, phase $\\phi$." },
    { front: "RMS of a sinusoid", back: "$V_{rms}=V_m/\\sqrt{2}$ and $I_{rms}=I_m/\\sqrt{2}$." },
    { front: "Inductor impedance", back: "$Z_L=j\\omega L$ and $X_L=\\omega L$." },
    { front: "Capacitor impedance", back: "$Z_C=1/(j\\omega C)=-j/(\\omega C)$ and $X_C=1/(\\omega C)$." },
    { front: "Resistor impedance", back: "$Z_R=R$; resistor voltage and current are in phase." },
    { front: "AC phasor Ohm's Law", back: "$\\mathbf{V}=Z\\mathbf{I}$, with complex impedance and phasor voltage/current." },
    { front: "Complex power", back: "$S=VI^*=P+jQ$ using RMS phasors; units VA, W, and var." },
    { front: "Power factor", back: "$pf=P/|S|=\\cos\\phi$." },
    { front: "Power triangle", back: "$|S|=\\sqrt{P^2+Q^2}$ and $Q=P\\tan\\phi$." },
    { front: "Lagging power factor", back: "Current lags voltage; a typical inductive load has positive reactive power under the load convention." },
    { front: "Single-phase apparent power", back: "$|S|=V_{rms}I_{rms}$." },
    { front: "Complex power balance", back: "Total signed complex power supplied and absorbed balances: $\\sum S=0$." },
    { front: "Electrolytic capacitor", back: "Polarized component: identify its marked positive/negative terminal and obey the circuit polarity." },
    { front: "LED series resistor", back: "The components reference calls for a series resistor with an LED; verify the supply and component ratings." }
  ],
  formulaGroups: [
    {
      id: "ohms-power",
      title: { en: "Ohm's Law & Power", ar: "قانون أوم والقدرة" },
      formulas: [
        {
          title: { en: "Ohm's Law", ar: "قانون أوم" },
          equation: "V = IR",
          symbols: [
            { symbol: "V", meaning: { en: "Voltage [V]", ar: "الجهد [V]" } },
            { symbol: "I", meaning: { en: "Current [A]", ar: "التيار [A]" } },
            { symbol: "R", meaning: { en: "Resistance [Ω]", ar: "المقاومة [Ω]" } }
          ],
          tip: { en: "Use for a resistor when two of voltage, current, and resistance are known.", ar: "استخدمها للمقاومة عند معرفة قيمتين من الجهد والتيار والمقاومة." }
        },
        {
          title: { en: "Power in a resistor", ar: "قدرة المقاومة" },
          equation: "P = VI = I^2R = \\frac{V^2}{R}",
          symbols: [
            { symbol: "P", meaning: { en: "Power [W]", ar: "القدرة [W]" } },
            { symbol: "V", meaning: { en: "Voltage across the resistor [V]", ar: "الجهد على المقاومة [V]" } },
            { symbol: "I", meaning: { en: "Current through the resistor [A]", ar: "التيار في المقاومة [A]" } },
            { symbol: "R", meaning: { en: "Resistance [Ω]", ar: "المقاومة [Ω]" } }
          ],
          tip: { en: "Pick the form that uses the values you already know.", ar: "اختر الصيغة التي تستخدم القيم المتاحة لديك." }
        },
        {
          title: { en: "Passive sign convention", ar: "اصطلاح الإشارة السالبة" },
          equation: "p = vi",
          symbols: [
            { symbol: "p", meaning: { en: "Signed power [W]", ar: "القدرة بإشارتها [W]" } },
            { symbol: "v", meaning: { en: "Element voltage [V]", ar: "جهد العنصر [V]" } },
            { symbol: "i", meaning: { en: "Element current [A]", ar: "تيار العنصر [A]" } }
          ],
          tip: { en: "Current entering the positive-voltage terminal means the element absorbs power.", ar: "دخول التيار من الطرف الموجب يعني أن العنصر يمتص القدرة." }
        }
      ]
    },
    {
      id: "kirchhoff",
      title: { en: "KCL & KVL", ar: "قانونا KCL وKVL" },
      formulas: [
        {
          title: { en: "Kirchhoff's Current Law (KCL)", ar: "قانون كيرشوف للتيار (KCL)" },
          equation: "\\sum_k i_k = 0 \\qquad \\text{or} \\qquad \\sum I_{in} = \\sum I_{out}",
          symbols: [
            { symbol: "iₖ", meaning: { en: "Signed current in branch k [A]", ar: "التيار بإشارته في الفرع k [A]" } },
            { symbol: "Iin, Iout", meaning: { en: "Currents entering and leaving a node [A]", ar: "التيارات الداخلة إلى العقدة والخارجة منها [A]" } }
          ],
          tip: { en: "Write one current-balance equation at each independent node.", ar: "اكتب معادلة اتزان تيار عند كل عقدة مستقلة." }
        },
        {
          title: { en: "Kirchhoff's Voltage Law (KVL)", ar: "قانون كيرشوف للجهد (KVL)" },
          equation: "\\sum_k v_k = 0",
          symbols: [
            { symbol: "vₖ", meaning: { en: "Signed voltage across element k [V]", ar: "الجهد بإشارته على العنصر k [V]" } }
          ],
          tip: { en: "Traverse a closed loop and keep your rise/drop signs consistent.", ar: "سر حول حلقة مغلقة وحافظ على اتساق إشارات الارتفاع والهبوط." }
        }
      ]
    },
    {
      id: "nodal-mesh",
      title: { en: "Nodal & Mesh Analysis", ar: "تحليل العقد والحلقات" },
      formulas: [
        {
          title: { en: "Resistor current between nodes", ar: "تيار المقاومة بين عقدتين" },
          equation: "I_{ab} = \\frac{V_a - V_b}{R}",
          symbols: [
            { symbol: "Iab", meaning: { en: "Current from node a to b [A]", ar: "التيار من العقدة a إلى b [A]" } },
            { symbol: "Va, Vb", meaning: { en: "Node voltages relative to reference [V]", ar: "جهدا العقدتين بالنسبة للمرجع [V]" } },
            { symbol: "R", meaning: { en: "Resistance between the nodes [Ω]", ar: "المقاومة بين العقدتين [Ω]" } }
          ],
          tip: { en: "Use this branch-current form in nodal KCL equations.", ar: "استخدم صيغة تيار الفرع هذه في معادلات KCL العقدية." }
        },
        {
          title: { en: "Nodal equation", ar: "معادلة تحليل العقد" },
          equation: "\\sum_k \\frac{V_n - V_k}{R_{nk}} = I_{injected}",
          symbols: [
            { symbol: "Vn, Vk", meaning: { en: "Voltages at the node and its neighbors [V]", ar: "جهد العقدة وجهود العقد المجاورة [V]" } },
            { symbol: "Rnk", meaning: { en: "Resistance between nodes n and k [Ω]", ar: "المقاومة بين العقدتين n وk [Ω]" } },
            { symbol: "Iinjected", meaning: { en: "Net current injected into node n [A]", ar: "صافي التيار المحقون في العقدة n [A]" } }
          ],
          tip: { en: "Choose a reference node first; then write KCL for each unknown node.", ar: "اختر العقدة المرجعية أولاً، ثم اكتب KCL لكل عقدة مجهولة." }
        },
        {
          title: { en: "Shared resistor in mesh analysis", ar: "مقاومة مشتركة في تحليل الحلقات" },
          equation: "V_R = R(I_1 - I_2)",
          symbols: [
            { symbol: "VR", meaning: { en: "Voltage drop in mesh 1 [V]", ar: "هبوط الجهد في الحلقة 1 [V]" } },
            { symbol: "R", meaning: { en: "Shared resistance [Ω]", ar: "المقاومة المشتركة [Ω]" } },
            { symbol: "I₁, I₂", meaning: { en: "Adjacent mesh currents [A]", ar: "تيارا الحلقتين المتجاورتين [A]" } }
          ],
          tip: { en: "Subtract the neighboring mesh current when both mesh directions match.", ar: "اطرح تيار الحلقة المجاورة عند توافق اتجاهي تياري الحلقتين." }
        }
      ]
    },
    {
      id: "thevenin-power",
      title: { en: "Thevenin & Maximum Power", ar: "ثيفينن ونقل القدرة العظمى" },
      formulas: [
        {
          title: { en: "Thevenin voltage", ar: "جهد ثيفينن" },
          equation: "V_{Th} = V_{OC}",
          symbols: [
            { symbol: "VTh", meaning: { en: "Open-circuit voltage at the output terminals [V]", ar: "جهد الدائرة المفتوحة عند طرفي الخرج [V]" } },
            { symbol: "VOC", meaning: { en: "Voltage with the load removed [V]", ar: "الجهد بعد إزالة الحمل [V]" } }
          ],
          tip: { en: "Remove the load and calculate the voltage across its open terminals.", ar: "أزل الحمل واحسب الجهد بين طرفيه المفتوحين." }
        },
        {
          title: { en: "Thevenin resistance", ar: "مقاومة ثيفينن" },
          equation: "R_{Th} = \\frac{V_{OC}}{I_{SC}}",
          symbols: [
            { symbol: "RTh", meaning: { en: "Equivalent resistance seen at the terminals [Ω]", ar: "المقاومة المكافئة المنظورة من الطرفين [Ω]" } },
            { symbol: "VOC", meaning: { en: "Open-circuit terminal voltage [V]", ar: "جهد الطرفين في حالة الدائرة المفتوحة [V]" } },
            { symbol: "ISC", meaning: { en: "Short-circuit terminal current [A]", ar: "تيار الطرفين في حالة القصر [A]" } }
          ],
          tip: { en: "This ratio works for a linear network; keep dependent sources active.", ar: "تصلح هذه النسبة للشبكات الخطية؛ أبقِ المصادر المعتمدة فعّالة." }
        },
        {
          title: { en: "Maximum power transfer", ar: "نقل القدرة العظمى" },
          equation: "R_L = R_{Th} \\qquad P_{max} = \\frac{V_{Th}^2}{4R_{Th}}",
          symbols: [
            { symbol: "RL", meaning: { en: "Load resistance [Ω]", ar: "مقاومة الحمل [Ω]" } },
            { symbol: "RTh", meaning: { en: "Thevenin resistance [Ω]", ar: "مقاومة ثيفينن [Ω]" } },
            { symbol: "Pmax", meaning: { en: "Maximum load power [W]", ar: "أقصى قدرة للحمل [W]" } },
            { symbol: "VTh", meaning: { en: "Thevenin voltage [V]", ar: "جهد ثيفينن [V]" } }
          ],
          tip: { en: "For a resistive Thevenin source, maximum power occurs when load and source resistances match.", ar: "في مصدر ثيفينن المقاومي، تتحقق القدرة العظمى عندما تساوي مقاومة الحمل مقاومة المصدر." }
        }
      ]
    },
    {
      id: "star-delta",
      title: { en: "Star–Delta Transformation", ar: "تحويل Star–Delta" },
      formulas: [
        {
          title: { en: "Delta to Star (leg A)", ar: "من Delta إلى Star (الفرع A)" },
          equation: "R_A = \\frac{R_{AB}R_{CA}}{R_{AB}+R_{BC}+R_{CA}}",
          symbols: [
            { symbol: "RA", meaning: { en: "Star resistance at node A [Ω]", ar: "مقاومة Star عند العقدة A [Ω]" } },
            { symbol: "RAB, RBC, RCA", meaning: { en: "The three Delta-side resistances [Ω]", ar: "مقاومات أضلاع Delta الثلاثة [Ω]" } }
          ],
          tip: { en: "Multiply the two Delta resistors touching A, then divide by their total.", ar: "اضرب مقاومتي Delta المتصلتين بـA ثم اقسم على مجموع المقاومات الثلاث." }
        },
        {
          title: { en: "Star to Delta (side AB)", ar: "من Star إلى Delta (الضلع AB)" },
          equation: "R_{AB} = R_A + R_B + \\frac{R_AR_B}{R_C}",
          symbols: [
            { symbol: "RAB", meaning: { en: "Delta resistance between A and B [Ω]", ar: "مقاومة Delta بين A وB [Ω]" } },
            { symbol: "RA, RB, RC", meaning: { en: "Star resistances at nodes A, B, and C [Ω]", ar: "مقاومات Star عند العقد A وB وC [Ω]" } }
          ],
          tip: { en: "For side AB, divide the product of the two adjacent Star legs by the opposite leg.", ar: "للضلع AB، اقسم حاصل ضرب فرعي Star المجاورين على الفرع المقابل." }
        }
      ]
    },
    {
      id: "ac-impedance",
      title: { en: "AC Impedances & Phasors", ar: "ممانعات AC والفيزورات" },
      formulas: [
        {
          title: { en: "Angular frequency", ar: "التردد الزاوي" },
          equation: "\\omega = 2\\pi f",
          symbols: [
            { symbol: "ω", meaning: { en: "Angular frequency [rad/s]", ar: "التردد الزاوي [rad/s]" } },
            { symbol: "f", meaning: { en: "Frequency [Hz]", ar: "التردد [Hz]" } }
          ],
          tip: { en: "Convert frequency in hertz to angular frequency before finding reactance.", ar: "حوّل التردد من Hz إلى تردد زاوي قبل حساب المفاعلة." }
        },
        {
          title: { en: "Impedance of R, L, and C", ar: "ممانعة R وL وC" },
          equation: "Z_R = R \\qquad Z_L = j\\omega L \\qquad Z_C = \\frac{1}{j\\omega C}",
          symbols: [
            { symbol: "ZR, ZL, ZC", meaning: { en: "Complex impedance [Ω]", ar: "الممانعة المركبة [Ω]" } },
            { symbol: "j", meaning: { en: "Imaginary unit, j² = −1", ar: "الوحدة التخيلية، j² = −1" } },
            { symbol: "ω", meaning: { en: "Angular frequency [rad/s]", ar: "التردد الزاوي [rad/s]" } },
            { symbol: "L, C", meaning: { en: "Inductance [H] and capacitance [F]", ar: "المحاثة [H] والسعة [F]" } }
          ],
          tip: { en: "Use impedances with phasors to solve sinusoidal steady-state circuits.", ar: "استخدم الممانعات مع الفيزورات لتحليل دوائر الحالة الجيبية المستقرة." }
        },
        {
          title: { en: "Phasor Ohm's Law", ar: "قانون أوم للفيزورات" },
          equation: "\\mathbf{V} = Z\\mathbf{I}",
          symbols: [
            { symbol: "V", meaning: { en: "Voltage phasor [V]", ar: "فيزور الجهد [V]" } },
            { symbol: "I", meaning: { en: "Current phasor [A]", ar: "فيزور التيار [A]" } },
            { symbol: "Z", meaning: { en: "Impedance [Ω]", ar: "الممانعة [Ω]" } }
          ],
          tip: { en: "Treat phasors as complex values and preserve their phase angles.", ar: "تعامل مع الفيزورات كقيم مركبة وحافظ على زوايا الطور." }
        },
        {
          title: { en: "Sinusoid and RMS phasor", ar: "الإشارة الجيبية وفيزور RMS" },
          equation: "v(t)=V_m\\cos(\\omega t+\\phi) \\qquad \\mathbf{V}=V_{rms}\\angle\\phi",
          symbols: [
            { symbol: "Vm", meaning: { en: "Peak voltage [V]", ar: "جهد القمة [V]" } },
            { symbol: "ω", meaning: { en: "Angular frequency [rad/s]", ar: "التردد الزاوي [rad/s]" } },
            { symbol: "φ", meaning: { en: "Phase angle [°]", ar: "زاوية الطور [°]" } },
            { symbol: "Vrms", meaning: { en: "Root-mean-square voltage [V]", ar: "جهد الجذر التربيعي لمتوسط المربع [V]" } }
          ],
          tip: { en: "Use RMS phasors for AC circuit calculations; keep peak and RMS values distinct.", ar: "استخدم فيزورات RMS لحسابات دوائر AC، ولا تخلط بين قيم القمة وRMS." }
        }
      ]
    },
    {
      id: "ac-power",
      title: { en: "AC Power Triangle", ar: "مثلث القدرة في AC" },
      formulas: [
        {
          title: { en: "Complex power", ar: "القدرة المركبة" },
          equation: "S = P + jQ = V I^*",
          symbols: [
            { symbol: "S", meaning: { en: "Complex power [VA]", ar: "القدرة المركبة [VA]" } },
            { symbol: "P", meaning: { en: "Real power [W]", ar: "القدرة الفعالة [W]" } },
            { symbol: "Q", meaning: { en: "Reactive power [var]", ar: "القدرة غير الفعالة [var]" } },
            { symbol: "I*", meaning: { en: "Complex conjugate of RMS current", ar: "المرافق المركب لتيار RMS" } }
          ],
          tip: { en: "Use RMS phasors; the conjugate makes the complex-power sign convention consistent.", ar: "استخدم فيزورات RMS؛ يضمن المرافق المركب اتساق اصطلاح إشارة القدرة." }
        },
        {
          title: { en: "Power factor and triangle", ar: "عامل القدرة ومثلث القدرة" },
          equation: "|S| = \\sqrt{P^2+Q^2} \\qquad pf = \\frac{P}{|S|} = \\cos\\phi",
          symbols: [
            { symbol: "|S|", meaning: { en: "Apparent power [VA]", ar: "القدرة الظاهرية [VA]" } },
            { symbol: "P", meaning: { en: "Real power [W]", ar: "القدرة الفعالة [W]" } },
            { symbol: "Q", meaning: { en: "Reactive power [var]", ar: "القدرة غير الفعالة [var]" } },
            { symbol: "φ", meaning: { en: "Phase angle between voltage and current [°]", ar: "زاوية الطور بين الجهد والتيار [°]" } }
          ],
          tip: { en: "Use the triangle to relate real, reactive, and apparent power; check whether the load is leading or lagging.", ar: "استخدم المثلث لربط القدرة الفعالة وغير الفعالة والظاهرية، وحدد إن كان الحمل متقدماً أو متأخراً." }
        }
      ]
    },
    {
      id: "resistor-combinations",
      title: { en: "Resistor Combinations", ar: "توصيلات المقاومات" },
      formulas: [
        {
          title: { en: "Equivalent resistance in series", ar: "المقاومة المكافئة للتوصيل على التوالي" },
          equation: "R_{eq} = \\sum_{k=1}^{n} R_k",
          symbols: [
            { symbol: "Req", meaning: { en: "Equivalent resistance [Ω]", ar: "المقاومة المكافئة [Ω]" } },
            { symbol: "Rk", meaning: { en: "Resistance of series element k [Ω]", ar: "مقاومة العنصر رقم k في التوصيل على التوالي [Ω]" } },
            { symbol: "n", meaning: { en: "Number of series resistors", ar: "عدد المقاومات المتصلة على التوالي" } }
          ],
          tip: { en: "Use only when the resistors share one series path; the same current flows through each resistor.", ar: "استخدمها عندما تكون المقاومات في مسار توالٍ واحد؛ فالتيار نفسه يمر في كل مقاومة." }
        }
      ]
    }
  ],
  translations: {
    ar: {
      lessons: {
        "circuit-fundamentals": {
          title: "أساسيات الدوائر الكهربائية",
          summary: "قانون أوم وقوانين كيرشوف والمصادر المعتمدة واصطلاح الإشارة السالبة للقدرة.",
          sections: [
            { heading: "قانون أوم (Ohm's Law)", body: "يربط قانون أوم الجهد بالتيار والمقاومة. عيّن قطبية الجهد واتجاه التيار أولاً، ثم استخدم العلاقة لإيجاد الكمية المجهولة: $v = iR$." },
            { heading: "قانونا كيرشوف (KCL وKVL)", body: "يحفظ قانون التيار الشحنة عند العقدة، ويحفظ قانون الجهد الطاقة حول المسار المغلق. اختر الإشارات والاتجاهات باتساق: $\\sum i_k = 0, \\qquad \\sum v_k = 0$." },
            { heading: "القدرة واصطلاح الإشارة السالبة", body: "وفق اصطلاح الإشارة السالبة (Passive Sign Convention)، إذا دخل التيار الطرف الموجب كان $p=vi$ موجباً والعنصر ممتصاً للقدرة. وإذا خرج التيار من الطرف الموجب كانت القدرة سالبة والعنصر يسلّمها. قدرة المقاومة: $p = vi = i^2R = \\frac{v^2}{R}$." },
            { heading: "المصادر المعتمدة (Dependent Sources)", body: "تعتمد قيمة المصدر المعتمد على متغير آخر في الدائرة. أبقه ضمن معادلات العقد أو الحلقات وأضف علاقة المتغير المتحكم به." }
          ],
          example: {
            title: "المحاضرة 2 · حساب قدرة الدائرة",
            body: "استخرج معادلتي الحلقة والعلاقة بين تيارات الفروع من المثال المرسوم في المحاضرة.",
            steps: ["اكتب KVL: $-100+3I_1+2I_2+40=0$، ومعادلة المصدر: $I_1+5=I_2$.", "بالحل نحصل على $I_1=10\\,\\mathrm{A}$ و$I_2=15\\,\\mathrm{A}$، ومن معادلة الفرع في الصفحة التالية $V_x=70\\,\\mathrm{V}$.", "طابق القطبيات والاتجاهات في الرسم، ثم احسب قدرة كل عنصر باستخدام $p=vi$ وصنّفها ممتصة أو مسلّمة."]
          }
        },
        "nodal-analysis": {
          title: "تحليل الجهد العقدي (Nodal Analysis)",
          summary: "اختر عقدة مرجعية، واكتب KCL، ثم أوجد جهود العقد والتيارات والقدرة.",
          sections: [
            { heading: "الفكرة الأساسية", body: "اختر الأرضي (ground) مرجعاً للجهد وسمِّ جهود العقد الأخرى. اكتب KCL عند كل عقدة مجهولة، وعبّر عن تيار المقاومة بفرق الجهد مقسوماً على مقاومتها: $\\sum_k \\frac{V_n-V_k}{R_{nk}} = I_{\\text{injected}}$." },
            { heading: "خطوات الحل", body: "١) حدّد العقد واختر المرجع. ٢) عيّن جهود العقد المجهولة. ٣) اكتب KCL باتجاهات معلومة. ٤) أضف علاقة المصدر المعتمد إن وُجد. ٥) حل النظام واستخرج المطلوب." },
            { heading: "مصدر جهد متصل بالمرجع", body: "إذا وصل مصدر جهد بين عقدة والمرجع فإنه يحدد جهد العقدة مباشرة مع مراعاة القطبية. أما المصدر بين عقدتين فقد يستلزم تكوين عقدة فائقة (supernode)." }
          ],
          example: {
            title: "القسم 3 · إيجاد جهد عقدة",
            body: "تطلب مسائل القسم 3 إيجاد جهود العقد أو $V_o$ ثم استخدام النتائج لحساب القدرة في مقاومة أو مصدر.",
            steps: ["سمِّ جهود العقد المجهولة بالنسبة إلى ground كما في الشكل.", "اكتب KCL عند كل عقدة، واستخدم $i=(V_a-V_b)/R$ لكل مقاومة.", "حل المعادلات ثم احسب $V_o$ والتيار والقدرة المطلوبة من فرق الجهد الفعلي."]
          }
        },
        "mesh-analysis": {
          title: "تحليل تيارات الحلقات (Mesh Analysis)",
          summary: "حل دوائر المستوي بتيارات الحلقات وKVL، بما فيها الفروع المشتركة.",
          sections: [
            { heading: "طريقة Mesh", body: "عيّن كل حلقة مستقلة وافترض اتجاهاً لتيارها. اكتب KVL حول كل حلقة؛ جهد المقاومة المشتركة يعتمد على فرق تياري الحلقتين: $\\left(\\sum R_{\\text{mesh}}\\right)I_m - \\sum R_{\\text{shared}}I_{adj} = V_m$." },
            { heading: "مصدر تيار بين حلقتين", body: "إذا اشتركت حلقتان في مصدر تيار، فاكتب KVL حول المسار الخارجي المسمى الحلقة الفائقة (supermesh)، وأضف معادلة القيد التي تربط تياري الحلقتين بقيمة المصدر واتجاهه." },
            { heading: "حساب القدرة", body: "بعد إيجاد التيارات، استخرج تيار الفرع وطبّق $P=I^2R$ على المقاومة. وللمصدر، استخدم قطبيته واتجاه التيار لتحديد ما إذا كان يمتص القدرة أو يسلّمها." }
          ],
          example: {
            title: "المحاضرة 4 · تيار مقاومة",
            body: "تتضمن المحاضرة مسائل لإيجاد التيار في مقاومة $20\\,\\Omega$ بطرائق Mesh أو Nodal، ومسألة قدرة مقاومة $2\\,\\Omega$.",
            steps: ["في طريقة Mesh، اكتب KVL لكل حلقة واتفق على اتجاهات التيارات.", "للمقاومة المشتركة، استخدم $R(I_m-I_n)$ في معادلة الحلقة.", "حل النظام، ثم حدّد تيار المقاومة من تيار الحلقة أو من فرق تياري الحلقتين."]
          }
        },
        "dependent-source-analysis": {
          title: "تحليل الدوائر ذات المصادر المعتمدة",
          summary: "أضف علاقة المصدر المتحكم به إلى معادلات KCL/KVL في تحليلي العقد والحلقات.",
          sections: [
            { heading: "مصادر تعتمد على متغير في الدائرة", body: "لا تُطفأ المصادر المعتمدة ولا تُستبدل عند حل الدائرة. احتفظ برمزها في المعادلات، وعبّر عن قيمتها بدلالة تيار أو جهد التحكم: $v_s = \\mu v_x \\quad\\text{or}\\quad i_s = g v_x$." },
            { heading: "طريقة العقد مع مصدر معتمد", body: "اكتب KCL كما في الطريقة العقدية المعتادة، ثم أضف معادلة متغير التحكم بجهود العقد. حل المعادلات معاً." },
            { heading: "طريقة الحلقات مع مصدر معتمد", body: "اكتب KVL لكل حلقة، وأضف علاقة المصدر المعتمد بتيار أو جهد التحكم. إذا ظهر المصدر بين حلقتين، عالج القيد بطريقة supermesh مع معادلة التيار." }
          ],
          example: {
            title: "تتبّع متغير التحكم",
            body: "تتضمن أمثلة المحاضرة 5 مصادر متحكماً بها في مسائل Mesh وNodal.",
            steps: ["عرّف متغير التحكم $v_x$ أو $i_x$ كما في الرسم.", "اكتب KCL أو KVL مع إبقاء المصدر المعتمد في الدائرة.", "عوّض عن قيمة المصدر بتعبيره بدلالة متغير التحكم، ثم حل النظام."]
          }
        },
        "thevenin-equivalent": {
          title: "نظرية ثيفينن (Thevenin's Theorem)",
          summary: "استبدل الشبكة الخطية كما تُرى من طرفي الحمل بمصدر ثيفينن ومقاومة موصولة على التوالي.",
          sections: [
            { heading: "المكافئ", body: "أزل الحمل وحدّد طرفيه. جهد الدائرة المفتوحة هو $V_{Th}$، والمقاومة المكافئة المنظورة من الطرفين هي $R_{Th}$؛ بعد ذلك أعد توصيل الحمل: $V_{Th}=V_{OC}, \\qquad R_{Th}=\\frac{V_{OC}}{I_{SC}}$." },
            { heading: "إيجاد المقاومة المكافئة", body: "مع المصادر المستقلة فقط، عطّل مصدر الجهد بقصر ومصدر التيار بفتح، ثم احسب المقاومة المنظورة من الطرفين. مع المصادر المعتمدة، أبقها فعالة واستخدم مصدر اختبار أو النسبة $V_{OC}/I_{SC}$." },
            { heading: "القدرة العظمى", body: "في شبكة مقاومية خطية، تتحقق القدرة العظمى للحمل عندما تساوي مقاومة الحمل مقاومة ثيفينن: $R_L=R_{Th}, \\qquad P_{max}=\\frac{V_{Th}^2}{4R_{Th}}$." }
          ],
          example: {
            title: "فحص الحمل بعد تكوين مكافئ ثيفينن",
            body: "تصبح المعادلات أبسط بعد اختزال الشبكة الأصلية إلى مكافئ ثيفينن.",
            steps: ["أوجد $V_{Th}$ بين الطرفين والحمل مفصول.", "أوجد $R_{Th}$ بالطريقة المناسبة لنوع المصادر.", "أعد توصيل الحمل واستخدم $I_L=V_{Th}/(R_{Th}+R_L)$، ثم قارن $R_L$ بـ$R_{Th}$ في مسائل القدرة العظمى."]
          }
        },
        "superposition-star-delta": {
          title: "التراكب وتحويل Star–Delta",
          summary: "احسب تأثير كل مصدر مستقل على حدة، وحوّل شبكات المقاومات بين Y وΔ.",
          sections: [
            { heading: "نظرية التراكب (Superposition)", body: "احسب مساهمة كل مصدر مستقل منفرداً، ثم اجمع الجهود أو التيارات المطلوبة جبرياً. عند تفعيل مصدر واحد، استبدل مصادر الجهد المستقلة الأخرى بقصر ومصادر التيار المستقلة بفتح، ولا تُطفئ المصادر المعتمدة: $x = \\sum_{k=1}^{N} x_k$." },
            { heading: "تنبيه: القدرة", body: "لا تطبّق التراكب مباشرة على القدرة؛ احسب الجهد أو التيار الكلي أولاً، ثم احسب القدرة منه." },
            { heading: "تحويل Delta إلى Star", body: "تساوي كل مقاومة في شبكة Y حاصل ضرب مقاومتي Δ المجاورتين للعقدة مقسوماً على مجموع مقاومات Δ: $R_A=\\frac{R_{AB}R_{CA}}{R_{AB}+R_{BC}+R_{CA}}$." },
            { heading: "تحويل Star إلى Delta", body: "تساوي كل مقاومة Δ مجموع جداءات أزواج مقاومات Y مقسوماً على مقاومة Y المقابلة للضلع: $R_{AB}=R_A+R_B+\\frac{R_AR_B}{R_C}$." }
          ],
          example: {
            title: "تطبيق تحويل Star–Delta",
            body: "تعرض المحاضرة 7 تحويل Star–Delta ومسائل لإيجاد تيارات المقاومات.",
            steps: ["سمِّ مقاومات الشبكة وأطرافها كما في شكل السؤال.", "اختر اتجاه التحويل المناسب واستخدم مجموع المقاومات في المقام.", "استبدل الشبكة بمكافئها ثم أوجد التيار المطلوب باستخدام KCL/KVL أو اختزال المقاومات."]
          }
        },
        "ac-waveforms": {
          title: "الإشارات الجيبية والفيزورات",
          summary: "مثّل الإشارات الجيبية بالسعة والتردد والطور، ثم حوّلها إلى فيزورات (phasors).",
          sections: [
            { heading: "مقادير الإشارة الجيبية", body: "تُوصف الإشارة الجيبية بالسعة العظمى والتردد الزاوي والطور. التردد هو مقلوب الفترة، والتردد الزاوي يساوي $2\\pi f$: $v(t)=V_m\\cos(\\omega t+\\phi), \\quad \\omega=2\\pi f, \\quad T=\\frac{1}{f}$." },
            { heading: "الطور والتقدّم والتأخّر", body: "يزحزح الطور الموجب الموجة إلى اليسار (leading)، والسالب إلى اليمين (lagging). وحّد صيغة sine أو cosine قبل مقارنة الزوايا." },
            { heading: "الفيزور (Phasor)", body: "في الحالة الجيبية المستقرة نمثّل السعة والطور بكمية مركّبة، ونستبدل الاشتقاق والاعتماد على الزمن بعلاقات ممانعة جبرية: $V=V_m\\angle\\phi \\;\\text{(peak)} \\quad\\text{or}\\quad V=V_{rms}\\angle\\phi$." },
            { heading: "المفاعلة", body: "تتحول عناصر L وC إلى ممانعات تعتمد على التردد. في مسائل المجال الزمني، احسب الجهد والتيار باستخدام قانون العنصر واتجاه المرجع." }
          ],
          example: {
            title: "المحاضرة 9 · التردد والطور",
            body: "الإشارة المعطاة هي $v=12\\cos(60t+45^\\circ)$ على محث قيمته $0.1\\,\\mathrm{H}$.",
            steps: ["من الإشارة: $V_m=12\\,\\mathrm{V}$ و$\\omega=60\\,\\mathrm{rad/s}$ و$\\phi=45^\\circ$.", "احسب التردد من $f=\\omega/(2\\pi)$ والفترة من $T=1/f$.", "للمحث $X_L=\\omega L=6\\,\\Omega$؛ احسب تيار الفيزور من $I=V/(j\\omega L)$ مع الحفاظ على مرجع الطور."]
          }
        },
        "ac-steady-state": {
          title: "تحليل الحالة المستقرة لدوائر AC",
          summary: "استخدم الممانعات والفيزورات لحل دوائر AC بطرائق Nodal وMesh وThevenin.",
          sections: [
            { heading: "ممانعات العناصر", body: "ممانعة المقاومة حقيقية، بينما يضيف المحث والمكثف مفاعلة مركّبة. استخدم قيمة $\\omega$ المعطاة في الدائرة: $Z_R=R, \\qquad Z_L=j\\omega L, \\qquad Z_C=\\frac{1}{j\\omega C}$." },
            { heading: "تحليل العقد والحلقات في AC", body: "تظل معادلات KCL/KVL صالحة في مجال الفيزورات، لكن استبدل $R$ بالممانعة $Z$. الجهود والتيارات كميات مركبة، لذا حافظ على الطور." },
            { heading: "ممانعة الدخل", body: "اختزل الممانعات المتسلسلة والمتوازية انطلاقاً من طرفي الدخل. عند الحاجة، حدّد الجزء الحقيقي والمفاعلة من $Z=R+jX$." },
            { heading: "نظرية ثيفينن في AC", body: "يمكن تكوين مكافئ ثيفينن في مجال الفيزورات؛ استخدم ممانعة ثيفينن المركبة $Z_{Th}$ بدلاً من مقاومة DC." }
          ],
          example: {
            title: "المحاضرة 10 · تيار المحث",
            body: "تتضمن المحاضرة مسائل لإيجاد ممانعة الدخل وتيار المحث باستخدام Mesh أو Nodal أو Thevenin.",
            steps: ["حوّل كل عنصر إلى ممانعته عند التردد المعطى.", "اكتب معادلات الفيزورات بالطريقة المطلوبة وبمتغيرات مركبة.", "حل التيار المطلوب، ثم تحقّق من المقدار والزاوية ووحدات الممانعة."]
          }
        },
        "ac-power": {
          title: "قدرة AC وعامل القدرة",
          summary: "احسب القدرة الفعالة والمتفاعلة والظاهرية والمركبة باستخدام قيم RMS وعامل القدرة.",
          sections: [
            { heading: "القدرة المركبة", body: "باستخدام قيم RMS، تساوي القدرة المركبة حاصل ضرب فيزور الجهد في مرافق فيزور التيار. الجزء الحقيقي قدرة فعالة والجزء التخيلي قدرة متفاعلة: $S=P+jQ=VI^*=|S|\\angle\\phi$." },
            { heading: "عامل القدرة", body: "عامل القدرة هو $pf=P/|S|=\\cos\\phi$. يدل التيار المتأخر (lagging) عادةً على حمل حثي ($Q>0$ باصطلاح الحمل)، بينما يدل التيار المتقدم (leading) على حمل سعوي: $|S|=\\frac{P}{pf}, \\qquad Q=P\\tan\\phi$." },
            { heading: "قيمة RMS والتيار", body: "في حمل أحادي الطور، $|S|=V_{rms}I_{rms}$. استخدم قيم RMS في معادلات القدرة ولا تخلطها بقيم القمة." },
            { heading: "التحقق من توازن القدرة", body: "تتوازن القدرة المركبة الموقّعة التي تسلّمها المصادر مع القدرة التي تمتصها الأحمال وفق اصطلاح الإشارة المختار." }
          ],
          example: {
            title: "نموذج 1 · حمل عند 240 V",
            body: "يعمل حمل أحادي الطور عند $240\\,\\mathrm{V_{rms}}$، ويمتص $8\\,\\mathrm{kW}$ عند عامل قدرة متأخر مقداره 0.8.",
            steps: ["$|S|=P/pf=8/0.8=10\\,\\mathrm{kVA}$.", "زاوية الطور $\\phi=\\cos^{-1}(0.8)=36.87^\\circ$؛ إذن $Q=P\\tan\\phi=6\\,\\mathrm{kVAR}$ (متأخر).", "$I=|S|/V=10000/240=41.67\\,\\mathrm{A_{rms}}$.", "للممانعة: $|Z|=V/I=5.76\\,\\Omega$ وزاويتها $+36.87^\\circ$ وفق اصطلاح الحمل."]
          }
        },
        "components-wiring": {
          title: "مرجع العناصر والتوصيلات",
          summary: "مراجعة سريعة لرموز العناصر ووحداتها وقطبيتها قبل قراءة الدائرة أو تركيبها.",
          sections: [
            { heading: "العناصر ووحداتها", body: "تقاس المقاومة $R$ بالأوم، والمحث $L$ بالهنري، والمكثف $C$ بالفاراد. في AC، تكون ممانعات هذه العناصر بوحدة الأوم: $Z_R=R, \\qquad Z_L=j\\omega L, \\qquad Z_C=\\frac{1}{j\\omega C}$." },
            { heading: "تمييز القطبية", body: "المقاومة والمحث والمكثف السيراميكي غير قطبية عادةً. أما المكثف الإلكتروليتي فمستقطب؛ تحقق من العلامة والطرف الطويل وفق المخطط." },
            { heading: "توصيل LED", body: "تتطلب الورقة توصيل مقاومة على التوالي مع LED، كما ينبغي ألا يقل تصنيف جهد المكثف عن جهد التغذية. راجع رمز العنصر واتجاهه قبل التوصيل." }
          ],
          example: {
            title: "قراءة رمز العنصر",
            body: "استخدم صفحات الملخص المصورة لمطابقة العنصر الفعلي برمزه واتجاه قطبيته.",
            steps: ["حدّد نوع العنصر من الرمز والمرجع R/L/C.", "تحقق من الوحدة أو قطبية الطرف إذا كان العنصر مستقطباً.", "تأكد من وجود مقاومة على التوالي مع LED ومن ملاءمة تصنيف جهد المكثف."]
          }
        },
        "section-1-figures": {
          title: "القسم 1 · تدريب على المخططات",
          summary: "الملف الأصلي ممسوح ضوئياً ولم يتعرف OCR على نص المسألة؛ استخدم الرسم الأصلي لتحديد المعطيات.",
          sections: [
            { heading: "اقرأ الرسم قبل الحل", body: "لا يكشف النص المستخرج موضوع المسألة أو قيمها بدقة. افتح الرسم المرفق وحدّد العقد والفروع والمصادر والاتجاهات قبل اختيار KCL أو KVL." },
            { heading: "قالب الحل", body: "دوّن المعطيات والوحدات، وعرّف المجهولات، واختر مرجعاً للجهد واتجاهات للتيار. بعد ذلك طبّق قانون الدائرة الموافق للرموز الموجودة في الرسم." }
          ],
          example: {
            title: "طريقة الحل · قراءة القسم 1",
            body: "اترك تحديد القيم والمطلوب للرسم الأصلي لأن النص غير قابل للاستخراج.",
            steps: ["افتح صورة صفحة القسم 1 وتحقق من كل قيمة وقطبية.", "سجّل المطلوب كما يظهر في الرسم، ثم عيّن الاتجاهات المرجعية.", "اكتب معادلات KCL/KVL المناسبة وتحقق من الوحدات وتوازن القدرة."]
          }
        },
        "section-2-figures": {
          title: "القسم 2 · تدريب على المخططات",
          summary: "يعتمد ملف القسم 2 على الأشكال مع محدودية نص OCR؛ راجع الصورة لتحديد المطلوب والقيم.",
          sections: [
            { heading: "استخراج المعلومات", body: "لا تستنتج قيماً أو موضوعاً غير مقروء من OCR. استخدم صور صفحات الملف لتسجيل أسماء العقد والعناصر وقيم المصادر والمطلوب." },
            { heading: "اختيار الطريقة", body: "إذا كان المطلوب جهود العقد، فاستخدم Nodal/KCL. وإذا كان المطلوب تيارات الحلقات، فاستخدم Mesh/KVL. احسب القدرة بعد إيجاد المتغيرات المطلوبة." }
          ],
          example: {
            title: "طريقة الحل · قراءة القسم 2",
            body: "ابدأ من الرسم الفعلي لأن وصفه النصي غير مكتمل.",
            steps: ["اقرأ التوصيلات والقطبيات من الصورة.", "حدّد المتغير المطلوب والطريقة المناسبة من مفاهيم المحاضرات.", "تحقق من الإشارات واتزان القدرة قبل اعتماد النتيجة."]
          }
        },
        "section-3-nodal": {
          title: "القسم 3 · مسائل تحليل العقد",
          summary: "تطلب تمارين القسم 3 جهود العقد و$V_o$ وقدرة المقاومة أو المصادر باستخدام Nodal.",
          sections: [
            { heading: "قواعد مصدر الجهد", body: "إذا اتصل مصدر جهد بين عقدة والمرجع، يساوي جهد العقدة قيمة المصدر مع مراعاة القطبية." },
            { heading: "مطلوبات التمارين", body: "تشمل الورقة إيجاد جهود العقد، وإيجاد $V_1,V_2$، وإيجاد $V_o$ ثم القدرة المستهلكة في مقاومة $4\\,\\Omega$، ومسألة قدرة المصادر. تيار الفرع: $i_{ab}=\\frac{V_a-V_b}{R_{ab}}$." }
          ],
          example: {
            title: "التمرين 4 · الجهد والقدرة",
            body: "المطلوب في التمرين 4 هو إيجاد $V_o$ في الدائرة ثم حساب القدرة المستهلكة في مقاومة $4\\,\\Omega$.",
            steps: ["اكتب KCL لكل عقدة مجهولة باستخدام فروق الجهد على المقاومات.", "حل النظام لإيجاد $V_o$ والجهد على مقاومة $4\\,\\Omega$.", "احسب القدرة المستهلكة من $P=V_R^2/4$ أو $I_R^2(4)$."]
          }
        },
        "ac-section-11-figures": {
          title: "القسم 11 · تدريب معتمد على الصور",
          summary: "لا يحتوي OCR على نص قابل للقراءة لهذا الملف؛ استخدم صفحات القسم المصورة للتحقق من موضوع المسائل.",
          sections: [
            { heading: "ملاحظة حول المصدر", body: "الصفحات المستخرجة في هذا الملف صور فقط. لا تفترض معادلات أو إجابات؛ افتح الشكل المرجعي وحدّد المطلوب من المصدر." },
            { heading: "طريقة المراجعة", body: "استخرج الرموز والوحدات والاتجاهات من الرسم، ثم اربط السؤال بالطريقة المناسبة من موضوعات Nodal أو Mesh أو Thevenin أو AC بعد التحقق من مضمونه." }
          ],
          example: {
            title: "طريقة الحل · الرجوع إلى المصدر",
            body: "لا توجد صياغة نصية قابلة للتحقق في نسخة OCR.",
            steps: ["اقرأ صفحة المسألة من الصورة الأصلية.", "اكتب المطلوب كما هو والقيم مع وحداتها.", "حل بالطريقة الظاهرة في السؤال، ثم راجع الإشارات والنتيجة."]
          }
        }
      },
      flashcards: {
        "0": { front: "قانون أوم", back: "$V=IR$. في المقاومة، يرتبط اتجاه التيار بمرجع الجهد المختار وبقيمة المقاومة." },
        "1": { front: "اصطلاح الإشارة السالبة (Passive Sign Convention)", back: "دخول التيار إلى الطرف ذي الجهد الموجب يجعل $p=vi>0$؛ أي إن العنصر يمتص القدرة." },
        "2": { front: "القدرة المسلّمة", back: "وفق PSC، تعني $p<0$ أن العنصر يسلّم القدرة. تحقّق من سهم التيار وقطبية الجهد معاً." },
        "3": { front: "قدرة المقاومة", back: "للمقاومة: $P=VI=I^2R=V^2/R$." },
        "4": { front: "قانون كيرشوف للتيار (KCL)", back: "المجموع الجبري للتيارات عند العقدة يساوي صفراً: $\\sum I_{in}=\\sum I_{out}$." },
        "5": { front: "قانون كيرشوف للجهد (KVL)", back: "المجموع الجبري للجهود حول حلقة مغلقة يساوي صفراً: $\\sum V=0$." },
        "6": { front: "تيار المقاومة بين عقدتين", back: "من العقدة a إلى b: $I_{ab}=(V_a-V_b)/R$." },
        "7": { front: "العقدة المرجعية", back: "جهد الأرضي المختار يساوي 0 V؛ وتقاس جميع جهود العقد المجهولة بالنسبة إليه." },
        "8": { front: "مصدر جهد متصل بالمرجع", back: "إذا وصل مصدر جهد عقدةً بالمرجع مباشرةً، يحدّد جهد العقدة وفق قطبية المصدر." },
        "9": { front: "مقاومة مشتركة بين حلقتين", back: "إذا اشتركت تيارات الحلقتين في مقاومة R، يكون هبوطها في الحلقة 1 هو $R(I_1-I_2)$ عند اتساق الاتجاهات." },
        "10": { front: "الحلقة الفائقة (Supermesh)", back: "عند وجود مصدر تيار بين حلقتين، اكتب KVL حول المسار الخارجي للحلقة الفائقة وأضف قيد مصدر التيار." },
        "11": { front: "المصدر المعتمد", back: "أبقِ المصدر المعتمد فعالاً، وأضف علاقة الجهد أو التيار المتحكم به إلى معادلات KCL/KVL." },
        "12": { front: "مبدأ التراكب (Superposition)", back: "احسب مساهمة كل مصدر مستقل على حدة، ثم اجمع استجابات الجهد أو التيار جبرياً." },
        "13": { front: "تعطيل مصدر جهد مثالي", back: "اجعل قيمته 0 V واستبدله بقصر كهربائي." },
        "14": { front: "تعطيل مصدر تيار مثالي", back: "اجعل قيمته 0 A واستبدله بدائرة مفتوحة." },
        "15": { front: "التراكب والمصادر المعتمدة", back: "لا تعطّل المصادر المعتمدة عند حساب مساهمة مصدر مستقل منفرد." },
        "16": { front: "التراكب والقدرة", back: "لا تطبّق التراكب على القدرة. اجمع مساهمات الجهد أو التيار أولاً، ثم احسب القدرة." },
        "17": { front: "جهد ثيفينن", back: "جهد ثيفينن عند طرفي الحمل هو $V_{Th}=V_{OC}$." },
        "18": { front: "مقاومة ثيفينن بطريقة الدائرة المفتوحة والقصر", back: "في شبكة خطية: $R_{Th}=V_{OC}/I_{SC}$." },
        "19": { front: "المصادر المستقلة في مكافئ ثيفينن", back: "عطّل المصادر المستقلة (مصدر V ← قصر، ومصدر I ← فتح) لإيجاد المقاومة المنظورة من الطرفين." },
        "20": { front: "المصادر المعتمدة في مكافئ ثيفينن", back: "أبقِ المصادر المعتمدة فعّالة، واستخدم مصدر اختبار أو $V_{OC}/I_{SC}$." },
        "21": { front: "تيار الحمل في مكافئ ثيفينن", back: "$I_L=V_{Th}/(R_{Th}+R_L)$ لمكافئ ثيفينن المقاومي." },
        "22": { front: "نقل القدرة العظمى", back: "في شبكة مقاومية، $R_L=R_{Th}$ و$P_{max}=V_{Th}^2/(4R_{Th})$." },
        "23": { front: "تحويل Delta إلى Star: فرع A", back: "$R_A=R_{AB}R_{CA}/(R_{AB}+R_{BC}+R_{CA})$؛ البسط هو حاصل ضرب مقاومتي Δ المتصلتين بالعقدة A." },
        "24": { front: "تحويل Star إلى Delta: الضلع AB", back: "$R_{AB}=R_A+R_B+(R_AR_B/R_C)$؛ استخدم الصيغ الدورية للضلعين BC وCA." },
        "25": { front: "تردد الإشارة الجيبية", back: "$\\omega=2\\pi f$ و$T=1/f$." },
        "26": { front: "الموجة الجيبية", back: "في $v(t)=V_m\\cos(\\omega t+\\phi)$، تمثل $V_m$ سعة القمة و$\\omega$ التردد الزاوي و$\\phi$ الطور." },
        "27": { front: "قيمة RMS للموجة الجيبية", back: "$V_{rms}=V_m/\\sqrt{2}$ و$I_{rms}=I_m/\\sqrt{2}$." },
        "28": { front: "ممانعة المحث", back: "$Z_L=j\\omega L$ و$X_L=\\omega L$." },
        "29": { front: "ممانعة المكثف", back: "$Z_C=1/(j\\omega C)=-j/(\\omega C)$ و$X_C=1/(\\omega C)$." },
        "30": { front: "ممانعة المقاومة", back: "$Z_R=R$؛ جهد المقاومة وتيارها متوافقان في الطور." },
        "31": { front: "قانون أوم للفيزورات في AC", back: "$\\mathbf{V}=Z\\mathbf{I}$، حيث تمثل $Z$ الممانعة المركبة و$\\mathbf{V}$ و$\\mathbf{I}$ فيزوري الجهد والتيار." },
        "32": { front: "القدرة المركبة", back: "$S=VI^*=P+jQ$ باستخدام فيزورات RMS؛ وحداتها VA وW وvar." },
        "33": { front: "عامل القدرة", back: "$pf=P/|S|=\\cos\\phi$." },
        "34": { front: "مثلث القدرة", back: "$|S|=\\sqrt{P^2+Q^2}$ و$Q=P\\tan\\phi$." },
        "35": { front: "عامل قدرة متأخر", back: "يتأخر التيار عن الجهد؛ ويكون للحمل الحثي المعتاد قدرة متفاعلة موجبة وفق اصطلاح الحمل." },
        "36": { front: "القدرة الظاهرية أحادية الطور", back: "$|S|=V_{rms}I_{rms}$." },
        "37": { front: "اتزان القدرة المركبة", back: "يتزن مجموع القدرة المركبة الموقّعة المسلّمة والممتصة: $\\sum S=0$." },
        "38": { front: "المكثف الإلكتروليتي", back: "عنصر مستقطب؛ حدّد الطرفين الموجب والسالب المعلّمين والتزم بقطبية الدائرة." },
        "39": { front: "مقاومة LED المتسلسلة", back: "يتطلب مرجع العناصر مقاومة على التوالي مع LED؛ تحقّق من جهد التغذية وتصنيفات العناصر." }
      },
      questions: {
        "lecture2-power": {
          title: "القدرة التي يسلّمها أو يمتصها كل عنصر",
          topic: "المحاضرة 2 · قانون أوم والقدرة",
          prompt: "أوجد القدرة التي يسلّمها أو يمتصها كل عنصر في الدائرة الموضحة، مع استخدام قطبيات الجهد واتجاهات التيار المبينة.",
          required: ["أوجد تيارات الحلقات الموضحة في الرسم.", "أوجد جهد الفرع المشار إليه.", "احسب قدرة كل عنصر وصنّفها."],
          solution: ["المعادلتان المستخرجتان هما $-100+3I_1+2I_2+40=0$ و$I_1+5=I_2$.", "بالحل نحصل على $I_1=10\\,\\mathrm{A}$ و$I_2=15\\,\\mathrm{A}$؛ وتعرض الصفحة التالية $V_x=70\\,\\mathrm{V}$.", "استخدم قطبية الرسم ومراجع التيار مع $p=vi$. القدرة الموجبة ممتصة والسالبة مسلّمة."]
        },
        "lecture2-dependent-power": {
          title: "القدرة في دائرة ذات مصدر معتمد",
          topic: "المحاضرة 2 · المصادر المعتمدة",
          prompt: "أوجد القدرة التي يسلّمها أو يمتصها كل عنصر في الدائرة التي تضم مصدر التيار 45 A ومصدر الجهد المعتمد.",
          required: ["أوجد تيار التحكم $i_x$.", "أوجد جهد المصدر المعتمد وتيارات المقاومات.", "صنّف قدرة كل عنصر باستخدام القطبيات الموضحة."],
          solution: ["من KVL للحلقة اليمنى، $i_x=15\\,\\mathrm{A}$ والجهد عبر مصدر التيار هو $90\\,\\mathrm{V}$.", "جهد المصدر المعتمد هو $2i_x=30\\,\\mathrm{V}$؛ استخدم قانون أوم لإيجاد تيارات المقاومات.", "يعرض جدول القدرة المستخرج مجموعاً مقداره $4050\\,\\mathrm{W}$ للقدرة المسلّمة والممتصة. طبّق الإشارات المبينة لكل عنصر."]
        },
        "lecture2-power-network": {
          title: "القدرة في شبكة متعددة المصادر",
          topic: "المحاضرة 2 · القدرة وPSC",
          prompt: "أوجد القدرة التي يسلّمها أو يمتصها كل عنصر في الدائرة متعددة المصادر الموضحة.",
          required: ["أوجد تيارات العقد والفروع.", "أوجد جهد كل عنصر وفق القطبية المحددة.", "احسب قدرات العناصر وصنّفها."],
          solution: ["استخدم KCL عند العقد المسماة لإيجاد تيارات الفروع المشار إليها.", "طبّق KVL وقانون أوم لتحديد جهد كل مقاومة ومصدر.", "لكل عنصر استخدم $p=vi$ وفق اصطلاح الإشارة السالبة، ثم تحقّق من اتزان القدرة الكلية."]
        },
        "lecture3-power-1": {
          title: "تحليل عقدي وقدرة العناصر · التمرين 1",
          topic: "المحاضرة 3 · تحليل العقد",
          prompt: "استخدم تحليل العقد (Nodal Analysis) لإيجاد القدرة التي يسلّمها أو يمتصها كل عنصر في دائرة المحاضرة الأولى.",
          required: ["أوجد جهود العقد المجهولة.", "احسب تيارات الفروع.", "أوجد قدرة كل عنصر وصنّفها."],
          solution: ["اختر العقدة المرجعية واكتب KCL عند العقد الثلاث المجهولة.", "حل معادلات العقد واستخدم فروق جهد الفروع لإيجاد التيارات.", "طبّق $p=vi$ وفق قطبية التيار والجهد المبينة، وتحقّق من اتزان القدرة الكلية."]
        },
        "lecture3-power-2": {
          title: "تحليل عقدي وقدرة العناصر · التمرين 2",
          topic: "المحاضرة 3 · تحليل العقد",
          prompt: "استخدم تحليل العقد لإيجاد القدرة التي يسلّمها أو يمتصها كل عنصر في دائرة المحاضرة الثانية.",
          required: ["استخدم قيود مصادر الجهد والعقدة المرجعية.", "أوجد جهد العقدة أو العقد المجهولة وتيارات الفروع.", "صنّف قدرة كل مصدر ومقاومة."],
          solution: ["حدّد جهود العقد المثبتة بواسطة مصادر الجهد المؤرضة.", "اكتب KCL عند العقدة المتبقية واحسب تيارات الفروع.", "استخدم المراجع المحددة لحساب القدرة بإشارتها، وتحقّق من تساوي مجموع القدرة المسلّمة والممتصة."]
        },
        "lecture3-nodal": {
          title: "إيجاد التيار في مقاومة 20 Ω",
          topic: "المحاضرة 3 · تحليل الجهد العقدي",
          prompt: "استخدم تحليل الجهد العقدي للدائرة في مذكرة المحاضرة، وأوجد التيار في مقاومة $20\\,\\Omega$ المشار إليها.",
          required: ["اختر العقدة المرجعية.", "اكتب KCL عند كل عقدة مجهولة.", "احسب تيار فرع $20\\,\\Omega$."],
          solution: ["عيّن جهود العقد بالنسبة إلى المرجع المختار.", "اكتب KCL عند العقد غير المرجعية مستخدماً $i=(V_a-V_b)/R$.", "استخدم فرق الجهد المحسوب على مقاومة $20\\,\\Omega$: $I_{20}=V_{20}/20$. خذ قطبية الفرع من الرسم."]
        },
        "lecture4-power-elements": {
          title: "تحليل الحلقات وقدرة العناصر",
          topic: "المحاضرة 4 · تحليل الحلقات",
          prompt: "أوجد القدرة التي يسلّمها أو يمتصها كل عنصر في دائرة الحلقات الثلاث.",
          required: ["اكتب معادلات KVL للحلقات المستقلة.", "أوجد تيارات الحلقات الثلاث.", "أوجد القدرة الموقّعة لكل عنصر وتحقّق من حفظ القدرة."],
          solution: ["اكتب معادلة KVL لكل حلقة مع مراعاة فرق التيار في المقاومات المشتركة.", "حل المعادلات المتزامنة واستخرج تيار كل فرع.", "استخدم القطبيات المحددة والعلاقة $p=vi$؛ وتحقّق من أن مجموع قدرات العناصر جبرياً يساوي صفراً."]
        },
        "lecture4-nodal-20": {
          title: "تيار الحمل 20 Ω بتحليل العقد",
          topic: "المحاضرة 4 · تحليل العقد",
          prompt: "استخدم تحليل العقد لإيجاد التيار في مقاومة $20\\,\\Omega$ المشار إليها.",
          required: ["اختر عقدة مرجعية وسمِّ جهود العقد المجهولة.", "اكتب KCL عند العقد غير المرجعية.", "احسب التيار في حمل $20\\,\\Omega$."],
          solution: ["كوّن معادلات العقد من توصيلات المصادر والمقاومات.", "حل المعادلات المتزامنة لإيجاد الجهد على الحمل.", "استخدم $I_{20}=V_{20}/20\\,\\Omega$ مع اتجاه التيار الموضح."]
        },
        "lecture4-mesh-20": {
          title: "تيار الحمل 20 Ω بتحليل الحلقات",
          topic: "المحاضرة 4 · تحليل الحلقات",
          prompt: "استخدم تحليل الحلقات لإيجاد التيار في مقاومة $20\\,\\Omega$ المشار إليها نفسها.",
          required: ["عرّف تيارات الحلقات وطبّق KVL.", "أدرج قيد مصدر التيار.", "استخرج تيار الحمل من تيارات الحلقات."],
          solution: ["اكتب KVL للحلقات المستقلة واستخدم قيد المصدر للحلقة الثالثة.", "حل تيارات الحلقات.", "اربط تيار فرع الحمل بفرق تيارات الحلقات المناسبة، وتحقّق من اتجاهه المرجعي."]
        },
        "lecture4-mesh": {
          title: "تيار الحلقة وقدرة المقاومة",
          topic: "المحاضرة 4 · تحليل الحلقات",
          prompt: "استخدم تحليل الحلقات لإيجاد القدرة المبددة في مقاومة $2\\,\\Omega$ الموضحة بدائرة المحاضرة.",
          required: ["عرّف تيار حلقة لكل حلقة مستقلة.", "حل معادلات الحلقات.", "أوجد تيار المقاومة وقدرتها المبددة."],
          solution: ["اكتب KVL حول كل حلقة مستقلة، مع مراعاة فرق تيار المقاومة المشتركة.", "حل تيارات الحلقات معاً.", "أوجد تيار مقاومة $2\\,\\Omega$ واحسب $P=I_R^2(2)$. يوضح الرسم الممسوح توصيلاتها وقيم المصادر."]
        },
        "lecture5-nodal-dependent-1": {
          title: "قدرة مصدر معتمد بتحليل العقد",
          topic: "المحاضرة 5 · تحليل العقد",
          prompt: "استخدم تحليل العقد للدائرة الأولى ذات المصدر المعتمد، وأوجد القدرة التي يسلّمها أو يمتصها كل عنصر.",
          required: ["عرّف متغير التحكم وعلاقة المصدر المعتمد.", "اكتب KCL عند العقد المجهولة.", "احسب قدرات العناصر وصنّف كل مصدر."],
          solution: ["أبقِ المصدر المعتمد فعالاً وعبّر عن قيمته بدلالة متغير التحكم.", "استخدم قيود المصادر مع KCL لإيجاد جهود العقد.", "احسب تيارات الفروع والقدرات الموقّعة وفق اصطلاح الإشارة السالبة."]
        },
        "lecture5-mesh-dependent-1": {
          title: "قدرة مصدر معتمد بتحليل الحلقات",
          topic: "المحاضرة 5 · تحليل الحلقات",
          prompt: "استخدم تحليل الحلقات للدائرة الأولى ذات المصدر المعتمد، وأوجد القدرة التي يسلّمها أو يمتصها كل عنصر.",
          required: ["عرّف تيارات الحلقات وتيار التحكم.", "اكتب KVL وقيد المصدر المعتمد.", "احسب قدرات العناصر وصنّفها."],
          solution: ["أبقِ المصدر المعتمد فعالاً واربط متغير التحكم بتيارات الحلقات.", "اكتب KVL لكل حلقة مستقلة وحل المعادلات الناتجة.", "استخدم تيارات الفروع وجهود العناصر واصطلاح الإشارة السالبة لتحديد القدرة."]
        },
        "lecture5-nodal-dependent-2": {
          title: "شبكة بمصدر معتمد بتحليل العقد",
          topic: "المحاضرة 5 · تحليل العقد",
          prompt: "استخدم تحليل العقد للدائرة الثانية ذات المصدر المعتمد، وأوجد القدرة التي يسلّمها أو يمتصها كل عنصر.",
          required: ["اختر العقدة المرجعية وحدّد متغير التحكم للمصدر المعتمد.", "اكتب KCL مع تضمين قيود المصادر.", "احسب القدرة الموقّعة لكل عنصر."],
          solution: ["اكتب معادلات العقد باستخدام المصادر المستقلة وعلاقة المصدر المعتمد الموضحة.", "حل المعادلات لإيجاد جهود العقد، ثم احسب تيارات الفروع.", "استخدم $p=vi$ وفق المراجع المبينة لتصنيف قدرة كل عنصر."]
        },
        "lecture5-mesh-dependent-2": {
          title: "شبكة بمصدر معتمد بتحليل الحلقات",
          topic: "المحاضرة 5 · تحليل الحلقات",
          prompt: "استخدم تحليل الحلقات للدائرة الثانية ذات المصدر المعتمد، وأوجد القدرة التي يسلّمها أو يمتصها كل عنصر.",
          required: ["عرّف تيارات حلقات متسقة.", "اكتب KVL ومعادلة التحكم بالمصدر المعتمد.", "أوجد قدرات العناصر وتحقّق من اتزان القدرة."],
          solution: ["اكتب KVL حول كل حلقة مستقلة وأدرج معادلة المصدر المعتمد.", "حل المعادلات المتزامنة لإيجاد تيارات الحلقات.", "احسب القدرة الموقّعة لكل عنصر وتحقّق من اتزان القدرة المسلّمة والممتصة."]
        },
        "lecture6-thevenin": {
          title: "تيار مقاومة باستخدام ثيفينن",
          topic: "المحاضرة 6 · تحليل ثيفينن",
          prompt: "استخدم نظرية ثيفينن لإيجاد التيار في مقاومة $2\\,\\Omega$ المشار إليها بدائرة المحاضرة.",
          required: ["حدّد طرفي الحمل وأزله.", "أوجد $V_{Th}$ و$R_{Th}$.", "أعد توصيل الحمل واحسب تياره."],
          solution: ["أزل حمل $2\\,\\Omega$ واحسب جهد الدائرة المفتوحة بين طرفيه.", "أوجد المقاومة المكافئة المنظورة من الطرفين، مع الإبقاء على أي مصدر معتمد أو استخدام مصدر اختبار عند الحاجة.", "أعد توصيل الحمل واستخدم $I_L=V_{Th}/(R_{Th}+2\\,\\Omega)$، مع تحديد الاتجاه وفق القطبية المختارة."]
        },
        "lecture6-thevenin-20": {
          title: "تيار حمل 20 Ω باستخدام ثيفينن",
          topic: "المحاضرة 6 · تحليل ثيفينن",
          prompt: "استخدم نظرية ثيفينن لإيجاد التيار في مقاومة $20\\,\\Omega$ المشار إليها.",
          required: ["أزل الحمل وأوجد جهد الدائرة المفتوحة بين طرفيه.", "أوجد مقاومة ثيفينن المنظورة من الحمل.", "أعد توصيل حمل $20\\,\\Omega$ واحسب تياره."],
          solution: ["أوجد $V_{Th}$ بين طرفي الحمل بعد إزالته.", "عطّل المصادر المستقلة واحسب $R_{Th}$ عند الطرفين.", "استخدم $I_{20}=V_{Th}/(R_{Th}+20\\,\\Omega)$ مع الاتجاه المحدد."]
        },
        "lecture7-superposition": {
          title: "تيار كل مقاومة باستخدام التراكب",
          topic: "المحاضرة 7 · التراكب",
          prompt: "أوجد التيار في كل مقاومة من شبكة المقاومات ذات مصدر 360 V باستخدام مبدأ التراكب.",
          required: ["ادرس تأثير كل مصدر مستقل على حدة.", "عطّل مصادر الجهد والتيار المستقلة الأخرى بالطريقة الصحيحة.", "اجمع مساهمات التيار في كل مقاومة جبرياً."],
          solution: ["لكل مساهمة مصدر مستقل، استبدل مصادر الجهد المثالية الأخرى بقصر ومصادر التيار المثالية الأخرى بفتح.", "حل شبكة المقاومات الناتجة لإيجاد تيار كل فرع لكل حالة.", "اجمع مساهمات التيار الموقّعة. لا تجمع القدرة بالتراكب؛ احسبها بعد إيجاد الجهد أو التيار الكلي."]
        },
        "lecture9-inductor": {
          title: "إشارة جيبية موصولة بمحث",
          topic: "المحاضرة 9 · الجهد الجيبي",
          prompt: "طُبّق الجهد $v=12\\cos(60t+45^\\circ)$ على محث قيمته $0.1\\,\\mathrm{H}$. أوجد تياره وفق اصطلاح المراجع في المصدر.",
          required: ["حدّد السعة والطور والتردد الزاوي.", "أوجد المفاعلة الحثية.", "أوجد مقدار التيار وطورَه."],
          solution: ["فيزور الجهد هو $12\\angle45^\\circ$ V peak، و$\\omega=60\\,\\mathrm{rad/s}$.", "$X_L=\\omega L=60(0.1)=6\\,\\Omega$.", "$I=V/(jX_L)=2\\angle(-45^\\circ)$ A peak؛ يتأخر تيار المحث عن الجهد بمقدار $90^\\circ$. حوّل قيمة القمة إلى RMS فقط إذا طُلب ذلك."]
        },
        "lecture9-capacitor": {
          title: "إشارة جيبية موصولة بمكثف",
          topic: "المحاضرة 9 · المفاعلة السعوية",
          prompt: "طُبّق الجهد $v=25\\sin(100t-15^\\circ)$ على مكثف قيمته $50\\,\\mu\\mathrm{F}$. أوجد تياره في الحالة المستقرة.",
          required: ["أوجد مفاعلة المكثف عند $\\omega=100\\,\\mathrm{rad/s}$.", "حوّل المصدر إلى فيزور باستخدام مرجع الجيب المعطى.", "أوجد مقدار التيار وطورَه وصيغته في المجال الزمني."],
          solution: ["$X_C=1/(\\omega C)=1/(100\\cdot50\\,\\mu\\mathrm{F})=200\\,\\Omega$.", "باستخدام فيزور المصدر وفق مرجع الجيب، $I=V/(-jX_C)=0.125\\angle75^\\circ\\,\\mathrm{A}$.", "إذن $i(t)=0.125\\sin(100t+75^\\circ)\\,\\mathrm{A}$."]
        },
        "lecture9-rc-current": {
          title: "إيجاد التيار في دائرة RC",
          topic: "المحاضرة 9 · ممانعة AC",
          prompt: "أوجد $i(t)$ لدائرة RC متسلسلة كما في الشكل، باستخدام المصدر وقيم العناصر الموضحة في المحاضرة.",
          required: ["أوجد $X_C$ والممانعة المركبة الكلية.", "أوجد فيزور التيار من جهد المصدر.", "حوّل التيار إلى المجال الزمني."],
          solution: ["عند $\\omega=4\\,\\mathrm{rad/s}$، يعطي الشكل $Z=5-j2.5\\,\\Omega$.", "$I=10\\angle0^\\circ/(5-j2.5)=1.7889\\angle26.565^\\circ\\,\\mathrm{A}$.", "$i(t)=1.7889\\cos(4t+26.565^\\circ)\\,\\mathrm{A}$."]
        },
        "lecture9-input-impedance": {
          title: "إيجاد ممانعة الدخل في AC",
          topic: "المحاضرة 9 · ممانعة الدخل",
          prompt: "أوجد ممانعة الدخل للدائرة الموضحة عند $\\omega=50\\,\\mathrm{rad/s}$.",
          required: ["حوّل كل عنصر R وL وC إلى ممانعة مركبة.", "اختزل الشبكة بتجميع التوالي والتوازي.", "اكتب $Z_{in}$ بالصورة الديكارتية."],
          solution: ["تعطي المحاضرة $Z_1=-j10\\,\\Omega$ و$Z_2=3-j2\\,\\Omega$ و$Z_3=8+j10\\,\\Omega$.", "$Z_{in}=Z_1+(Z_2Z_3)/(Z_2+Z_3)$.", "النتيجة المستخرجة هي $Z_{in}=3.22-j11.07\\,\\Omega$."]
        },
        "lecture10-input-impedance": {
          title: "ممانعة دخل شبكة RLC",
          topic: "المحاضرة 10 · الحالة المستقرة الجيبية",
          prompt: "أوجد ممانعة الدخل للدائرة الموضحة عند $\\omega=50\\,\\mathrm{rad/s}$.",
          required: ["حوّل كل عنصر إلى ممانعته المركبة.", "اختزل شبكة التوالي والتوازي.", "اكتب $Z_{in}$ بالصورة الديكارتية."],
          solution: ["ممانعات العناصر هي $Z_1=-j10\\,\\Omega$ و$Z_2=3-j2\\,\\Omega$ و$Z_3=8+j10\\,\\Omega$.", "$Z_{in}=Z_1+(Z_2Z_3)/(Z_2+Z_3)$.", "نتيجة المحاضرة هي $Z_{in}=3.22-j11.07\\,\\Omega$."]
        },
        "lecture10-resistance-reactance": {
          title: "إيجاد المقاومة والمفاعلة من إشارات جيبية",
          topic: "المحاضرة 10 · الممانعة",
          prompt: "إذا كان $v=200\\sin(100t+52^\\circ)$ و$i=10\\sin(100t+108^\\circ)$، فأوجد مقاومة الدائرة ومفاعلتها.",
          required: ["أوجد مقدار الممانعة وطورها من $V/I$.", "حوّل الممانعة إلى الصورة الديكارتية.", "حدّد ما إذا كانت المفاعلة حثية أم سعوية."],
          solution: ["$Z=(200\\angle52^\\circ)/(10\\angle108^\\circ)=20\\angle(-56^\\circ)\\,\\Omega$.", "$R=20\\cos56^\\circ=11.18\\,\\Omega$ و$X=20\\sin(-56^\\circ)=-16.58\\,\\Omega$.", "المفاعلة السالبة سعوية، لذا $Z=11.18-j16.58\\,\\Omega$."]
        },
        "lecture10-branch-currents": {
          title: "إيجاد تيار المصدر وتيارات الفروع",
          topic: "المحاضرة 10 · تقسيم تيار AC",
          prompt: "أوجد تيار المصدر $i_s$ وتياري الفرعين $i_1$ و$i_2$ في شبكة AC الموضحة.",
          required: ["احسب مفاعلة المحث والمكثف عند التردد المعطى.", "أوجد ممانعتي الفرعين وفيزوري تياريهما.", "اجمع تياري الفرعين كفيزورين لإيجاد $i_s$."],
          solution: ["عند $\\omega=10000\\,\\mathrm{rad/s}$، ممانعتا الفرعين هما $Z_1=8+j6\\,\\Omega$ و$Z_2=3-j4\\,\\Omega$.", "$I_1=5\\angle-36.87^\\circ\\,\\mathrm{A}$ و$I_2=10\\angle53.13^\\circ\\,\\mathrm{A}$.", "$I_s=I_1+I_2=11.18\\angle26.565^\\circ\\,\\mathrm{A}$."]
        },
        "lecture10-mesh-inductor": {
          title: "تيار المحث بتحليل الحلقات",
          topic: "المحاضرة 10 · تحليل الحلقات",
          prompt: "حدّد تيار المحث في دائرة AC الموضحة باستخدام تحليل الحلقات.",
          required: ["حوّل المحثين والمكثف إلى ممانعات مركبة.", "اكتب معادلتي الحلقات المركبتين.", "حل فيزور تيار المحث."],
          solution: ["استخدم $Z_{L1}=j8\\,\\Omega$ و$Z_C=-j6\\,\\Omega$ في معادلات الحلقات.", "حل معادلات الفيزور المتزامنة وخذ فرق التيار في المحث المشترك.", "نتيجة المحاضرة هي $I_L=6.096\\angle-32.13^\\circ\\,\\mathrm{A}$."]
        },
        "lecture10-nodal-inductor": {
          title: "تيار المحث بتحليل العقد",
          topic: "المحاضرة 10 · تحليل العقد",
          prompt: "حدّد تيار المحث في دائرة AC نفسها باستخدام تحليل العقد.",
          required: ["اكتب KCL المركب عند العقدة المجهولة.", "أوجد فيزور جهد العقدة.", "أوجد تيار المحث من جهده وممانعته."],
          solution: ["استخدم مواصليات الفروع المقابلة لـ$3\\,\\Omega$ و$j8\\,\\Omega$ و$-j6\\,\\Omega$.", "حل معادلة العقدة لإيجاد $V_1$.", "نتيجة المحاضرة هي $I_L=V_1/(j8)=6.096\\angle-32.13^\\circ\\,\\mathrm{A}$."]
        },
        "lecture10-thevenin-inductor": {
          title: "تيار المحث باستخدام ثيفينن",
          topic: "المحاضرة 10 · تحليل ثيفينن",
          prompt: "أوجد تيار المحث في دائرة AC نفسها باستخدام نظرية ثيفينن.",
          required: ["أزل حمل المحث وأوجد جهد ثيفينن للدائرة المفتوحة.", "أوجد ممانعة ثيفينن المركبة عند الطرفين.", "أعد توصيل المحث واحسب فيزور تياره."],
          solution: ["أوجد $V_{Th}$ بين طرفي المحث بعد إزالة الحمل.", "عطّل المصادر المستقلة واحسب الممانعة المركبة المنظورة من الطرفين.", "أعد توصيل $j8\\,\\Omega$ واستخدم $I_L=V_{Th}/(Z_{Th}+j8\\,\\Omega)$."]
        },
        "lecture11-load-power": {
          title: "القدرة المركبة وممانعة الحمل",
          topic: "المحاضرة 11 · القدرة المركبة",
          prompt: "يعمل حمل عند $240\\,\\mathrm{V_{rms}}$ ويمتص $8\\,\\mathrm{kW}$ عند عامل قدرة متأخر مقداره 0.8. أوجد قدرته المركبة وممانعته.",
          required: ["أوجد القدرة الظاهرية والمتفاعلة.", "أوجد تيار الحمل الفعال RMS.", "أوجد ممانعة الحمل بالصيغتين القطبية والديكارتية."],
          solution: ["$|S|=P/pf=10\\,\\mathrm{kVA}$، وبما أن $\\phi=\\cos^{-1}(0.8)$ متأخر، فإن $Q=6\\,\\mathrm{kVAR}$؛ لذا $S=8+j6\\,\\mathrm{kVA}$.", "$I=P/(V\\,pf)=41.67\\,\\mathrm{A_{rms}}$.", "$Z=V/I=5.76\\angle36.87^\\circ=4.608+j3.456\\,\\Omega$."]
        },
        "lecture11-source-load-power": {
          title: "قدرة الحمل والمصدر في خط AC",
          topic: "المحاضرة 11 · القدرة المركبة",
          prompt: "يُغذّى حمل ممانعته $39+j26\\,\\Omega$ عبر خط ممانعته $1+j4\\,\\Omega$ من مصدر $250\\,\\mathrm{V_{rms}}$. أوجد تيار الحمل وجهده وقدرته، والقدرة التي يسلّمها المصدر.",
          required: ["أوجد الممانعة الكلية وفيزور تيار الحمل.", "أوجد جهد الحمل وقدرتيه الفعالة والمتفاعلة.", "أوجد القدرة الفعالة والمتفاعلة التي يسلّمها المصدر."],
          solution: ["$Z_T=(39+j26)+(1+j4)=40+j30\\,\\Omega$ و$I_L=250/(40+j30)=5\\angle-36.87^\\circ\\,\\mathrm{A}$.", "$V_L=I_L(39+j26)=234.36\\angle-3.18^\\circ\\,\\mathrm{V}$؛ و$P_L=975\\,\\mathrm{W}$ و$Q_L=650\\,\\mathrm{var}$.", "يسلّم المصدر $P_s=1000\\,\\mathrm{W}$ و$Q_s=750\\,\\mathrm{var}$."]
        },
        "section3-nodal-2": {
          title: "القسم 3 · جهود العقد · التمرين 2",
          topic: "الأقسام · تحليل العقد",
          prompt: "أوجد جهود العقد في الدائرة ذات العقدتين في القسم 3، التمرين 2.",
          required: ["اختر العقدة المرجعية.", "اكتب KCL عند العقدتين 1 و2.", "حل لإيجاد جهدي العقدتين."],
          solution: ["اجعل الموصل السفلي مرجعاً وسمِّ جهدي العقدتين المجهولين.", "اكتب KCL باستخدام فروع $2\\,\\Omega$ و$6\\,\\Omega$ و$7\\,\\Omega$ ومصدري $1\\,\\mathrm{A}$ و$4\\,\\mathrm{A}$.", "حل المعادلتين المتزامنتين وأبلغ عن جهدي العقدتين."]
        },
        "section3-nodal-3": {
          title: "القسم 3 · إيجاد $V_1$ و$V_2$ · التمرين 3",
          topic: "الأقسام · تحليل العقد",
          prompt: "أوجد جهدي العقدتين $V_1$ و$V_2$ في دائرة القسم 3، التمرين 3.",
          required: ["اختر العقدة المرجعية.", "اكتب معادلات العقد مع مصدري $12\\,\\mathrm{A}$ و$6\\,\\mathrm{A}$.", "حل لإيجاد $V_1$ و$V_2$."],
          solution: ["استخدم العقدة السفلية مرجعاً، وعبّر عن تيارات المقاومات بفروق الجهد مقسومة على المقاومة.", "اكتب KCL عند العقدتين $V_1$ و$V_2$ مستخدماً الفروع $10\\,\\Omega$ و$5\\,\\Omega$ و$4\\,\\Omega$ و$2\\,\\Omega$.", "حل المعادلتين المتزامنتين لإيجاد $V_1$ و$V_2$."]
        },
        "section3-nodal-4": {
          title: "القسم 3 · قدرة المقاومة · التمرين 4",
          topic: "الأقسام · تحليل العقد والقدرة",
          prompt: "استخدم تحليل العقد لإيجاد $V_o$ في القسم 3، التمرين 4، ثم أوجد القدرة المستهلكة في مقاومة 4 Ω.",
          required: ["أوجد جهد العقدة المسمّاة $V_o$.", "حدّد الجهد عبر مقاومة 4 Ω.", "احسب القدرة المستهلكة فيها."],
          solution: ["اكتب KCL عند العقد المجهولة باستخدام قيم المصادر والمقاومات الموضحة.", "استخدم مرجع الجهد المحدد لإيجاد الجهد على مقاومة 4 Ω.", "احسب $P_4=V_4^2/(4\\,\\Omega)$."]
        },
        "section3-nodal-5": {
          title: "القسم 3 · قدرة المصادر · التمرين 5",
          topic: "الأقسام · تحليل العقد والقدرة",
          prompt: "أوجد جهود العقد في القسم 3، التمرين 5، ثم أوجد قدرة كل مصدر.",
          required: ["اكتب قيد المصدر ومعادلات KCL العقدية.", "أوجد جهود العقد وتيارات المصادر.", "صنّف قدرة كل مصدر."],
          solution: ["استخدم المرجع المحدد وأدرج قيد مصدر $2\\,\\mathrm{V}$ في معادلات العقد.", "حل جهود العقد واحسب التيار المار في كل مصدر.", "طبّق اصطلاح الإشارة السالبة لتحديد ما إذا كان كل مصدر يسلّم القدرة أو يمتصها."]
        },
        "section5-nodal": {
          title: "القسم 5 · طريقة الجهد العقدي",
          topic: "الأقسام · KCL",
          prompt: "طبّق طريقة الجهد العقدي في القسم 5 على مخطط الدائرة. اكتب KCL عند العقد المسمّاة وأوجد كميات العقد المطلوبة.",
          required: ["اختر العقدة المرجعية.", "اكتب KCL عند العقدتين a وb.", "أوجد الجهود أو التيارات أو القدرة المطلوبة."],
          solution: ["عبّر عن تيار كل مقاومة بفرق جهد طرفيها مقسوماً على مقاومتها.", "استخدم شرط مصدر الجهد المتصل بالمرجع إن وجد، وأدرج قيود المصادر المعتمدة.", "حل معادلات العقد واستخدم النتائج لحساب كمية الفرع المطلوبة."]
        },
        "section6-thevenin": {
          title: "القسم 6 · مكافئ ثيفينن",
          topic: "الأقسام · نظرية ثيفينن",
          prompt: "أوجد مكافئ ثيفينن عند الطرفين (a,b) في دائرة القسم 6، ثم أعد توصيل الحمل واحسب الكمية المطلوبة للحمل.",
          required: ["أزل الحمل وأوجد $V_{Th}=V_{ab}$.", "أوجد $R_{Th}$ عند الطرفين.", "أعد توصيل الحمل وأوجد التيار أو الجهد المطلوب."],
          solution: ["احسب جهد الدائرة المفتوحة بين الطرفين a وb باستخدام طريقة سابقة مثل تحليل العقد أو الحلقات.", "أوجد المقاومة المكافئة المنظورة من الطرفين a وb. عطّل المصادر المستقلة فقط، وأبقِ المصادر المعتمدة فعّالة واستخدم مصدر اختبار أو $V_{OC}/I_{SC}$ عند الحاجة.", "أعد توصيل الحمل بمصدر ثيفينن وحل الدائرة المختزلة."]
        },
        "section8-superposition": {
          title: "القسم 8 · مبدأ التراكب",
          topic: "الأقسام · نظرية التراكب",
          prompt: "استخدم مبدأ التراكب لحساب التيار $I$ المار في $R_2$ في دائرة المصادر المتعددة الموضحة.",
          required: ["فعّل مصدراً مستقلاً واحداً في كل مرة.", "عطّل مصادر الجهد والتيار المستقلة الأخرى بالطريقة الصحيحة.", "اجمع مساهمات التيار الموقّعة."],
          solution: ["في كل حالة، أبقِ مصدراً مستقلاً واحداً فعالاً، واستبدل مصادر الجهد المثالية الأخرى بقصر ومصادر التيار المثالية الأخرى بفتح.", "لا تعطّل المصادر المعتمدة. أوجد $I_{R2}$ الناتج من كل مصدر فعال.", "اجمع المساهمات جبرياً مع الحفاظ على اتجاه المرجع. لا تجمع مساهمات القدرة."]
        },
        "section9-ac": {
          title: "القسم 9 · التيار المتردد والممانعة",
          topic: "الأقسام · الإشارات الجيبية والفيزورات",
          prompt: "استخدم ورقة المراجع في القسم 9 وشكل الموجة أو دائرة AC لتحديد معلمات الإشارة الجيبية وحساب الممانعة أو كمية الفيزور المطلوبة.",
          required: ["سجّل السعة والتردد الزاوي والطور والفترة والتردد حيثما تظهر.", "حوّل R وL وC إلى ممانعاتها.", "احسب كمية الفيزور المطلوبة باستخدام قيم الشكل."],
          solution: ["اكتب الموجة باتفاق متسق بين sine وcosine، وحدّد $V_m$ و$\\omega$ و$\\phi$.", "استخدم $f=\\omega/(2\\pi)$ و$T=1/f$ و$Z_L=j\\omega L$ و$Z_C=1/(j\\omega C)$.", "طبّق قانون أوم للفيزورات $V=ZI$ وفق اتجاه المرجع في الدائرة."]
        },
        "section10-ac-analysis": {
          title: "القسم 10 · تحليل AC بالعقد والحلقات",
          topic: "الأقسام · تحليل الفيزورات",
          prompt: "حل دائرة AC في شكل القسم 10 بطريقة Nodal أو Mesh المطلوبة. أوجد جهود العقد أو كميات الفروع المشار إليها.",
          required: ["حوّل كل عنصر إلى ممانعة مركبة.", "اكتب معادلات KCL أو KVL المركبة.", "حل لإيجاد كمية الفيزور المطلوبة."],
          solution: ["استخدم فيزورات المصادر المعطاة و$Z_R$ و$Z_L$ و$Z_C$.", "في تحليل العقد، اكتب KCL المركب عند كل عقدة مجهولة؛ وفي تحليل الحلقات، اكتب KVL المركب للحلقات المستقلة.", "حل المعادلات المتزامنة وأبلغ عن المقدار والطور."]
        },
        "section34-mesh": {
          title: "القسم 34 · تمارين تيارات الحلقات",
          topic: "الأقسام · تحليل الحلقات",
          prompt: "استخدم تحليل الحلقات لتمارين القسم: أوجد تياري الفرعين $i_a,i_b$ (التمرين 2)، أو أوجد $i_o$ والقدرة التي يسلّمها مصدر 20 V (التمرين 3)، أو قدرة مصدر 5 A (التمرين 4)، وفق الرسم المحدد.",
          required: ["عرّف تيارات حلقات باتجاه عقارب الساعة واكتب KVL.", "أوجد تيار الفرع أو التيارات المطلوبة.", "احسب قدرة المصدر وصنّفها عند الحاجة."],
          solution: ["اكتب معادلة KVL لكل حلقة مستقلة؛ وللمقاومة المشتركة استخدم فرق تياري الحلقتين المتجاورتين.", "استخدم قيود المصادر في الرسم لربط تيارات الحلقات بتيارات الفروع.", "احسب قدرة المصدر من جهده الطرفي وتياره. تعني قدرة PSC السالبة أن المصدر يسلّم القدرة."]
        },
        "section1-visual": {
          title: "القسم 1 · مخططات دوائر ممسوحة",
          topic: "الأقسام · مصدر قائم على الأشكال",
          prompt: "حل تمرين الدائرة في صفحة القسم 1 الممسوحة. لم يحفظ OCR نص السؤال؛ اقرأ الرسم الفعلي قبل اختيار المجهول وطريقة الحل.",
          required: ["انقل القيم والكمية المطلوبة بدقة من الصورة.", "حدّد اتجاهات مرجعية وطبّق قانون الدائرة المناسب.", "اعرض المعادلات وتحقّق من الوحدات."],
          solution: ["صياغة السؤال والقيم غير مقروءة في النص المستخرج؛ ارجع إلى الصورة الأصلية بدلاً من افتراض قيم.", "بعد تحديد المتغير المطلوب، طبّق KCL أو KVL أو قانون أوم حسب الحاجة.", "تحقّق من النتيجة وفق القطبية وأسهم التيار في المصدر."]
        },
        "section2-visual": {
          title: "القسم 2 · مخططات دوائر ممسوحة",
          topic: "الأقسام · مصدر قائم على الأشكال",
          prompt: "حل تمرين الدائرة من الأشكال الممسوحة للقسم 2. استخدم الصفحة الأصلية لتحديد قيم الدائرة والكمية المطلوبة.",
          required: ["اقرأ قيم العناصر وقطبيات المصادر وتسمياتها من الشكل.", "اختر طريقة مناسبة من تحليل العقد أو الحلقات أو الاختزال.", "احسب النتيجة المطلوبة وتحقّق منها."],
          solution: ["لا يحفظ OCR المستخرج صياغة السؤال أو القيم الرقمية بشكل موثوق.", "ارجع إلى الشكل الأصلي، وحدّد مراجع متسقة، ثم كوّن معادلات الطريقة المختارة.", "قارن النتيجة المحسوبة بالشكل واصطلاح القدرة والإشارات."]
        },
        "section11-visual": {
          title: "القسم 11 · تدريب من الصور الممسوحة",
          topic: "الأقسام · شكل المصدر",
          prompt: "راجع تمرين القسم 11 وحلّه من مخططه الممسوح. طبقة نص PDF فارغة، لذا افحص الصورة لمعرفة نص المسألة ومعطياتها الفعلية.",
          required: ["انقل المسألة من الصورة.", "حدّد طريقة الدائرة المناسبة والمجاهيل.", "حل المسألة وتحقّق باستخدام المراجع الموضحة."],
          solution: ["لم يُستخرج نص موثوق للمسألة؛ لا تستنتج قيم المخطط من عنوان الصفحة.", "اقرأ صورة المصدر ثم اكتب المعادلات باستخدام قانون الدائرة المناسب.", "عوّض بقيم المصدر وتحقّق من الوحدات وإشارات المراجع."]
        },
        "bank-figure-1": {
          title: "بنك الأسئلة · الشكل 1 · تحليل العقد",
          topic: "بنك الأسئلة · الأسئلة 1–5",
          prompt: "طبّق تحليل الجهد العقدي على الشكل 1. أوجد جهود العقد $V_1,V_2,V_3$، والتيار في مقاومة $2\\,\\Omega$، وقدرة مصدر $30\\,\\mathrm{A}$ وحالته.",
          required: ["أوجد $V_1,V_2,V_3$.", "أوجد تيار فرع $2\\,\\Omega$.", "أوجد قدرة مصدر 30 A وحدّد هل يسلّم القدرة أو يمتصها."],
          solution: ["يعطي الحل المستخرج $V_2=110\\,\\mathrm{V}$، والمعادلات $5V_1-2V_2-3V_3=3.6V_x$ و$5V_3-V_1=60$ و$V_x=V_1-V_3$.", "بالحل نحصل على $V_1=140\\,\\mathrm{V}$ و$V_3=40\\,\\mathrm{V}$؛ ومن ثم احسب تيار مقاومة $2\\,\\Omega$ المشار إليها بقسمة فرق جهدها الموضح على 2.", "استخدم جهد طرفي المصدر وسهمه في الرسم لحساب القدرة؛ تسميات القدرة في خيارات النص المستخرج مشوشة، لذا تحقّق من الإشارة باستخدام القطبية المصورة."]
        },
        "bank-figure-2": {
          title: "بنك الأسئلة · الشكل 2 · تحليل العقد",
          topic: "بنك الأسئلة · الأسئلة 6–10",
          prompt: "طبّق تحليل الجهد العقدي على الشكل 2 وأجب عن الأسئلة 6–10: أوجد جهود العقد الثلاث، وتيار فرع $2\\,\\Omega$، وقدرة مصدر $120\\,\\mathrm{A}$ وحالته.",
          required: ["أوجد جهود العقد الثلاث المسمّاة.", "احسب التيار في مقاومة $2\\,\\Omega$.", "حدّد ما إذا كان مصدر 120 A يسلّم القدرة أو يمتصها واحسب قدرته."],
          solution: ["اكتب KCL عند كل عقدة مجهولة واستخدم أي قيد مصدر متصل بالمرجع يظهر في الرسم.", "حل معادلات العقد المتزامنة واحسب $I_{2\\Omega}=V_{2\\Omega}/2$ وفق القطبية الموضحة.", "احسب قدرة المصدر من جهده وتياره الطرفيين وفق PSC؛ وتعتمد إشارتها على سهم المصدر وقطبيته في الشكل."]
        },
        "bank-figure-3": {
          title: "بنك الأسئلة · الشكل 3 · تحليل العقد",
          topic: "بنك الأسئلة · الأسئلة 11–15",
          prompt: "طبّق تحليل الجهد العقدي على الشكل 3 للإجابة عن الأسئلة 11–15: أوجد جهود العقد الثلاث، والتيار في مقاومة $2\\,\\Omega$، وقدرة المصدر وحالته.",
          required: ["أوجد جميع جهود العقد المسمّاة.", "أوجد التيار في مقاومة $2\\,\\Omega$.", "حدّد قدرة مصدر التيار وهل يسلّمها أم يمتصها."],
          solution: ["سمِّ جهود العقد كما في الرسم واكتب معادلة KCL لكل عقدة مجهولة.", "حل النظام ثم استخدم قانون أوم لفرع $2\\,\\Omega$.", "استخدم قطبية الجهد وسهم التيار عند المصدر لتحديد القدرة الموقّعة."]
        },
        "bank-figure-4": {
          title: "بنك الأسئلة · الشكل 4 · تيارات الحلقات",
          topic: "بنك الأسئلة · الأسئلة 16–20",
          prompt: "استخدم تحليل تيارات الحلقات للشكل 4 وأجب عن الأسئلة 16–20 في ورقة المصدر.",
          required: ["أوجد تيارات الحلقات المسمّاة.", "أوجد تيارات الفروع المطلوبة.", "استخدم بقية التسميات في الرسم لإكمال الأسئلة 16–20."],
          solution: ["اختر اتجاهاً متسقاً لكل تيار حلقة واكتب KVL.", "استخدم فرق تيارات الحلقات في الفروع المشتركة وأدرج قيود المصادر.", "حل المعادلات، ثم طابق القيم المطلوبة مع أسئلة الاختيار من متعدد في المصدر."]
        },
        "bank-figure-5": {
          title: "بنك الأسئلة · الشكل 5 · ثيفينن",
          topic: "بنك الأسئلة · الشكل 5",
          prompt: "أوجد مكافئ ثيفينن بين الطرفين A وB في الشكل 5، وأجب عن أسئلة الحمل المرتبطة به.",
          required: ["أوجد جهد الدائرة المفتوحة $V_{Th}$.", "أوجد المقاومة المكافئة $R_{Th}$.", "أعد توصيل الحمل وأوجد التيار أو الجهد أو القدرة المطلوبة."],
          solution: ["أزل الحمل وحل لإيجاد $V_{AB}=V_{Th}$.", "أوجد المقاومة المنظورة من A–B، مع التعامل الصحيح مع المصادر المستقلة والمعتمدة.", "استخدم دائرة ثيفينن المختزلة لحساب الكمية المطلوبة للحمل."]
        },
        "bank-figure-6": {
          title: "بنك الأسئلة · الشكل 6 · ثيفينن",
          topic: "بنك الأسئلة · الشكل 6",
          prompt: "طبّق تحليل ثيفينن بين A وB في الشكل 6 من بنك الأسئلة.",
          required: ["احسب $V_{Th}$ عند A–B.", "احسب $R_{Th}$ المنظورة من A–B.", "استخدم المكافئ للإجابة عن مسائل الحمل."],
          solution: ["أوجد جهد الدائرة المفتوحة بين الطرفين.", "حدّد المقاومة المكافئة عند الطرفين مع تطبيق قواعد المصادر المناسبة.", "أعد توصيل الحمل الموضح وحل باستخدام $I_L=V_{Th}/(R_{Th}+R_L)$ إذا كان المكافئ مقاوماً."]
        },
        "bank-figure-7": {
          title: "بنك الأسئلة · الشكل 7 · ثيفينن",
          topic: "بنك الأسئلة · الشكل 7",
          prompt: "طبّق تحليل ثيفينن بين A وB في الشكل 7 وأجب عن مسائل الطرفين والحمل المدرجة.",
          required: ["أوجد $V_{Th}$.", "أوجد $R_{Th}$.", "احسب استجابة الحمل المطلوبة من الدائرة المكافئة."],
          solution: ["أزل الحمل من دائرة المصدر وأوجد جهد الدائرة المفتوحة.", "أوجد المقاومة المنظورة من A–B؛ أبقِ المصادر المعتمدة فعالة واستخدم طريقة مصدر الاختبار عند الحاجة.", "أعد توصيل الحمل وحل الدائرة المكافئة المبسطة."]
        },
        "bank-figure-8": {
          title: "بنك الأسئلة · الشكل 8 · تحويل Star–Delta",
          topic: "بنك الأسئلة · الأسئلة 30–33",
          prompt: "نفّذ تحويل Star–Delta للشكل 8 وأجب عن الأسئلة 30–33.",
          required: ["حدّد أطراف ومقاومات شبكتي Y وΔ.", "احسب المقاومات المكافئة المطلوبة.", "استخدم الشبكة المحوّلة لإيجاد كميات الدائرة المطلوبة."],
          solution: ["استخدم $R_A=R_{AB}R_{CA}/\\sum R_\\Delta$ للتحويل Δ→Y أو $R_{AB}=R_A+R_B+R_AR_B/R_C$ للتحويل Y→Δ.", "طبّق الصيغ الدورية على الفروع الأخرى.", "تحقّق من أن كل مقاومة مكافئة تخص زوج الأطراف نفسه قبل استخدامها في اختزال إضافي."]
        },
        "bank-figure-9": {
          title: "بنك الأسئلة · الشكل 9 · تحويل Star–Delta",
          topic: "بنك الأسئلة · السؤال 34",
          prompt: "نفّذ تحويل Star–Delta في الشكل 9 وأجب عن السؤال 34.",
          required: ["حدّد الشبكة ذات الأطراف الثلاثة.", "حوّلها إلى شبكة Y أو Δ مكافئة.", "احسب القيمة المطلوبة من الدائرة المحوّلة."],
          solution: ["اختر اتجاه التحويل الذي يبسّط التوصيلات المحيطة.", "استخدم صيغة المقاومة الدورية الصحيحة وحافظ على تسميات الأطراف.", "اختزل الدائرة واحسب الكمية المطلوبة في الشكل."]
        },
        "bank-figure-10": {
          title: "بنك الأسئلة · الشكل 10",
          topic: "بنك الأسئلة · السؤال 35",
          prompt: "حل دائرة الشكل 10 للسؤال 35. يوضح المصدر الممسوح القيمة المطلوبة الدقيقة والخيارات.",
          required: ["اقرأ الكمية المطلوبة ومراجع الدائرة من الشكل 10.", "كوّن معادلات الدائرة المناسبة.", "احسب أو اختر قيمة السؤال 35."],
          solution: ["لا يحفظ نص OCR صياغة السؤال 35 بالتحديد؛ ارجع إلى شكل المصدر لمعرفة المطلوب بدقة.", "طبّق قانون الدائرة الظاهر وحل باستخدام القيم الموضحة.", "قارن القيمة المحسوبة بالخيارات المدرجة."]
        },
        "bank-figure-11": {
          title: "بنك الأسئلة · الشكل 11",
          topic: "بنك الأسئلة · السؤال 36",
          prompt: "حل السؤال 36 باستخدام دائرة الشكل 11.",
          required: ["اقرأ الكمية المطلوبة والتسميات من الشكل.", "اكتب العلاقة أو العلاقات اللازمة في الدائرة.", "احسب الإجابة المطلوبة."],
          solution: ["لم يُحفظ نص السؤال 36 في OCR؛ افحص الشكل لمعرفة الكمية المطلوبة بدقة.", "استخدم قانون أوم أو KCL/KVL أو التحويل الذي يشير إليه الرسم.", "عوّض بالقيم الموضحة وقارن بالخيارات الأصلية."]
        },
        "bank-figure-12": {
          title: "بنك الأسئلة · الشكل 12",
          topic: "بنك الأسئلة · الأسئلة 37–39",
          prompt: "أجب عن الأسئلة 37–39 من الشكل 12 في بنك الأسئلة باستخدام الدائرة الموضحة.",
          required: ["اقرأ القيم الثلاث المطلوبة من الشكل.", "كوّن معادلات الدائرة اللازمة.", "حل الأسئلة 37–39."],
          solution: ["لا يحفظ OCR كامل نص الأسئلة 37–39؛ استخدم الشكل الأصلي لمعرفة المطلوبات وقيم المصدر.", "اكتب مراجع متسقة للتيارات والجهود وحل الدائرة بالطريقة المشار إليها.", "تحقّق من الوحدات وقارن النتائج بخيارات المصدر."]
        },
        "bank-figure-13": {
          title: "بنك الأسئلة · الشكل 13 · جهد المقاومة",
          topic: "بنك الأسئلة · الأسئلة 40–43",
          prompt: "أجب عن الأسئلة 40–43 للشكل 13. يطلب أول بند مستخرج إيجاد الجهد عبر المقاومة.",
          required: ["أوجد جهد المقاومة.", "أكمل البنود الثلاثة الأخرى بالرجوع إلى الشكل الأصلي.", "وضّح علاقات الدائرة المستخدمة."],
          solution: ["اقرأ تسميات الدائرة ونص البنود من الشكل الأصلي؛ يحفظ OCR صراحةً أن البند 40 يطلب الجهد عبر المقاومة.", "استخدم علاقات الدائرة الموضحة لحساب جهد المقاومة والقيم الأخرى المطلوبة.", "تحقّق من القطبية وقارن النتائج بالخيارات الأصلية."]
        },
        "model1-mesh": {
          title: "النموذج النهائي 1 · تحليل الحلقات",
          topic: "نهائي 2025 · الأسئلة 1–5",
          prompt: "استخدم تحليل الحلقات للسؤال 1 من النموذج النهائي 1 لعام 2025. أوجد $I_1,I_2,I_3$، والتيار في مقاومة $5\\,\\Omega$، وقدرة مصدر $90\\,\\mathrm{V}$ وحالته.",
          required: ["أوجد $I_1,I_2,I_3$.", "أوجد تيار مقاومة $5\\,\\Omega$.", "حدّد ما إذا كان مصدر 90 V فعّالاً أو سلبياً واحسب قدرته."],
          solution: ["اكتب KVL للحلقات المستقلة واستخدم قيود التيار لأي فرع مصدر مشترك.", "اربط فروق تيارات الحلقات بمقاومة $5\\,\\Omega$ ثم حل المعادلات.", "احسب قدرة المصدر وفق الجهد واتجاه التيار المحددين. يحتوي النص المستخرج على خيارات بلا مفتاح إجابة، لذا تحقّق من الإشارات باستخدام الدائرة المصورة."]
        },
        "model1-nodal": {
          title: "النموذج النهائي 1 · تحليل العقد",
          topic: "نهائي 2025 · الأسئلة 6–10",
          prompt: "استخدم تحليل العقد للسؤال 2 من النموذج النهائي 1 لعام 2025. أوجد $V_1,V_2,V_3,V_x$ وقدرة مصدر $75\\,\\mathrm{V}$ وحالته.",
          required: ["أوجد $V_1,V_2,V_3,V_x$.", "اكتب معادلات العقد وحلها.", "حدّد قدرة مصدر 75 V وهل هو فعّال أم سلبي."],
          solution: ["اختر العقدة المرجعية واكتب KCL لكل عقدة مجهولة، مع إدراج قيود المصادر.", "حل معادلات العقد وأوجد $V_x$ وفق القطبية الموضحة.", "استخدم تيار فرع المصدر وقطبيته لحساب القدرة الموقّعة. يعرض الملف خيارات متعددة من دون تحديد الإجابة الصحيحة."]
        },
        "model1-thevenin": {
          title: "النموذج النهائي 1 · ثيفينن والقدرة العظمى",
          topic: "نهائي 2025 · الأسئلة 11–15",
          prompt: "في السؤال 3 من النموذج النهائي 1 لعام 2025، استخدم تحليل ثيفينن لإيجاد $V_{Th}$ و$R_{Th}$، والتيار في حمل $25\\,\\Omega$، ومقاومة الحمل للقدرة العظمى والقدرة العظمى.",
          required: ["أوجد $V_{Th}$ و$R_{Th}$.", "أوجد التيار عندما $R_L=25\\,\\Omega$.", "أوجد $R_L$ للقدرة العظمى و$P_{max}$."],
          solution: ["أزل الحمل لإيجاد جهد الطرفين في حالة الدائرة المفتوحة $V_{Th}$.", "أوجد $R_{Th}$ من شبكة المصدر، ثم استخدم $I_{25}=V_{Th}/(R_{Th}+25\\,\\Omega)$.", "في دائرة ثيفينن مقاومية، $R_L=R_{Th}$ و$P_{max}=V_{Th}^2/(4R_{Th})$. استخدم قيم الشكل لاختيار الإجابة المطابقة."]
        },
        "model1-ac-load": {
          title: "النموذج النهائي 1 · حمل AC",
          topic: "نهائي 2025 · الأسئلة 16–20",
          prompt: "يعمل حمل عند $240\\,\\mathrm{V_{rms}}$ ويمتص قدرة فعالة $8\\,\\mathrm{kW}$ عند عامل قدرة متأخر 0.8. أوجد القدرة المركبة الظاهرية والقدرة المتفاعلة وتيار الحمل وممانعته.",
          required: ["أوجد $|S|$ و$Q$.", "أوجد تيار الحمل RMS.", "أوجد مقدار ممانعة الحمل وطورها."],
          solution: ["$|S|=P/pf=8/0.8=10\\,\\mathrm{kVA}$؛ و$\\phi=\\cos^{-1}(0.8)=36.87^\\circ$.", "لعامل قدرة متأخر، $Q=P\\tan\\phi=6\\,\\mathrm{kVAR}$ و$I=|S|/240=41.67\\,\\mathrm{A_{rms}}$.", "$Z=V/I=5.76\\angle36.87^\\circ\\,\\Omega$ (حمل حثي/متأخر)."]
        },
        "model1-current-network": {
          title: "النموذج النهائي 1 · شبكة التيارات",
          topic: "نهائي 2025 · السؤال 5",
          prompt: "أوجد $i_s$ و$i_1$ و$i_2$ في آخر دائرة معروضة في الاختبار النهائي.",
          required: ["اقرأ المصدر ومراجع الفروع في الشكل.", "اكتب معادلات KCL/KVL اللازمة.", "حل لإيجاد $i_s,i_1,i_2$."],
          solution: ["حدّد العقد واتجاهات الفروع في شكل السؤال.", "طبّق KCL/KVL وقانون أوم على الشبكة الموضحة.", "حل المعادلات معاً. لا يتضمن النص المستخرج تفاصيل عناصر الشكل الأخير؛ استخدم الصورة لتحديد القيم الفعلية."]
        },
        "review-nodal-5ohm": {
          title: "المراجعة النهائية · تيار عقدي وقدرة مصدر",
          topic: "المراجعة النهائية · تحليل العقد",
          prompt: "استخدم تحليل الجهد العقدي لإيجاد التيار في مقاومة $5\\,\\Omega$، ثم حدّد ما إذا كان مصدر التيار $12\\,\\mathrm{A}$ يسلّم القدرة أو يمتصها.",
          required: ["اختر عقدة مرجعية وأوجد جهود العقد.", "أوجد التيار في مقاومة $5\\,\\Omega$.", "أوجد قدرة مصدر 12 A وصنّفها."],
          solution: ["اكتب KCL عند كل عقدة مجهولة باستخدام الفروع الموضحة $20\\,\\Omega$ و$5\\,\\Omega$ و$10\\,\\Omega$ و$30\\,\\Omega$ وقيود المصادر.", "احسب $I_5=(V_{left}-V_{right})/5\\,\\Omega$ وفق المرجع المبين في الرسم.", "أوجد الجهد عبر مصدر 12 A، واستخدم سهمه وقطبيته مع $p=vi$ لتحديد ما إذا كان يسلّم القدرة أو يمتصها."]
        },
        "review-nodal-power": {
          title: "المراجعة النهائية · قدرات العناصر بتحليل العقد",
          topic: "المراجعة النهائية · تحليل العقد والقدرة",
          prompt: "استخدم تحليل العقد لدائرة الصفحة 10 من المراجعة النهائية، وأوجد القدرة التي يسلّمها أو يمتصها كل عنصر.",
          required: ["أوجد جهود العقد.", "أوجد تيار كل فرع.", "احسب القدرة الموقّعة لكل مصدر ومقاومة."],
          solution: ["اكتب KCL عند العقد المجهولة باستخدام تسميات المصادر والمقاومات في صورة الصفحة.", "احسب تيارات الفروع من فروق جهود العقد.", "طبّق PSC على كل عنصر وتحقّق جبرياً من أن مجموع القدرة الموقّعة يساوي صفراً."]
        },
        "review-mesh-4ohm": {
          title: "المراجعة النهائية · تيار حلقة وقدرة مصدر",
          topic: "المراجعة النهائية · تحليل الحلقات",
          prompt: "استخدم تحليل تيارات الحلقات لإيجاد التيار في مقاومة $4\\,\\Omega$، ثم حدّد القدرة التي يسلّمها أو يمتصها مصدر $10\\,\\mathrm{A}$.",
          required: ["اكتب معادلات الحلقات للشبكة المصورة.", "أوجد تيار فرع $4\\,\\Omega$.", "احسب القدرة الموقّعة لمصدر 10 A."],
          solution: ["عرّف اتجاهات الحلقات واكتب KVL مع مراعاة العناصر المشتركة وقيد مصدر التيار.", "حل تيارات الحلقات واستخرج تيار مقاومة $4\\,\\Omega$.", "استخدم جهد المصدر الناتج وسهم $10\\,\\mathrm{A}$ لتحديد القدرة الموقّعة."]
        },
        "review-thevenin-4ohm": {
          title: "المراجعة النهائية · ثيفينن والقدرة العظمى",
          topic: "المراجعة النهائية · ثيفينن",
          prompt: "استخدم نظرية ثيفينن لإيجاد التيار في مقاومة $4\\,\\Omega$، ثم أوجد قيمة R اللازمة لنقل القدرة العظمى في الدائرة الموضحة.",
          required: ["أوجد مكافئ ثيفينن عند طرفي الحمل.", "أوجد التيار في مقاومة $4\\,\\Omega$.", "أوجد مقاومة الحمل اللازمة للقدرة العظمى."],
          solution: ["أزل الحمل واحسب $V_{Th}$ و$R_{Th}$.", "أعد توصيل $4\\,\\Omega$ واحسب تيار فرعها من الدائرة المختزلة.", "في شبكة مقاومية، يحدث النقل الأعظمي عند $R_L=R_{Th}$. استخدم طرفي الحمل المحددين في الشكل."]
        },
        "review-thevenin-11ohm": {
          title: "المراجعة النهائية · ثيفينن مع حمل 11 Ω",
          topic: "المراجعة النهائية · ثيفينن",
          prompt: "استخدم نظرية ثيفينن لإيجاد التيار في مقاومة $11\\,\\Omega$، وحدّد قيمة المقاومة R اللازمة للقدرة العظمى في الدائرة الموضحة.",
          required: ["أوجد مكافئ ثيفينن.", "أوجد التيار في مقاومة 11 Ω.", "أوجد مقاومة الحمل اللازمة للقدرة العظمى."],
          solution: ["أوجد جهد الطرفين في حالة الدائرة المفتوحة والمقاومة المكافئة المنظورة من الحمل.", "احسب $I_{11}=V_{Th}/(R_{Th}+11\\,\\Omega)$ للمكافئ المقاومي.", "اجعل الحمل المتغير مساوياً لـ$R_{Th}$ لتحقيق القدرة العظمى."]
        },
        "review-thevenin-13ohm": {
          title: "المراجعة النهائية · ثيفينن مع حمل 13 Ω",
          topic: "المراجعة النهائية · ثيفينن",
          prompt: "استخدم نظرية ثيفينن لإيجاد التيار في مقاومة $13\\,\\Omega$ في الدائرة الموضحة.",
          required: ["حدّد طرفي حمل 13 Ω.", "أوجد مكافئ ثيفينن المنظور من الحمل.", "احسب تيار الحمل."],
          solution: ["أزل حمل $13\\,\\Omega$ وأوجد $V_{Th}$ بين طرفيه.", "احسب $R_{Th}$ المنظورة من الطرفين نفسيهما.", "أعد توصيل الحمل واستخدم $I_{13}=V_{Th}/(R_{Th}+13\\,\\Omega)$ عندما تكون الشبكة مقاومية."]
        },
        "review-rlc-voltage": {
          title: "المراجعة النهائية · جهود RLC وقدرة المصدر",
          topic: "المراجعة النهائية · AC",
          prompt: "أوجد الجهد عبر المقاومة والمحث والمكثف في دائرة AC الموضحة، ثم أوجد القدرة التي يسلّمها المصدر.",
          required: ["أوجد $V_R$ و$V_L$ و$V_C$.", "استخدم علاقات عناصر AC والفيزورات في الدائرة.", "حدّد القدرة التي يسلّمها المصدر."],
          solution: ["حوّل المصدر والعناصر إلى التمثيل المستخدم في الشكل (الفيزورات في الحالة الجيبية المستقرة).", "حل شبكة التوالي والتوازي باستخدام $Z_R$ و$Z_L$ و$Z_C$، ثم أوجد جهد كل عنصر.", "احسب قدرة المصدر الفعالة باستخدام قيم RMS واصطلاح الإشارة؛ متوسط قدرة L وC المثاليين يساوي صفراً خلال الدورة."]
        }
      }
    }
  },
  aiCourseContext: "Electric Circuits ECE 121 / ELE 141. Course material spans Ohm's Law; passive sign convention and power; KCL and KVL; nodal and mesh analysis; dependent sources; Superposition; Thevenin and maximum power transfer; Star-Delta transformation; sinusoidal waveforms and phasors; R, L, C impedances; AC nodal/mesh analysis; complex power and power factor. Use only these course laws and identify when a scanned source lacks readable values instead of inventing data."
};
