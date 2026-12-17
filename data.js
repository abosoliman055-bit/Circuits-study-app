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
        image: "assets/circuits/Circuits_Week2_Lecture2/pages/page-006.png",
        solution: ["The extracted equations are $-100+3I_1+2I_2+40=0$ and $I_1+5=I_2$.", "Solving gives $I_1=10\\,\\mathrm{A}$ and $I_2=15\\,\\mathrm{A}$; the following page gives $V_x=70\\,\\mathrm{V}$.", "Use the diagram's polarity and current references with $p=vi$. Positive power is absorbed; negative power is delivered."]
      },
      {
        id: "lecture3-nodal", title: "Find the current through a 20 Ω resistor", topic: "Lecture 3 · Nodal Voltage Analysis", source: "Circuits_Week3_Lecture-3.md",
        prompt: "Use Nodal Voltage Analysis for the circuit shown in the lecture note and find the current through the indicated $20\\,\\Omega$ resistor.",
        required: ["Choose the reference node.", "Write KCL at each unknown node.", "Calculate the $20\\,\\Omega$ branch current."],
        image: "assets/circuits/Circuits_Week3_Lecture-3/pages/page-005.png",
        solution: ["Assign node voltages relative to the selected reference.", "Write KCL at the non-reference nodes using $i=(V_a-V_b)/R$.", "Use the solved voltage difference across the $20\\,\\Omega$ resistor: $I_{20}=V_{20}/20$. Read branch polarity from the diagram."]
      },
      {
        id: "lecture4-mesh", title: "Mesh current and resistor power", topic: "Lecture 4 · Mesh Analysis", source: "Circuits_Week4_Lecture4.md",
        prompt: "Use Mesh Analysis to find the power dissipated in the $2\\,\\Omega$ resistor shown in the lecture circuit.",
        required: ["Define one mesh current for each independent loop.", "Solve the mesh equations.", "Find the resistor current and its dissipated power."],
        image: "assets/circuits/Circuits_Week4_Lecture4/embedded/image-001-xref-6.png",
        solution: ["Write KVL around each independent loop, retaining the shared-resistor current difference.", "Solve simultaneously for mesh currents.", "Determine the current in the $2\\,\\Omega$ resistor and compute $P=I_R^2(2)$. The scan's diagram supplies its actual connections and source values."]
      },
      {
        id: "lecture5-dependent", title: "Nodal or Mesh with a dependent source", topic: "Lecture 5 · Dependent Sources", source: "Circuits_Week5_Lecture5.md",
        prompt: "For the dependent-source circuit shown, use the method requested in the diagram (Nodal or Mesh) to find the power delivered or absorbed by each element.",
        required: ["Name the controlling voltage or current.", "Write KCL/KVL and the dependent-source constraint.", "Solve element currents and determine power signs."],
        image: "assets/circuits/Circuits_Week5_Lecture5/embedded/image-001-xref-32.png",
        solution: ["Keep all dependent sources active and express their value using the controlling variable shown.", "Combine that constraint with the nodal or mesh equations for the circuit.", "Use solved branch voltages and currents with the passive sign convention to classify power."]
      },
      {
        id: "lecture6-thevenin", title: "Thevenin current through a resistor", topic: "Lecture 6 · Thevenin Analysis", source: "Circuits_Week6_Lecture-6.md",
        prompt: "Use Thevenin's theorem to find the current through the indicated $2\\,\\Omega$ resistor in the lecture circuit.",
        required: ["Identify the load terminals and remove the load.", "Find $V_{Th}$ and $R_{Th}$.", "Reconnect the load and calculate its current."],
        image: "assets/circuits/Circuits_Week6_Lecture-6/embedded/image-001-xref-6.png",
        solution: ["Remove the $2\\,\\Omega$ load and calculate the open-circuit voltage across its terminals.", "Find the equivalent resistance at those terminals, retaining any dependent source or using a test source as required.", "Reconnect the load: $I_L=V_{Th}/(R_{Th}+2\\,\\Omega)$, with direction set by the selected polarity."]
      },
      {
        id: "lecture7-star-delta", title: "Star–Delta currents", topic: "Lecture 7 · Star–Delta", source: "Circuits_Lecture - 7.md",
        prompt: "For the shown Star–Delta network, perform the indicated transformation and find the current in each resistor.",
        required: ["Identify the Y or Δ resistor set.", "Convert it to the equivalent network.", "Find each requested resistor current."],
        image: "assets/circuits/Circuits_Lecture - 7/embedded/image-001-xref-6.png",
        solution: ["Use $R_A=R_{AB}R_{CA}/(R_{AB}+R_{BC}+R_{CA})$ (and cyclic forms) for Δ→Y, or $R_{AB}=R_A+R_B+R_AR_B/R_C$ for Y→Δ.", "Reduce the transformed network and solve for the required node/branch values.", "Recover the original branch currents from the terminal voltages and original resistor values."]
      },
      {
        id: "lecture9-inductor", title: "Sinusoid applied to an inductor", topic: "Lecture 9 · Sinusoidal Voltage", source: "Circuits_Week9_Lecture-9.md",
        prompt: "The voltage $v=12\\cos(60t+45^\\circ)$ is applied to a $0.1\\,\\mathrm{H}$ inductor. Find its current using the reference convention in the source.",
        required: ["Identify amplitude, phase, and angular frequency.", "Find inductive reactance.", "Determine current magnitude and phase."],
        image: "assets/circuits/Circuits_Week9_Lecture-9/embedded/image-001-xref-6.png",
        solution: ["The voltage phasor is $12\\angle45^\\circ$ V peak and $\\omega=60\\,\\mathrm{rad/s}$.", "$X_L=\\omega L=60(0.1)=6\\,\\Omega$.", "$I=V/(jX_L)=2\\angle(-45^\\circ)$ A peak; the inductor current lags voltage by $90^\\circ$. Convert peak to RMS only if requested."]
      },
      {
        id: "lecture10-impedance", title: "Input impedance and AC inductor current", topic: "Lecture 10 · Sinusoidal Steady State", source: "Circuits_Week10_Lecture-10.md",
        prompt: "For the shown AC circuit, calculate its input impedance and determine the indicated inductor current using the method specified in the figure.",
        required: ["Convert R, L, and C to impedances at the stated frequency.", "Find the equivalent input impedance.", "Solve for inductor current using Nodal, Mesh, or Thevenin as requested."],
        image: "assets/circuits/Circuits_Week10_Lecture-10/embedded/image-001-xref-62.png",
        solution: ["Use $Z_R=R$, $Z_L=j\\omega L$, and $Z_C=1/(j\\omega C)$.", "Combine impedances using the circuit's series/parallel topology, or write complex KCL/KVL equations.", "Solve for the requested current as a phasor and check its magnitude and phase."]
      },
      {
        id: "lecture11-complex-power", title: "Complex power of an AC load", topic: "Lecture 11 · Complex Power", source: "Circuits_Week11_Lecture-11.md",
        prompt: "For the load and source shown, calculate the load current and voltage, the complex/average/reactive power, and the load impedance as requested.",
        required: ["Find load current and voltage using RMS phasors.", "Calculate average and reactive load power.", "Calculate impedance and verify source/load power balance."],
        image: "assets/circuits/Circuits_Week11_Lecture-11/embedded/image-001-xref-28.png",
        solution: ["Solve the circuit in the phasor domain using the impedances and connection shown.", "Compute $S=VI^*=P+jQ$ with RMS phasors; $P=\\Re(S)$ and $Q=\\Im(S)$.", "Compute $Z=V/I$ and verify that supplied and absorbed complex powers balance under the chosen sign convention."]
      }
    ],
    sections: [
      {
        id: "section3-nodal", title: "Section 3 · Node voltages and power", topic: "Sections · Nodal Analysis", source: "sec 3.md · Exercises 2–5",
        prompt: "Use the Section 3 circuit diagrams to obtain the node voltages. For Ex. 4, find $V_o$ and the power consumed by the $4\\,\\Omega$ resistor; for Ex. 5, find node voltages and source powers.",
        required: ["Obtain the node voltages from the diagram.", "Find $V_o$ and the $4\\,\\Omega$ resistor power for Ex. 4.", "Find each source's power for Ex. 5."],
        image: "assets/circuits/sec 3/embedded/image-001-xref-17.png",
        solution: ["Set a reference node and write KCL at all unknown nodes using the resistors and sources shown.", "For Ex. 4, use the solved voltage across $4\\,\\Omega$ to calculate $P_4=V_4^2/4$.", "For Ex. 5, compute source voltage/current with the indicated reference directions; positive PSC power is absorbed."]
      },
      {
        id: "section5-nodal", title: "Section 5 · Nodal voltage method", topic: "Sections · KCL", source: "Electric_Circuits_Section_5_edited.md",
        prompt: "Apply the Section 5 Node-Voltage Method to the circuit diagram. Write KCL at its labeled nodes and solve for the requested node quantities.",
        required: ["Choose the reference node.", "Write KCL at nodes a and b.", "Solve for the requested voltages, currents, or power."],
        image: "assets/circuits/Electric_Circuits_Section_5_edited/embedded/image-001-xref-13.png",
        solution: ["Express each resistor current as its voltage difference divided by resistance.", "Use the source-to-reference voltage condition if present, and include dependent-source constraints.", "Solve the node equations and use the resulting values to calculate the requested branch quantity."]
      },
      {
        id: "section6-thevenin", title: "Section 6 · Thevenin equivalent", topic: "Sections · Thevenin's Theorem", source: "DOC-20261030-WA0007 (1).md",
        prompt: "Find the Thevenin equivalent at terminals (a,b) in the Section 6 circuit, then reconnect the load and calculate the requested load quantity.",
        required: ["Remove the load and find $V_{Th}=V_{ab}$.", "Find $R_{Th}$ at the terminals.", "Reconnect the load and solve the requested current or voltage."],
        image: "assets/circuits/DOC-20261030-WA0007 (1)/pages/page-001.png",
        solution: ["Calculate the open-circuit voltage across terminals a,b using an earlier method such as nodal or mesh.", "Find the equivalent resistance seen at a,b. Deactivate independent sources only; keep dependent sources active and use a test source or $V_{OC}/I_{SC}$ when needed.", "Reconnect the load to the Thevenin source and solve the reduced circuit."]
      },
      {
        id: "section8-superposition", title: "Section 8 · Superposition", topic: "Sections · Superposition Theorem", source: "Circuits_Week10_Section8.md",
        prompt: "Use Superposition to calculate the current $I$ through $R_2$ in the multi-source circuit shown.",
        required: ["Activate one independent source at a time.", "Deactivate other independent voltage/current sources correctly.", "Add the signed current contributions."],
        image: "assets/circuits/Circuits_Week10_Section8/embedded/image-001-xref-40.png",
        solution: ["For each case, keep one independent source active. Replace other ideal voltage sources with shorts and ideal current sources with opens.", "Do not deactivate dependent sources. Solve for $I_{R2}$ due to each active source.", "Sum contributions algebraically, preserving the reference direction. Do not sum power contributions."]
      },
      {
        id: "section9-ac", title: "Section 9 · AC and impedance", topic: "Sections · Sinusoids and Phasors", source: "Circuits_Week11_ Section 9.md",
        prompt: "Use the Section 9 reference sheet and the pictured AC waveform/circuit to identify the sinusoid parameters and calculate the requested impedance or phasor quantity.",
        required: ["Record amplitude, angular frequency, phase, period, and frequency where shown.", "Convert R, L, and C into their impedances.", "Calculate the requested phasor using the diagram values."],
        image: "assets/circuits/Circuits_Week11_ Section 9/embedded/image-001-xref-1615.png",
        solution: ["Write the waveform in a consistent sine or cosine convention and read $V_m$, $\\omega$, and $\\phi$.", "Use $f=\\omega/(2\\pi)$, $T=1/f$, $Z_L=j\\omega L$, and $Z_C=1/(j\\omega C)$.", "Apply phasor Ohm's Law $V=ZI$ with the circuit's reference direction."]
      },
      {
        id: "section10-ac-analysis", title: "Section 10 · AC nodal and mesh", topic: "Sections · Phasor Analysis", source: "Electric_Circuits_Section_10 (1).md",
        prompt: "Solve the AC circuit in the Section 10 figure using the requested Nodal or Mesh method. Determine the indicated node voltages or branch quantities.",
        required: ["Convert every element to complex impedance.", "Write complex KCL or KVL equations.", "Solve for the requested phasor quantity."],
        image: "assets/circuits/Electric_Circuits_Section_10 (1)/pages/page-001.png",
        solution: ["Use the given source phasors and $Z_R$, $Z_L$, and $Z_C$.", "For nodal analysis, write complex KCL at each unknown node; for mesh, write complex KVL in independent loops.", "Solve the simultaneous equations and report both magnitude and phase."]
      },
      {
        id: "section34-mesh", title: "Section 34 · Mesh-current exercises", topic: "Sections · Mesh Analysis", source: "DOC-20261016-WA0004.md",
        prompt: "Use Mesh Analysis for the section exercises: find the branch currents $i_a,i_b$ (Ex. 2), find $i_o$ and the power delivered by the 20 V source (Ex. 3), or find the power delivered by the 5 A source (Ex. 4), using the selected diagram.",
        required: ["Define clockwise mesh currents and write KVL.", "Find the requested branch current(s).", "Calculate and classify the source power when required."],
        image: "assets/circuits/DOC-20261016-WA0004/pages/page-001.png",
        solution: ["Write one KVL equation per independent mesh; for a shared resistor use the difference of adjacent mesh currents.", "Use the diagram's source constraints to relate mesh and branch currents.", "Compute source power from its terminal voltage and current. Negative PSC power means power delivered."]
      },
      {
        id: "section1-visual", title: "Section 1 · Scanned circuit figures", topic: "Sections · Figure-based source", source: "sec 1.md",
        prompt: "Work the circuit exercise from the Section 1 scanned page. The OCR did not preserve the question text; read the actual diagram before choosing the unknown and method.",
        required: ["Transcribe the values and exact requested quantity from the scan.", "Set reference directions and apply the relevant circuit law.", "Show equations and check units."],
        image: "assets/circuits/sec 1/pages/page-001.png",
        solution: ["The question wording and values are not readable in extracted text; use the attached original scan rather than assumed values.", "After identifying the requested variable, apply KCL/KVL/Ohm's Law as appropriate.", "Verify the result against the polarity and current arrows in the source."]
      },
      {
        id: "section2-visual", title: "Section 2 · Scanned circuit figures", topic: "Sections · Figure-based source", source: "Sec 2.md",
        prompt: "Work the circuit exercise from the Section 2 scanned figures. Use the attached original page to identify the circuit values and requested quantity.",
        required: ["Read component values, source polarities, and labels from the figure.", "Select a suitable nodal, mesh, or reduction method.", "Calculate and check the requested result."],
        image: "assets/circuits/Sec 2/embedded/image-001-xref-11.png",
        solution: ["The extracted OCR does not preserve reliable question wording or numeric values.", "Use the original figure, set consistent references, and form the method's equations.", "Check the computed result against the figure and power/sign convention."]
      },
      {
        id: "section11-visual", title: "Section 11 · Scanned practice", topic: "Sections · Source figure", source: "Circuits_Week13_Section_11.md",
        prompt: "Review and solve the Section 11 exercise from its scanned diagram. Its PDF text layer is empty, so inspect the image for the actual statement and data.",
        required: ["Transcribe the problem from the scan.", "Identify the relevant circuit method and unknowns.", "Solve and verify using the displayed references."],
        image: "assets/circuits/Circuits_Week13_Section_11/embedded/image-001-xref-4.png",
        solution: ["No reliable problem text was extracted from this section. Do not infer the diagram values from the page title.", "Read the source image, then write the equations using the matching course law.", "Substitute the source values and verify units and reference signs."]
      }
    ],
    bank: [
      {
        id: "bank-figure-1", title: "Question Bank · Figure 1 · Nodal analysis", topic: "Question Bank · Questions 1–5", source: "Question Bank.md · Page 1",
        prompt: "Perform nodal voltage analysis on Figure 1. Find node voltages $V_1,V_2,V_3$, the current through the $2\\,\\Omega$ resistor, and the power/state of the $30\\,\\mathrm{A}$ source.",
        required: ["Find $V_1,V_2,V_3$.", "Find the $2\\,\\Omega$ branch current.", "Find the 30 A source power and classify active/passive."],
        image: "assets/circuits/Question Bank/pages/page-001.png",
        solution: ["The extracted solution gives $V_2=110\\,\\mathrm{V}$, and the equations $5V_1-2V_2-3V_3=3.6V_x$, $5V_3-V_1=60$, $V_x=V_1-V_3$.", "Solving gives $V_1=140\\,\\mathrm{V}$ and $V_3=40\\,\\mathrm{V}$; thus the indicated $2\\,\\Omega$ current is obtained from its displayed voltage drop divided by 2.", "Use the source terminal voltage and arrow from the diagram for power; the extracted text's multiple-choice source-power labels are garbled, so confirm the sign with the pictured polarity."]
      },
      {
        id: "bank-figure-2", title: "Question Bank · Figure 2 · Nodal analysis", topic: "Question Bank · Questions 6–10", source: "Question Bank.md · Page 3",
        prompt: "Perform nodal voltage analysis on Figure 2 and answer Questions 6–10: find the three node voltages, the $2\\,\\Omega$ branch current, and the power/state of the $120\\,\\mathrm{A}$ source.",
        required: ["Find the three labeled node voltages.", "Calculate current through the $2\\,\\Omega$ resistor.", "Classify the 120 A source and calculate its power."],
        image: "assets/circuits/Question Bank/pages/page-003.png",
        solution: ["Write KCL at each unknown node and use any source-to-reference constraint shown.", "Solve the simultaneous node equations and calculate $I_{2\\Omega}=V_{2\\Omega}/2$ with the displayed polarity.", "Compute source power from its terminal voltage/current under PSC; the source's sign depends on the figure's arrow and polarity."]
      },
      {
        id: "bank-figure-3", title: "Question Bank · Figure 3 · Nodal analysis", topic: "Question Bank · Questions 11–15", source: "Question Bank.md · Page 5",
        prompt: "Perform nodal voltage analysis on Figure 3 to answer Questions 11–15: determine the three node voltages, the current through the $2\\,\\Omega$ resistor, and the source power/state.",
        required: ["Find all labeled node voltages.", "Find current through the $2\\,\\Omega$ resistor.", "Determine the current source power and active/passive state."],
        image: "assets/circuits/Question Bank/pages/page-005.png",
        solution: ["Label node voltages as shown and write a KCL equation for each unknown node.", "Solve the system, then use Ohm's Law for the $2\\,\\Omega$ branch.", "Use the voltage polarity and current arrow at the source to determine the signed power."]
      },
      {
        id: "bank-figure-4", title: "Question Bank · Figure 4 · Mesh currents", topic: "Question Bank · Questions 16–20", source: "Question Bank.md · Page 7",
        prompt: "Use Mesh Current Analysis on Figure 4 and answer Questions 16–20 from the source sheet.",
        required: ["Find the labeled mesh currents.", "Find the requested branch current(s).", "Use the diagram's remaining labels to complete Questions 16–20."],
        image: "assets/circuits/Question Bank/pages/page-007.png",
        solution: ["Set a consistent direction for every mesh current and write KVL.", "Use the difference of mesh currents in shared branches, and apply source constraints.", "Solve the equations, then map the requested values to the multiple-choice items in the source."]
      },
      {
        id: "bank-figure-5", title: "Question Bank · Figure 5 · Thevenin", topic: "Question Bank · Figure 5", source: "Question Bank.md · Page 9",
        prompt: "Find the Thevenin equivalent across terminals A and B in Figure 5 and answer the associated load questions.",
        required: ["Find the open-circuit voltage $V_{Th}$.", "Find the equivalent resistance $R_{Th}$.", "Reconnect the load and find requested current/voltage or power."],
        image: "assets/circuits/Question Bank/pages/page-009.png",
        solution: ["Remove the load and solve for $V_{AB}=V_{Th}$.", "Find the resistance seen at A–B, handling independent and dependent sources correctly.", "Use the reduced Thevenin circuit to calculate the requested load quantity."]
      },
      {
        id: "bank-figure-6", title: "Question Bank · Figure 6 · Thevenin", topic: "Question Bank · Figure 6", source: "Question Bank.md · Page 11",
        prompt: "Perform Thevenin analysis across A and B for Question Bank Figure 6.",
        required: ["Calculate $V_{Th}$ at A–B.", "Calculate $R_{Th}$ looking into A–B.", "Use the equivalent to answer the load items."],
        image: "assets/circuits/Question Bank/pages/page-011.png",
        solution: ["Find terminal open-circuit voltage.", "Determine terminal equivalent resistance with the source rules appropriate to the circuit.", "Reconnect the depicted load and solve using $I_L=V_{Th}/(R_{Th}+R_L)$ when the equivalent is resistive."]
      },
      {
        id: "bank-figure-7", title: "Question Bank · Figure 7 · Thevenin", topic: "Question Bank · Figure 7", source: "Question Bank.md · Page 13",
        prompt: "Perform Thevenin analysis across A and B for Figure 7 and answer the listed terminal/load questions.",
        required: ["Determine $V_{Th}$.", "Determine $R_{Th}$.", "Calculate the requested load response from the equivalent circuit."],
        image: "assets/circuits/Question Bank/pages/page-013.png",
        solution: ["Use the source circuit with the load removed to get the open-circuit voltage.", "Find the resistance seen from A–B; retain dependent sources and use the appropriate test-source method if present.", "Reconnect the load and solve the simple equivalent."]
      },
      {
        id: "bank-figure-8", title: "Question Bank · Figure 8 · Star–Delta", topic: "Question Bank · Questions 30–33", source: "Question Bank.md · Page 16",
        prompt: "Perform the Star–Delta transformation for Figure 8 and answer Questions 30–33.",
        required: ["Identify the Y and Δ terminals/resistors.", "Compute the requested equivalent resistances.", "Use the transformed network to answer the listed circuit quantities."],
        image: "assets/circuits/Question Bank/pages/page-016.png",
        solution: ["Use $R_A=R_{AB}R_{CA}/\\sum R_\\Delta$ for Δ→Y or $R_{AB}=R_A+R_B+R_AR_B/R_C$ for Y→Δ.", "Apply cyclic formulas to the other branches.", "Check each equivalent between the same terminal pair before using it in a further reduction."]
      },
      {
        id: "bank-figure-9", title: "Question Bank · Figure 9 · Star–Delta", topic: "Question Bank · Question 34", source: "Question Bank.md · Page 19",
        prompt: "Perform the Star–Delta transformation in Figure 9 and answer Question 34.",
        required: ["Identify the three-terminal network.", "Transform to the equivalent Y or Δ network.", "Calculate the requested value from the transformed circuit."],
        image: "assets/circuits/Question Bank/pages/page-019.png",
        solution: ["Choose the conversion direction that simplifies the surrounding topology.", "Use the correct cyclic resistance formula and preserve terminal labels.", "Reduce the circuit and calculate the quantity requested in the figure."]
      },
      {
        id: "bank-figure-10", title: "Question Bank · Figure 10", topic: "Question Bank · Question 35", source: "Question Bank.md · Page 21",
        prompt: "Solve the circuit in Figure 10 for Question 35. The scanned source contains the exact required value and options.",
        required: ["Read the requested quantity and circuit references from Figure 10.", "Set up the corresponding circuit equations.", "Select/compute the value for Question 35."],
        image: "assets/circuits/Question Bank/pages/page-021.png",
        solution: ["The OCR text does not retain the specific wording for Question 35; use the source figure for its exact target.", "Apply the displayed circuit law and solve using the shown values.", "Compare the computed value with the listed options."]
      },
      {
        id: "bank-figure-11", title: "Question Bank · Figure 11", topic: "Question Bank · Question 36", source: "Question Bank.md · Page 22",
        prompt: "Solve Question 36 using the circuit in Figure 11.",
        required: ["Read the target quantity and labels from the figure.", "Write the required circuit relation(s).", "Calculate the requested answer."],
        image: "assets/circuits/Question Bank/pages/page-022.png",
        solution: ["The question text for item 36 is not retained in OCR; inspect the figure for the exact quantity.", "Use Ohm's Law, KCL/KVL, or the transformation indicated by the diagram.", "Substitute the displayed values and compare with the original options."]
      },
      {
        id: "bank-figure-12", title: "Question Bank · Figure 12", topic: "Question Bank · Questions 37–39", source: "Question Bank.md · Page 24",
        prompt: "Answer Questions 37–39 from Question Bank Figure 12 using the displayed circuit.",
        required: ["Read all three requested values from the figure.", "Form the required circuit equations.", "Solve for Questions 37–39."],
        image: "assets/circuits/Question Bank/pages/page-024.png",
        solution: ["OCR does not preserve the full text of items 37–39; use the original figure for the exact targets and source values.", "Write consistent reference directions and solve the circuit using its indicated method.", "Check units and the source answer choices."]
      },
      {
        id: "bank-figure-13", title: "Question Bank · Figure 13 · Resistor voltage", topic: "Question Bank · Questions 40–43", source: "Question Bank.md · Page 26",
        prompt: "Answer Questions 40–43 for Figure 13. The first extracted item asks for the voltage across the resistor.",
        required: ["Find the resistor voltage.", "Complete the remaining three items using the original figure.", "Show the circuit relationships used."],
        image: "assets/circuits/Question Bank/pages/page-026.png",
        solution: ["Read the circuit labels and all item statements from the source figure; OCR explicitly preserves item 40 as the voltage across the resistor.", "Use the displayed circuit relations to calculate the resistor voltage and the other requested values.", "Check polarity and compare results with the original options."]
      }
    ],
    exams: [
      {
        id: "model1-mesh", title: "Final Model 1 · Mesh Analysis", topic: "2025 Final · Questions 1–5", source: "Final Circuits  model 1 answer.md · Page 1",
        prompt: "Use Mesh Analysis for Question 1 of the 2025 Model 1 final. Find $I_1,I_2,I_3$, current through the $5\\,\\Omega$ resistor, and the power/state of the $90\\,\\mathrm{V}$ source.",
        required: ["Find $I_1,I_2,I_3$.", "Find the $5\\,\\Omega$ resistor current.", "Classify the 90 V source as active/passive and find its power."],
        image: "assets/circuits/Final Circuits  model 1 answer/pages/page-001.png",
        solution: ["Write KVL for independent meshes and use current constraints for any shared source branch.", "Map mesh-current differences to the $5\\,\\Omega$ resistor and solve the equations.", "Compute source power using its marked voltage and current directions. The extracted text contains answer choices but no answer key, so verify signs against the pictured circuit."]
      },
      {
        id: "model1-nodal", title: "Final Model 1 · Nodal Analysis", topic: "2025 Final · Questions 6–10", source: "Final Circuits  model 1 answer.md · Page 2",
        prompt: "Use Nodal Analysis for Question 2 of the 2025 Model 1 final. Find $V_1,V_2,V_3,V_x$ and the power/state of the $75\\,\\mathrm{V}$ source.",
        required: ["Find $V_1,V_2,V_3,V_x$.", "Write and solve the nodal equations.", "Determine the 75 V source power and active/passive state."],
        image: "assets/circuits/Final Circuits  model 1 answer/pages/page-002.png",
        solution: ["Select the reference node and write KCL for each unknown node; include source constraints.", "Solve the node equations and obtain $V_x$ using its shown polarity.", "Use the source branch current and polarity for signed power. The extracted file lists multiple-choice options but does not identify a key."]
      },
      {
        id: "model1-thevenin", title: "Final Model 1 · Thevenin & maximum power", topic: "2025 Final · Questions 11–15", source: "Final Circuits  model 1 answer.md · Page 2–3",
        prompt: "For Question 3 of the 2025 Model 1 final, use Thevenin Analysis to find $V_{Th}$ and $R_{Th}$, the current through a $25\\,\\Omega$ load, the load resistance for maximum power, and maximum power.",
        required: ["Find $V_{Th}$ and $R_{Th}$.", "Find current with $R_L=25\\,\\Omega$.", "Find $R_L$ for maximum power and $P_{max}$."],
        image: "assets/circuits/Final Circuits  model 1 answer/pages/page-002.png",
        solution: ["Remove the load to find the open-circuit terminal voltage $V_{Th}$.", "Find $R_{Th}$ from the source network, then $I_{25}=V_{Th}/(R_{Th}+25\\,\\Omega)$.", "For a resistive Thevenin circuit, $R_L=R_{Th}$ and $P_{max}=V_{Th}^2/(4R_{Th})$. Use the figure values to choose the matching options."]
      },
      {
        id: "model1-ac-load", title: "Final Model 1 · AC load", topic: "2025 Final · Questions 16–20", source: "Final Circuits  model 1 answer.md · Page 3",
        prompt: "A load operates at $240\\,\\mathrm{V_{rms}}$, absorbs $8\\,\\mathrm{kW}$ average power at lagging power factor 0.8. Find complex apparent power, reactive power, load current, and impedance.",
        required: ["Find $|S|$ and $Q$.", "Find load RMS current.", "Find load impedance magnitude and phase."],
        image: "assets/circuits/Final Circuits  model 1 answer/pages/page-003.png",
        solution: ["$|S|=P/pf=8/0.8=10\\,\\mathrm{kVA}$; $\\phi=\\cos^{-1}(0.8)=36.87^\\circ$.", "For lagging PF, $Q=P\\tan\\phi=6\\,\\mathrm{kVAR}$ and $I=|S|/240=41.67\\,\\mathrm{A_{rms}}$.", "$Z=V/I=5.76\\angle36.87^\\circ\\,\\Omega$ (inductive/lagging load)."]
      },
      {
        id: "model1-current-network", title: "Final Model 1 · Current network", topic: "2025 Final · Question 5", source: "Final Circuits  model 1 answer.md · Page 3",
        prompt: "For the final exam's last shown circuit, find $i_s$, $i_1$, and $i_2$.",
        required: ["Read the source and branch references in the figure.", "Write the needed KCL/KVL equations.", "Solve for $i_s,i_1,i_2$."],
        image: "assets/circuits/Final Circuits  model 1 answer/pages/page-003.png",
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
        image: "assets/circuits/Final Review/pages/page-053.png",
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
  aiCourseContext: "Electric Circuits ECE 121 / ELE 141. Course material spans Ohm's Law; passive sign convention and power; KCL and KVL; nodal and mesh analysis; dependent sources; Superposition; Thevenin and maximum power transfer; Star-Delta transformation; sinusoidal waveforms and phasors; R, L, C impedances; AC nodal/mesh analysis; complex power and power factor. Use only these course laws and identify when a scanned source lacks readable values instead of inventing data."
};
