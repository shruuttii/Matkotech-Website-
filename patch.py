import re

new_keys = {
    'en': '''
    "hero.title.v2": "Powering Engineering Excellence",
    "hero.subtitle.v2": "Matkotech Distributors Private Limited is a full-service engineering hub based in Ahmedabad, transforming complex ideas into market-ready products. We provide a unified ecosystem that bridges the gap between initial concept and mass production.",
    "cap.title": "Core Engineering <span class=\\"accent-green\\">Capabilities</span>",
    "cap.subtitle": "Comprehensive technical expertise powering the next generation of industrial innovation.",
    "cap.elec": "Electrical Design",
    "cap.mech": "Mechanical Design",
    "cap.firm": "Firmware Design",
    "cap.supply": "Supply Chain Management",
    "cap.prog": "Program Management",
    "cap.soft": "Software Development",
    "cap.indus": "Industrial Design",
    "industries.title": "INDUSTRIES WE SERVE",
    "ind.auto": "AUTOMOTIVE",
    "ind.telecom": "TELECOM",
    "ind.consumer": "CONSUMER ELECTRONICS",
    "ind.power": "INDUSTRIAL POWER ELECTRONICS",
    "ind.space": "SPACE & DEFENCE",
    "ind.medtech": "MEDTECH"
''',
    'hi': '''
    "hero.title.v2": "इंजीनियरिंग उत्कृष्टता को शक्ति प्रदान करना",
    "hero.subtitle.v2": "मटकोटेक डिस्ट्रीब्यूटर्स प्राइवेट लिमिटेड अहमदाबाद में स्थित एक पूर्ण-सेवा इंजीनियरिंग हब है, जो जटिल विचारों को बाजार के लिए तैयार उत्पादों में बदलता है।",
    "cap.title": "मुख्य इंजीनियरिंग <span class=\\"accent-green\\">क्षमताएं</span>",
    "cap.subtitle": "औद्योगिक नवाचार की अगली पीढ़ी को शक्ति प्रदान करने वाली व्यापक तकनीकी विशेषज्ञता।",
    "cap.elec": "इलेक्ट्रिकल डिजाइन",
    "cap.mech": "मैकेनिकल डिजाइन",
    "cap.firm": "फर्मवेयर डिजाइन",
    "cap.supply": "आपूर्ति श्रृंखला प्रबंधन",
    "cap.prog": "कार्यक्रम प्रबंधन",
    "cap.soft": "सॉफ्टवेयर विकास",
    "cap.indus": "औद्योगिक डिजाइन",
    "industries.title": "जिन उद्योगों की हम सेवा करते हैं",
    "ind.auto": "ऑटोमोटिव",
    "ind.telecom": "दूरसंचार",
    "ind.consumer": "उपभोक्ता इलेक्ट्रॉनिक्स",
    "ind.power": "औद्योगिक पावर इलेक्ट्रॉनिक्स",
    "ind.space": "अंतरिक्ष और रक्षा",
    "ind.medtech": "मेडटेक"
''',
    'gu': '''
    "hero.title.v2": "એન્જિનિયરિંગ ઉત્કૃષ્ટતાને સશક્ત બનાવવી",
    "hero.subtitle.v2": "મેટકોટેક ડિસ્ટ્રીબ્યુટર્સ પ્રાઈવેટ લિમિટેડ અમદાવાદમાં સ્થિત એક પૂર્ણ-સેવા એન્જિનિયરિંગ હબ છે, જે જટિલ વિચારોને બજાર માટે તૈયાર ઉત્પાદનોમાં પરિવર્તિત કરે છે.",
    "cap.title": "મુખ્ય એન્જિનિયરિંગ <span class=\\"accent-green\\">ક્ષમતાઓ</span>",
    "cap.subtitle": "ઔદ્યોગિક નવીનતાની આગામી પેઢીને શક્તિ આપતી વ્યાપક તકનીકી કુશળતા.",
    "cap.elec": "ઇલેક્ટ્રિકલ ડિઝાઇન",
    "cap.mech": "મિકેનિકલ ડિઝાઇન",
    "cap.firm": "ફર્મવેર ડિઝાઇન",
    "cap.supply": "પુરવઠા શૃંખલા સંચાલન",
    "cap.prog": "પ્રોગ્રામ મેનેજમેન્ટ",
    "cap.soft": "સોફ્ટવેર ડેવલપમેન્ટ",
    "cap.indus": "ઔદ્યોગિક ડિઝાઇન",
    "industries.title": "અમે જે ઉદ્યોગોની સેવા કરીએ છીએ",
    "ind.auto": "ઓટોમોટિવ",
    "ind.telecom": "ટેલિકોમ",
    "ind.consumer": "કન્ઝ્યુમર ઇલેક્ટ્રોનિક્સ",
    "ind.power": "ઔદ્યોગિક પાવર ઇલેક્ટ્રોનિક્સ",
    "ind.space": "અવકાશ અને સંરક્ષણ",
    "ind.medtech": "મેડટેક"
''',
    'es': '''
    "hero.title.v2": "Impulsando la Excelencia en Ingeniería",
    "hero.subtitle.v2": "Matkotech Distributors Private Limited es un centro de ingeniería integral con sede en Ahmedabad, que transforma ideas complejas en productos listos para el mercado.",
    "cap.title": "Capacidades de Ingeniería <span class=\\"accent-green\\">Principales</span>",
    "cap.subtitle": "Experiencia técnica integral que impulsa la próxima generación de innovación industrial.",
    "cap.elec": "Diseño Eléctrico",
    "cap.mech": "Diseño Mecánico",
    "cap.firm": "Diseño de Firmware",
    "cap.supply": "Gestión de la Cadena de Suministro",
    "cap.prog": "Gestión de Programas",
    "cap.soft": "Desarrollo de Software",
    "cap.indus": "Diseño Industrial",
    "industries.title": "INDUSTRIAS A LAS QUE SERVIMOS",
    "ind.auto": "AUTOMOTRIZ",
    "ind.telecom": "TELECOMUNICACIONES",
    "ind.consumer": "ELECTRÓNICA DE CONSUMO",
    "ind.power": "ELECTRÓNICA DE POTENCIA INDUSTRIAL",
    "ind.space": "ESPACIO Y DEFENSA",
    "ind.medtech": "MEDTECH"
''',
    'fr': '''
    "hero.title.v2": "Propulser l'excellence en ingénierie",
    "hero.subtitle.v2": "Matkotech Distributors Private Limited est un centre d'ingénierie à service complet basé à Ahmedabad, transformant des idées complexes en produits prêts pour le marché.",
    "cap.title": "Capacités d'ingénierie <span class=\\"accent-green\\">fondamentales</span>",
    "cap.subtitle": "Expertise technique complète propulsant la prochaine génération d'innovation industrielle.",
    "cap.elec": "Conception électrique",
    "cap.mech": "Conception mécanique",
    "cap.firm": "Conception de micrologiciels",
    "cap.supply": "Gestion de la chaîne d'approvisionnement",
    "cap.prog": "Gestion de programme",
    "cap.soft": "Développement de logiciels",
    "cap.indus": "Design industriel",
    "industries.title": "INDUSTRIES QUE NOUS SERVONS",
    "ind.auto": "AUTOMOBILE",
    "ind.telecom": "TÉLÉCOM",
    "ind.consumer": "ÉLECTRONIQUE GRAND PUBLIC",
    "ind.power": "ÉLECTRONIQUE DE PUISSANCE INDUSTRIELLE",
    "ind.space": "ESPACE ET DÉFENSE",
    "ind.medtech": "MEDTECH"
''',
    'de': '''
    "hero.title.v2": "Ingenieursexzellenz vorantreiben",
    "hero.subtitle.v2": "Matkotech Distributors Private Limited ist ein Full-Service-Engineering-Hub mit Sitz in Ahmedabad, das komplexe Ideen in marktreife Produkte verwandelt.",
    "cap.title": "Ingenieurwesen <span class=\\"accent-green\\">Kernkompetenzen</span>",
    "cap.subtitle": "Umfassendes technisches Know-how treibt die nächste Generation industrieller Innovationen voran.",
    "cap.elec": "Elektrisches Design",
    "cap.mech": "Mechanisches Design",
    "cap.firm": "Firmware-Design",
    "cap.supply": "Lieferkettenmanagement",
    "cap.prog": "Programmmanagement",
    "cap.soft": "Softwareentwicklung",
    "cap.indus": "Industriedesign",
    "industries.title": "BRANCHEN, DIE WIR BEDIENEN",
    "ind.auto": "AUTOMOBIL",
    "ind.telecom": "TELEKOMMUNIKATION",
    "ind.consumer": "UNTERHALTUNGSELEKTRONIK",
    "ind.power": "INDUSTRIELLE LEISTUNGSELEKTRONIK",
    "ind.space": "RAUMFAHRT & VERTEIDIGUNG",
    "ind.medtech": "MEDTECH"
''',
    'zh': '''
    "hero.title.v2": "推动工程卓越",
    "hero.subtitle.v2": "Matkotech Distributors Private Limited 是一家位于艾哈迈达巴德的全方位服务工程中心，将复杂的想法转化为可推向市场的产品。",
    "cap.title": "核心工程 <span class=\\"accent-green\\">能力</span>",
    "cap.subtitle": "全面的技术专长推动下一代工业创新。",
    "cap.elec": "电气设计",
    "cap.mech": "机械设计",
    "cap.firm": "固件设计",
    "cap.supply": "供应链管理",
    "cap.prog": "项目管理",
    "cap.soft": "软件开发",
    "cap.indus": "工业设计",
    "industries.title": "我们服务的行业",
    "ind.auto": "汽车",
    "ind.telecom": "电信",
    "ind.consumer": "消费电子",
    "ind.power": "工业电力电子",
    "ind.space": "太空与国防",
    "ind.medtech": "医疗科技"
''',
    'ar': '''
    "hero.title.v2": "تشغيل التميز الهندسي",
    "hero.subtitle.v2": "ماتكوتيك هي مركز هندسي متكامل الخدمات مقره في أحمد أباد، حيث يحول الأفكار المعقدة إلى منتجات جاهزة للسوق.",
    "cap.title": "القدرات الهندسية <span class=\\"accent-green\\">الأساسية</span>",
    "cap.subtitle": "خبرة فنية شاملة تدعم الجيل القادم من الابتكار الصناعي.",
    "cap.elec": "التصميم الكهربائي",
    "cap.mech": "التصميم الميكانيكي",
    "cap.firm": "تصميم البرامج الثابتة",
    "cap.supply": "إدارة سلسلة التوريد",
    "cap.prog": "إدارة البرامج",
    "cap.soft": "تطوير البرمجيات",
    "cap.indus": "التصميم الصناعي",
    "industries.title": "الصناعات التي نخدمها",
    "ind.auto": "السيارات",
    "ind.telecom": "الاتصالات",
    "ind.consumer": "الإلكترونيات الاستهلاكية",
    "ind.power": "إلكترونيات الطاقة الصناعية",
    "ind.space": "الفضاء والدفاع",
    "ind.medtech": "التكنولوجيا الطبية"
'''
}

with open("translations.js", "r", encoding="utf-8") as f:
    text = f.read()

for lang, additions in new_keys.items():
    # Find the block for the language
    pattern = r"(\b" + lang + r"\s*:\s*\{)(.*?)(  \},?)"
    
    def repl(m):
        inner = m.group(2)
        # Add a comma if it doesn't end with one
        if not inner.strip().endswith(','):
            inner += ','
        return m.group(1) + inner + additions + m.group(3)
        
    text = re.sub(pattern, repl, text, flags=re.DOTALL)

with open("translations.js", "w", encoding="utf-8") as f:
    f.write(text)
