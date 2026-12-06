(() => {
  const text = (en, ar) => ({ en, ar });
  const projects = [
    {
      id: 'ps-cafe', category: 'products', visual: 'cafe', number: '01', title: text('PS Cafe & Lounge', 'PS Cafe لإدارة الصالات'),
      sector: text('GAMING & HOSPITALITY', 'الألعاب والضيافة'), status: text('PUBLIC DEMO', 'ديمو عام'),
      summary: text('The whole lounge, connected. Sessions, café orders, stock, shifts, and customer loyalty in one place.', 'الصالة كلها في مكان واحد: جلسات، طلبات، مخزون، ورديات وولاء عملاء.'),
      description: text('A multi-platform management system for PlayStation lounges and cafés. Built around the daily workflow of the cashier and the business owner, with offline operation and cloud synchronization.', 'نظام لإدارة صالات البلايستيشن والكافيهات على أكتر من منصة. مبني حوالين شغل الكاشير وصاحب المكان، مع تشغيل بدون إنترنت ومزامنة سحابية.'),
      challenge: text('Running a lounge means tracking time, changing play modes, adding café orders, and reconciling shifts without losing the details.', 'إدارة الصالة محتاجة متابعة الوقت وأوضاع اللعب وطلبات الكافيه وتقفيل الورديات من غير تفاصيل تضيع.'),
      solution: text('One connected workflow for devices, sessions, inventory, billing, and reporting, with a public demo that visitors can explore safely.', 'دورة عمل واحدة بتربط الأجهزة والجلسات والمخزون والحسابات والتقارير، مع ديمو عام للتجربة.'),
      features: text(['Session timers and an interactive floor map', 'Café inventory, orders, and shift invoices', 'Customer accounts, loyalty, and tournaments', 'Web, Windows, and Android delivery'], ['مؤقتات جلسات وخريطة صالة تفاعلية', 'مخزون الكافيه وطلبات وفواتير ورديات', 'حسابات عملاء وولاء وبطولات', 'تشغيل ويب وويندوز وأندرويد']),
      tags: ['React', 'TypeScript', 'Offline-first', 'SaaS'], image: 'assets/companion-20261206t015215z/ps-cafe-live.webp', imageLabel: text('PS Cafe — public demo, sample data', 'PS Cafe — الديمو العام ببيانات تجريبية'),
      browserLabel: 'ps-cafe / public demo', url: 'https://ps-cafe-mu.vercel.app/demo', linkLabel: text('Try the demo ↗', 'جرّب الديمو ↗'),
      gallery: [{ src: 'assets/companion-20261206t015215z/ps-cafe-live.webp', caption: text('Device and session management · public demo', 'إدارة الأجهزة والجلسات · الديمو العام') }],
      note: text('Captured from the live public demo on 5 December 2026. Names and balances are demo data.', 'لقطة من الديمو العام بتاريخ ٥ ديسمبر ٢٠٢٦. الأسماء والأرصدة بيانات تجريبية.')
    },
    {
      id: 'sigma', category: 'websites', visual: 'sigma', number: '02', title: text('Sigma Clinical Lab', 'معامل سيجما'),
      sector: text('HEALTHCARE WEBSITE', 'موقع خدمات طبية'), status: text('LIVE WEBSITE', 'موقع متاح'),
      summary: text('A clear digital front door for laboratory services, branch discovery, test information, and patient enquiries.', 'واجهة رقمية لخدمات المعمل والفروع ومعلومات التحاليل واستفسارات المرضى.'),
      description: text('A bilingual laboratory website that brings test discovery, service information, branch navigation, and patient access into a single, responsive experience.', 'موقع معامل بلغتين بيجمع البحث في التحاليل ومعلومات الخدمات والفروع والوصول لخدمات المرضى في تجربة متجاوبة.'),
      challenge: text('Patients need a straightforward way to find laboratory services and reach the right channel, especially on a phone.', 'المريض محتاج يوصل للخدمة والمعلومة وطريقة التواصل المناسبة بسهولة، خصوصاً من الموبايل.'),
      solution: text('A structured service website with Arabic and English navigation, a searchable directory, home-visit information, and direct enquiry paths.', 'موقع خدمات منظم بتصفح عربي وإنجليزي ودليل قابل للبحث ومعلومات الزيارات المنزلية وطرق تواصل مباشرة.'),
      features: text(['Arabic and English content', 'Test directory and service pages', 'Branch and home-visit navigation', 'Responsive public interface'], ['محتوى عربي وإنجليزي', 'دليل تحاليل وصفحات خدمات', 'تصفح الفروع والزيارات المنزلية', 'واجهة عامة متجاوبة']),
      tags: ['PHP', 'JavaScript', 'Bilingual', 'Responsive'], image: 'assets/companion-20261206t015215z/sigma-live.webp', imageLabel: text('Sigma Clinical Lab — public homepage', 'معامل سيجما — الصفحة العامة'),
      browserLabel: 'sigmaclinicallab.com', url: 'https://sigmaclinicallab.com/', linkLabel: text('Visit website ↗', 'افتح الموقع ↗'),
      gallery: [{ src: 'assets/companion-20261206t015215z/sigma-live.webp', caption: text('Public laboratory website · homepage', 'الموقع العام للمعامل · الرئيسية') }],
      note: text('Public homepage captured on 5 December 2026. No patient records are included.', 'لقطة للصفحة العامة بتاريخ ٥ ديسمبر ٢٠٢٦، من غير أي سجلات مرضى.')
    },
    {
      id: 'aeterna', category: 'products', visual: 'legal', number: '03', title: text('Aeterna ERP', 'Aeterna لإدارة الأعمال والمشاريع'),
      sector: text('ENTERPRISE ERP & CRM', 'نظام ERP متكامل للشركات'), status: text('LIVE SYSTEM', 'نظام شغّال'),
      summary: text('Integrated ERP for projects, CRM, purchasing, inventory, daily shift check-ins, and live financial liquidity.', 'نظام ERP متكامل لإدارة المشاريع، علاقات العملاء CRM، المشتريات والمخازن، الورديات، والسيولة المالية.'),
      description: text('A full PHP operations and ERP platform built for Aeterna Kitchen & Dressing. Connects executive KPIs, bank & cash liquidity tracking, customer billing and collections, supplier purchasing, inventory, employee shift attendance, and quick notes in one live dashboard.', 'منصة PHP متكاملة لإدارة التشغيل والمشاريع لشركة Aeterna Kitchen & Dressing. بتربط مؤشرات الأداء، والسيولة بالبنوك والخزن، وفواتير وتحصيلات العملاء، والموردين والمخازن، وحضور الورديات في لوحة تحكم واحدة.'),
      challenge: text('Managing kitchen & interior projects alongside customer collections, suppliers, stock, and staff shifts across separate sheets delays visibility.', 'إدارة مشاريع المطابخ والديكور مع تحصيلات العملاء والموردين والمخازن وورديات الموظفين في ملفات متفرقة بيأخر الرؤية ومتابعة السيولة.'),
      solution: text('One connected dashboard with role-based access, real-time EGP cashflow KPIs, CRM billing, procurement logs, and daily attendance tracking.', 'لوحة تحكم موحدة بصلاحيات واضحة ومؤشرات سيولة مالية فورية، وفواتير عملاء، وسجل مشتريات ومخازن، وتسجيل حضور يومي.'),
      features: text(['Real-time cash & bank liquidity KPIs', 'CRM, invoicing, and customer collections', 'Procurement, suppliers, and inventory control', 'Daily shift check-in, quick notes & audit logs'], ['مؤشرات فورية للسيولة بالبنوك والخزن', 'إدارة العملاء CRM والفواتير والتحصيلات', 'الموردين والمقاولين وسجل المشتريات والمخازن', 'وردية عمل يومية ومفكرة ملاحظات وسجل عمليات']),
      tags: ['PHP', 'ERP', 'CRM', 'Finance'], image: 'assets/companion-20261206t015215z/aeterna-live.webp', imageLabel: text('Aeterna ERP — live admin dashboard showing financial liquidity, active projects, shifts & tasks', 'Aeterna ERP — لوحة التحكم من الداخل وتظهر السيولة المالية والمشاريع والورديات والمهام'),
      browserLabel: 'aeterna.great-site.net / dashboard', url: 'https://aeterna.great-site.net/dashboard.php', linkLabel: text('Open sign-in ↗', 'افتح صفحة الدخول ↗'),
      gallery: [{ src: 'assets/companion-20261206t015215z/aeterna-live.webp', caption: text('Executive dashboard · financial liquidity, shifts, active projects & tasks', 'لوحة القيادة الرئيسية · السيولة المالية والورديات والمشاريع والمهام') }],
      note: text('Captured from inside the live Aeterna ERP dashboard on 6 December 2026 using the admin demo overview.', 'لقطة حية من داخل لوحة تحكم نظام Aeterna بتاريخ ٦ ديسمبر ٢٠٢٦ بحساب العرض.')
    },
    {
      id: 'retail', category: 'products', visual: 'shehab', number: '04', title: text('Shehab CSO', 'Shehab CSO لإدارة الفروع'),
      sector: text('BRANCH & PEOPLE OPERATIONS', 'إدارة الفروع والموظفين'), status: text('LIVE BRANCH SYSTEM', 'نظام فرع شغّال'),
      summary: text('GPS attendance, shift grids, sales targets, handovers and customer follow-up in one branch workspace.', 'حضور بالـGPS وجداول ورديات ومستهدفات مبيعات وتسليم شفتات ومتابعة عملاء في مساحة واحدة للفرع.'),
      description: text('A PHP branch operations platform for a telecom branch in Mohandessin. GPS check-in and out inside a 100 m branch radius, a 09:15 late grace, monthly targets per service and per employee, deductions, a weekly shift grid, a handover ledger, customer follow-up, a soft-delete bin and an IP activity log, with three roles and device binding.', 'منصة PHP لإدارة تشغيل فرع اتصالات في المهندسين: حضور وانصراف بالـGPS داخل نطاق ١٠٠ متر، وسماح تأخير لحد ٩:١٥، ومستهدفات شهرية لكل خدمة ولكل موظف، وخصومات، وجدول ورديات أسبوعي، ودفتر تسليم شفتات، ومتابعة عملاء، وسلة محذوفات، وسجل نشاطات بالـIP، بثلاثة أدوار وربط للجهاز.'),
      challenge: text('Branch teams need attendance, targets and shift handovers to stay connected through the working day.', 'فريق الفرع محتاج الحضور والمستهدفات وتسليم الورديات يبقوا مرتبطين طول يوم الشغل.'),
      solution: text('Role-based navigation connects personal attendance, schedules, sales, customer follow-ups and administrative history in one system.', 'تصفح حسب الصلاحيات بيربط حضور الموظف وجدول العمل والمبيعات ومتابعة العملاء والسجل الإداري في نظام واحد.'),
      features: text(['GPS check-in and out with a 100 m branch radius', 'Monthly targets per service and per employee, with achievement and remaining', 'Deductions, a weekly shift grid and a shift handover ledger', 'IP activity log, soft-delete bin, three roles and device binding'], ['حضور وانصراف بالـGPS بنطاق ١٠٠ متر حول الفرع', 'مستهدفات شهرية لكل خدمة ولكل موظف بنسبة التحقيق والمتبقي', 'خصومات وجدول ورديات أسبوعي ودفتر تسليم شفتات', 'سجل نشاطات بالـIP وسلة محذوفات وثلاثة أدوار وربط الجهاز']),
      tags: ['PHP', 'GPS attendance', 'Role-based', 'Retail'], image: 'assets/companion-20261206t015215z/shehab-targets.webp', imageLabel: text('Shehab CSO — monthly targets and team leaderboard for August 2026, employee names blurred', 'Shehab CSO — التارجت والمبيعات وترتيب الفريق لأغسطس ٢٠٢٦، أسماء الموظفين مغبشة'),
      browserLabel: 'shehabcso.great-site.net / targets', url: 'https://shehabcso.great-site.net/', linkLabel: text('Open sign-in ↗', 'افتح صفحة الدخول ↗'),
      gallery: [{ src: 'assets/companion-20261206t015215z/shehab-targets.webp', caption: text('Targets and sales by service · August 2026 team leaderboard', 'التارجت والمبيعات لكل خدمة · ترتيب الفريق لأغسطس ٢٠٢٦') }, { src: 'assets/companion-20261206t015215z/shehab-schedule.webp', caption: text('Weekly shift grid · AM 09:00 and PM 05:00 shifts, days off marked', 'جدول العمل الأسبوعي · شفتات AM 09:00 وPM 05:00 وأيام الإجازة') }, { src: 'assets/companion-20261206t015215z/shehab-users.webp', caption: text('Employee management · role, status and bound device', 'إدارة الموظفين · الدور والحالة والجهاز المرتبط') }, { src: 'assets/companion-20261206t015215z/shehab-logs.webp', caption: text('IP activity log · 17 September 2026, with a check-in outside the branch radius', 'سجل النشاطات · ١٧ سبتمبر ٢٠٢٦، وفيه حضور مسجل خارج نطاق الفرع') }],
      note: text('Screens from inside the live Shehab CSO system. The figures are from August–September 2026, not a live feed. Employee names are blurred; Mohamed Elsayed is the system owner.', 'لقطات من داخل نظام Shehab CSO الشغّال. الأرقام من أغسطس–سبتمبر ٢٠٢٦ وليست بيانات حية. أسماء الموظفين مغبشة، ومحمد السيد صاحب النظام.')
    },
    {
      id: 'rawdaty', category: 'products', visual: 'nursery', number: '05', title: text('Rawdaty Cloud', 'روضتي كلاود'),
      sector: text('EDUCATION & NURSERY SAAS', 'منصة إدارة حضانات'), status: text('LOCAL BUILD', 'نسخة محلية'),
      summary: text('A connected nursery experience: branded portals, attendance, parent updates, and financial administration.', 'تجربة حضانة مترابطة: هوية مستقلة وحضور وتقارير للأهالي وإدارة مالية.'),
      description: text('A React and TypeScript nursery platform with tenant-specific experiences for administrators, teachers, and parents. The local build includes nursery showcases and dedicated operational modules.', 'منصة حضانات مبنية بـReact وTypeScript بتجربة مخصصة للإدارة والمعلمين وأولياء الأمور، مع نماذج حضانات ووحدات تشغيل مستقلة.'),
      challenge: text('Nursery administration spans children, attendance, classes, instalments, and communication with parents — often across disconnected tools.', 'إدارة الحضانة بتجمع ملفات الأطفال والحضور والفصول والأقساط والتواصل مع الأهالي، وغالباً كل جزء في أداة منفصلة.'),
      solution: text('A multi-tenant interface with nursery identity, role-based modules, QR attendance, daily reporting, and finance workflows.', 'واجهة متعددة الحضانات بهوية مستقلة ووحدات حسب الدور وحضور QR وتقارير يومية وإدارة مالية.'),
      features: text(['Branded nursery portals', 'QR attendance and class scheduling', 'Parent-facing daily reports', 'Finance and instalment modules'], ['بوابات بهوية كل حضانة', 'حضور QR وجداول فصول', 'تقارير يومية لأولياء الأمور', 'وحدات مالية وأقساط']),
      tags: ['React', 'TypeScript', 'Multi-tenant', 'ERP'], image: 'assets/companion-20261206t015215z/rawdaty-local.webp', imageLabel: text('Rawdaty Cloud — local build, public landing interface', 'روضتي كلاود — واجهة عامة من النسخة المحلية'),
      browserLabel: 'rawdaty cloud / local build',
      gallery: [{ src: 'assets/companion-20261206t015215z/rawdaty-local.webp', caption: text('Platform landing page · local build', 'صفحة المنصة · النسخة المحلية') }],
      note: text('Screenshot from the existing local build. The older public nursery domain was unavailable during review; no unavailable demo link is presented.', 'الصورة من النسخة المحلية الموجودة. رابط الحضانة القديم غير متاح وقت المراجعة، لذلك لم يُدرج كرابط تجربة.')
    },
    {
      id: 'wfm', category: 'automation', visual: 'wfm', number: '06', title: text('Enterprise WFM Toolkit', 'أدوات تخطيط القوى العاملة'),
      sector: text('WORKFORCE INTELLIGENCE', 'تحليل وتخطيط القوى العاملة'), status: text('INTERNAL TOOLING', 'أدوات داخلية'),
      summary: text('Capacity planning, staffing models, roster generation, and operational reporting shaped by enterprise experience.', 'تخطيط سعة ونماذج عمالة وتوليد جداول وتقارير مبنية على خبرة تشغيل المؤسسات.'),
      description: text('A collection of operational tools and models for workforce sizing, scheduling, ticket reporting, and performance analysis. Local evidence includes sizing workbooks, schedule-generation scripts, and reporting interfaces.', 'مجموعة أدوات ونماذج لتحديد حجم العمالة والجداول وتقارير التذاكر وتحليل الأداء. الملفات الموجودة تشمل نماذج سعة وسكربتات توليد جداول وواجهات تقارير.'),
      challenge: text('Operational decisions depend on consistent workload assumptions and timely, repeatable reporting.', 'قرارات التشغيل محتاجة افتراضات أحمال واضحة وتقارير ثابتة وسريعة قابلة للتكرار.'),
      solution: text('Python and SQL workflows paired with practical Excel models and reporting interfaces to support planning and analysis.', 'دورات عمل Python وSQL مع نماذج Excel وواجهات تقارير بتدعم التخطيط والتحليل.'),
      features: text(['Capacity and staffing models', 'Schedule-generation scripts', 'Operational and ticket reporting', 'Excel, Python, and SQL workflows'], ['نماذج سعة وحجم عمالة', 'سكربتات توليد جداول', 'تقارير تشغيل وتذاكر', 'دورات عمل Excel وPython وSQL']),
      tags: ['Python', 'SQL Server', 'Excel', 'Forecasting'], preview: { title: 'From demand.\nTo decisions.', subtitle: 'WORKFORCE INTELLIGENCE', steps: ['Forecast', 'Plan', 'Optimize'], mark: '↗' },
      note: text('Internal capability summary. Staffing, employee information, and enterprise data are intentionally not published.', 'ملخص إمكانيات أدوات داخلية. بيانات العمالة والموظفين والمؤسسة غير منشورة.')
    },
    {
      id: 'sla', category: 'automation', visual: 'sla', number: '07', title: text('SLA Command Center', 'مركز متابعة الـSLA'),
      sector: text('OPERATIONS & FOLLOW-UP', 'التشغيل والمتابعة'), status: text('LOCAL PROJECT', 'مشروع محلي'),
      summary: text('A focused workspace for SLA follow-up, SQL monitoring, and Outlook synchronization tooling.', 'مساحة مركزة لمتابعة اتفاقيات الخدمة ومراقبة SQL وأدوات مزامنة Outlook.'),
      description: text('A local operations project with PHP tracking interfaces, monitoring storage, and an Outlook auto-sync launcher. Designed around follow-up rather than scattered manual checking.', 'مشروع تشغيل محلي فيه واجهات متابعة PHP وتخزين للمراقبة ومشغل للمزامنة مع Outlook، بيركز على المتابعة بدل الفحص اليدوي المتفرق.'),
      challenge: text('Repeatedly checking separate systems makes follow-up slower and makes context harder to maintain.', 'فحص أنظمة منفصلة بشكل متكرر بيبطأ المتابعة وبيشتت الصورة الكاملة.'),
      solution: text('A dedicated tracking interface supported by local monitoring data and synchronization tooling.', 'واجهة متابعة مستقلة مدعومة ببيانات مراقبة محلية وأدوات مزامنة.'),
      features: text(['SLA tracking interfaces', 'SQL monitoring workflow', 'Outlook synchronization tooling', 'Local application launch scripts'], ['واجهات متابعة SLA', 'دورة مراقبة SQL', 'أدوات مزامنة Outlook', 'مشغلات للتطبيق المحلي']),
      tags: ['PHP', 'SQL', 'Outlook', 'Automation'], preview: { title: 'Less chasing.\nMore clarity.', subtitle: 'SLA / MONITORING / FOLLOW-UP', steps: ['Monitor', 'Sync', 'Follow up'], mark: '↗' },
      note: text('Capability summary from the local project. Mail content, account settings, and ticket records are excluded.', 'ملخص إمكانيات من المشروع المحلي. محتوى البريد وإعدادات الحسابات وسجلات التذاكر مستبعدة.')
    },
    {
      id: 'avaya', category: 'automation', visual: 'sla', number: '08', title: text('Avaya & ECH Automation', 'أتمتة Avaya وECH'),
      sector: text('REPORTING & DATA WORKFLOWS', 'أتمتة البيانات والتقارير'), status: text('INTERNAL TOOLING', 'أدوات داخلية'),
      summary: text('Python utilities for recurring telecom reporting, data preparation, and operational analysis.', 'أدوات Python للتقارير المتكررة وتجهيز البيانات والتحليل التشغيلي للاتصالات.'),
      description: text('A set of Python operational utilities alongside scheduling and data-upload scripts. Local evidence includes Avaya/ECH processing tools and related analysis scripts.', 'مجموعة أدوات Python تشغيلية بجانب سكربتات الجداول ورفع البيانات. الملفات الموجودة تشمل أدوات معالجة Avaya وECH وسكربتات تحليل مرتبطة بيهم.'),
      challenge: text('Repeated manual data preparation consumes time that could be spent understanding operational results.', 'تجهيز البيانات يدوياً بشكل متكرر بياخد وقت أولى يتصرف في فهم النتائج وتحسين التشغيل.'),
      solution: text('Purpose-built scripts that turn recurring work into repeatable processing steps.', 'سكربتات مخصصة بتحول المهام المتكررة لخطوات معالجة قابلة للتكرار.'),
      features: text(['Avaya and ECH processing scripts', 'Recurring data-preparation utilities', 'Scheduling-related tools', 'Operational analysis support'], ['سكربتات معالجة Avaya وECH', 'أدوات تجهيز بيانات متكررة', 'أدوات مرتبطة بالجداول', 'دعم التحليل التشغيلي']),
      tags: ['Python', 'Data processing', 'WFM', 'Automation'], preview: { title: 'Automate the routine.\nFocus on the signal.', subtitle: 'PYTHON / OPERATIONAL TOOLING', steps: ['Prepare', 'Process', 'Report'], mark: '{ }' },
      note: text('Internal tooling summary. Source data, credentials, and enterprise outputs are not exposed.', 'ملخص أدوات داخلية. بيانات المصدر وكلمات المرور ونتائج المؤسسة غير معروضة.')
    }
  ];
  const certificates = [
    { id:'ai-pm', title:text('Artificial Intelligence in Project Management','الذكاء الاصطناعي في إدارة المشاريع'), provider:'CLS Learning Solutions', date:text('21 August 2025','٢١ أغسطس ٢٠٢٥'), image:'assets/certificates/course-5-1.jpg', pdf:'assets/certificates/ai-project-management.pdf' },
    { id:'agile', title:text('Agile Project Management','إدارة المشاريع بأسلوب Agile'), provider:'HR International Business', date:text('2 July 2025','٢ يوليو ٢٠٢٥'), image:'assets/certificates/course-3-1.jpg', pdf:'assets/certificates/agile-project-management.pdf' },
    { id:'ai-presentation', title:text('AI Presentation','العروض التقديمية بالذكاء الاصطناعي'), provider:'Innovative Group', date:text('22 May 2025','٢٢ مايو ٢٠٢٥'), image:'assets/certificates/course-6-1.jpg', pdf:'assets/certificates/ai-presentation.pdf' },
    { id:'strategic', title:text('Strategic Thinking','التفكير الاستراتيجي'), provider:'LinkedIn Learning', date:text('12 January 2025','١٢ يناير ٢٠٢٥'), image:'assets/certificates/course-8-1.jpg', pdf:'assets/certificates/strategic-thinking.pdf' },
    { id:'relationships', title:text('Skills to Build Stronger Work Relationships','مهارات بناء علاقات عمل أقوى'), provider:'LinkedIn Learning', date:text('16 January 2025','١٦ يناير ٢٠٢٥'), image:'assets/certificates/course-7-1.jpg', pdf:'assets/certificates/work-relationships.pdf' },
    { id:'ai-business', title:text('AI for Business Professionals','الذكاء الاصطناعي لمحترفي الأعمال'), provider:'CLS Learning Solutions', date:text('14 November 2024','١٤ نوفمبر ٢٠٢٤'), image:'assets/certificates/course-4-1.jpg', pdf:'assets/certificates/ai-business-professionals.pdf' }
  ];
  const experience = [
    { period:text('2026 — PRESENT','٢٠٢٦ — الآن'), role:text('Senior Enterprise WFM Analyst','محلل أول إدارة قوى عاملة للمؤسسات'), company:text('Telecom Egypt · WE','المصرية للاتصالات · WE'), description:text('Capacity planning, forecasting, operational tooling, and cross-functional decision support.','تخطيط السعة والتنبؤ وتطوير أدوات التشغيل ودعم القرار بين الفرق.'), current:true },
    { period:text('2023 — 2026','٢٠٢٣ — ٢٠٢٦'), role:text('Enterprise WFM Analyst','محلل إدارة قوى عاملة للمؤسسات'), company:text('Telecom Egypt · WE','المصرية للاتصالات · WE'), description:text('Multi-skill scheduling, Python and SQL reporting automation, and workforce performance analysis.','جداول متعددة المهارات وأتمتة تقارير Python وSQL وتحليل أداء القوى العاملة.') },
    { period:text('2020 — 2023','٢٠٢٠ — ٢٠٢٣'), role:text('Retail Sales Representative','ممثل مبيعات فروع'), company:text('Telecom Egypt · WE','المصرية للاتصالات · WE'), description:text('Customer solutions, telecom retail operations, and sales delivery.','حلول العملاء وتشغيل فروع الاتصالات وتحقيق المبيعات.') },
    { period:text('2018 — 2020','٢٠١٨ — ٢٠٢٠'), role:text('Retail Sales Representative','ممثل مبيعات فروع'), company:text('Etisalat · e&','اتصالات · e&'), description:text('Customer-facing retail service, product advice, and team targets.','خدمة العملاء بالفروع والاستشارات للمنتجات ومستهدفات الفريق.') },
    { period:text('2017 — 2018','٢٠١٧ — ٢٠١٨'), role:text('Customer Service Representative','ممثل خدمة عملاء'), company:text('Xceed','إكسيد'), description:text('Customer enquiries, service escalations, and contact-centre performance.','استفسارات العملاء والتصعيدات وتحقيق مؤشرات أداء مراكز الاتصال.') }
  ];
  const services = [
    { number:'01', icon:'↗', title:text('Workforce intelligence','تحليل وتخطيط القوى العاملة'), description:text('Capacity models, forecasting, scheduling, and operational reporting that turn complex data into a useful next step.','نماذج سعة وتنبؤ وجداول وتقارير تشغيلية بتحول البيانات المعقدة لخطوة واضحة.'), stack:'CAPACITY PLANNING / SQL / EXCEL' },
    { number:'02', icon:'⌘', title:text('Business software','أنظمة أعمال متكاملة'), description:text('Practical SaaS and ERP products, branded portals, and responsive interfaces designed around your daily workflow.','منتجات SaaS وERP وبوابات بهوية مشروعك وواجهات متجاوبة مصممة حوالين شغلك اليومي.'), stack:'REACT / TYPESCRIPT / PHP' },
    { number:'03', icon:'✳', title:text('Automation that fits','أتمتة مناسبة لشغلك'), description:text('Python and SQL workflows that take repetitive preparation and reporting off your hands, so you can focus on decisions.','دورات عمل Python وSQL بتقلل شغل التجهيز والتقارير المتكرر عشان تركز على القرار.'), stack:'PYTHON / DATA PROCESSING / REPORTING' }
  ];
  const stories = {
  "ps-cafe": [
    [
      "A single operational picture",
      "صورة تشغيل واحدة"
    ],
    [
      "Connect a session to the devices, café orders, and shift that give it context.",
      "ربط الجلسة بالأجهزة وطلبات الكافيه والوردية اللي بتنتمي لها."
    ],
    [
      "A working public demo",
      "ديمو عام قابل للتجربة"
    ],
    [
      "Device timers, orders, and billing can be explored together in the public demo.",
      "تقدر تستكشف مؤقتات الأجهزة والطلبات والحسابات مع بعض في الديمو العام."
    ]
  ],
  "sigma": [
    [
      "Start with the patient’s next step",
      "نبدأ بخطوة المريض الجاية"
    ],
    [
      "Organize the experience around finding a service, a branch, or a way to get in touch.",
      "تنظيم التجربة حوالين الوصول لخدمة أو فرع أو طريقة للتواصل."
    ],
    [
      "A live bilingual service website",
      "موقع خدمات منشور بلغتين"
    ],
    [
      "The public website brings laboratory information and enquiry paths into one responsive experience.",
      "الموقع العام بيجمع معلومات المعامل وطرق الاستفسار في تجربة متجاوبة."
    ]
  ],
  "rawdaty": [
    [
      "One platform, distinct nursery identities",
      "منصة واحدة وهوية مستقلة لكل حضانة"
    ],
    [
      "Keep each nursery’s identity while connecting the administrative modules around it.",
      "الحفاظ على هوية كل حضانة مع ربط وحدات الإدارة حواليها."
    ],
    [
      "A locally built platform interface",
      "واجهة منصة مبنية محلياً"
    ],
    [
      "The existing build includes modules for attendance, classes, reporting, and finance; the image shows its public landing page.",
      "النسخة المحلية فيها وحدات للحضور والفصول والتقارير والماليات؛ الصورة بتعرض صفحة التعريف العامة."
    ]
  ],
  "aeterna": [
    [
      "Unify finance, CRM & ops",
      "توحيد المالية والعملاء والتشغيل"
    ],
    [
      "Connect executive cashflow KPIs, customer billing, suppliers, inventory, and shift attendance in one interface.",
      "ربط مؤشرات السيولة المالية وفواتير العملاء والموردين والمخازن وحضور الورديات في واجهة واحدة."
    ],
    [
      "A live PHP ERP & CRM platform",
      "منصة ERP وCRM حية مبنية بـ PHP"
    ],
    [
      "Includes live liquidity tracking, CRM invoicing, project management, procurement logs, and daily shift controls.",
      "تضم متابعة السيولة الفورية وفواتير العملاء وإدارة المشاريع والمشتريات وضوابط الورديات اليومية."
    ]
  ],
  "wfm": [
    [
      "Make the workflow repeatable",
      "نخلي دورة الشغل قابلة للتكرار"
    ],
    [
      "Connect planning assumptions, processing scripts, and reporting into a consistent workflow.",
      "ربط افتراضات التخطيط وسكربتات المعالجة والتقارير في دورة عمل ثابتة."
    ],
    [
      "Planning and reporting tools",
      "أدوات تخطيط وتقارير"
    ],
    [
      "The reviewed toolkit contains staffing models, scheduling scripts, and operational reporting utilities.",
      "الأدوات اللي اتراجعت بتشمل نماذج عمالة وسكربتات جداول وأدوات تقارير تشغيلية."
    ]
  ],
  "sla": [
    [
      "Keep follow-up in one context",
      "المتابعة في سياق واحد"
    ],
    [
      "Bring tracking and synchronization tooling around a dedicated operational interface.",
      "جمع أدوات المتابعة والمزامنة حوالين واجهة تشغيل مخصصة."
    ],
    [
      "An internal tracking project",
      "مشروع متابعة داخلي"
    ],
    [
      "The local project contains tracking interfaces, SQL monitoring, and Outlook synchronization tooling.",
      "المشروع المحلي فيه واجهات متابعة ومراقبة SQL وأدوات مزامنة Outlook."
    ]
  ],
  "retail": [
    [
      "Design around the shift handover",
      "التصميم حوالين تسليم الوردية"
    ],
    [
      "Group the responsibilities of management, HR, and daily follow-ups into clear modules.",
      "تجميع مسؤوليات الإدارة والموارد البشرية والمتابعة اليومية في وحدات واضحة."
    ],
    [
      "Structured retail operations modules",
      "وحدات منظمة لتشغيل الفروع"
    ],
    [
      "The source project includes attendance, targets, handovers, and administrative history.",
      "كود المشروع بيشمل الحضور والمستهدفات وتسليم الورديات والسجل الإداري."
    ]
  ],
  "avaya": [
    [
      "Turn recurring preparation into a process",
      "تحويل التجهيز المتكرر لعملية ثابتة"
    ],
    [
      "Use focused scripts for recurring processing steps rather than repeating the preparation by hand.",
      "استخدام سكربتات مخصصة لخطوات المعالجة المتكررة بدل إعادة التجهيز يدوياً."
    ],
    [
      "Purpose-built processing utilities",
      "أدوات معالجة مخصصة"
    ],
    [
      "The reviewed local files contain Avaya and ECH processing scripts and operational analysis support.",
      "الملفات المحلية اللي اتراجعت فيها سكربتات معالجة Avaya وECH وأدوات دعم التحليل التشغيلي."
    ]
  ]
};
  window.PORTFOLIO = Object.freeze({projects, certificates, experience, services, stories});
})();

