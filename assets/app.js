(function () {
  "use strict";

  const STORAGE = {
    initialized: "leave_portal_demo_initialized_v1",
    requests: "leave_portal_demo_requests_v1",
    notifications: "leave_portal_demo_notifications_v1",
    session: "leave_portal_demo_session_v1",
    language: "leave_portal_demo_language_v1"
  };

  const I18N = {
    en: {
      sign_out: "Sign Out",
      role_employee: "Employee",
      role_hr: "HR",
      role_manager: "Manager",
      role_user: "User",
      to: "to",
      left: "left",
      more: "more",
      pending: "Pending",
      status_pending_hr: "Pending HR",
      status_pending_manager: "Pending Manager",
      status_approved: "Approved",
      status_rejected: "Rejected",
      fill_required: "Please fill all required fields with valid dates.",
      no_requests_employee: "No leave requests for this employee yet.",
      no_requests_tab: "No requests in this tab.",
      no_requests_pending_manager: "No requests pending manager approval.",
      no_notifications: "No notifications yet.",
      request_submitted_hr: "Request submitted. Email sent to HR.",
      hr_approved_manager: "HR approved. Email sent to Manager.",
      hr_rejected_employee: "HR rejected. Email sent to Employee.",
      manager_approved_final: "Manager approved. Final approval email sent.",
      manager_rejected_employee: "Manager rejected. Email sent to Employee.",
      logged_in_as: "Logged in as",
      redirecting: "Redirecting...",
      view: "View",
      download_pdf: "Download PDF",
      approve: "Approve",
      reject: "Reject",
      employee_space: "Employee Space",
      dashboard: "Dashboard",
      my_requests: "My Requests",
      notification_log: "Notification Log",
      employee_account: "Employee Account",
      employee_dashboard: "Employee Dashboard",
      employee_dashboard_sub: "Track balances, submit requests, and monitor approvals in one place.",
      apply_leave: "Apply Leave",
      available_leaves: "Available Leaves",
      approved: "Approved",
      rejected: "Rejected",
      statuses_line: "Statuses: Pending HR, Pending Manager, Approved, Rejected",
      request_id: "Request ID",
      leave_type: "Leave Type",
      dates: "Dates",
      days: "Days",
      reason: "Reason",
      status: "Status",
      created: "Created",
      security_note_title: "Security / HR Compliance Note",
      security_note_body: "Approvals are system-based. No signature image is used. Each action is recorded with user role, timestamp, and reference ID.",
      security_note_demo: "Mock email notifications are simulated for demo only.",
      apply_leave_title: "Apply Leave",
      leave_type_select: "Select leave type",
      annual: "Annual",
      sick: "Sick",
      emergency: "Emergency",
      unpaid: "Unpaid",
      start_date: "Start Date",
      end_date: "End Date",
      total_days: "Total Days",
      reason_placeholder: "Enter leave reason",
      address_absent: "Address While Absent",
      address_absent_placeholder: "Enter your temporary address while on leave",
      responsible_person: "Person Responsible (Name / Contact)",
      responsible_person_placeholder: "e.g. Ali Hassan - +966 50 123 4567",
      attachment_ui: "Attachment (UI only)",
      cancel: "Cancel",
      submit_request: "Submit Request",
      search_employee: "Search requests, dates, statuses",
      hr_command_center: "HR Command Center",
      approvals: "Approvals",
      approval_queues: "Approval Queues",
      hr_officer: "HR Officer",
      hr_leave_approvals: "HR Leave Approvals",
      hr_leave_approvals_sub: "Review and route requests with policy-compliant digital approvals.",
      queue_help: "Queue tabs show where each request is in the approval workflow.",
      request: "Request",
      employee: "Employee",
      type: "Type",
      balance: "Balance",
      actions: "Actions",
      security_note_hr_sub: "Digital trace: approved-by name, timestamp, and reference code are mandatory.",
      request_view: "Request View",
      search_hr: "Search by employee, request, or status",
      tab_pending_hr: "Pending HR",
      tab_pending_manager: "Pending Manager",
      tab_approved: "Approved",
      tab_rejected: "Rejected",
      manager_console: "Manager Console",
      final_approvals: "Final Approvals",
      team_calendar: "Team Calendar",
      manager_desk: "Manager Approval Desk",
      manager_desk_sub: "Review HR-approved leave requests and finalize decisions.",
      final_approved: "Final Approved",
      approval_queue: "Approval Queue",
      pending_manager_requests: "Pending Manager Requests",
      pending_manager_requests_sub: "Requests promoted by HR for final approval.",
      manager_role_sub: "General Manager",
      team_calendar_sub: "Approved leave requests are shown on the relevant calendar dates.",
      my_leave_calendar: "My Leave Calendar",
      employee_calendar_sub: "Only your leave requests are shown on this calendar.",
      hr_leave_calendar: "Leave Calendar",
      hr_calendar_sub: "All leave requests are shown on this calendar for HR visibility.",
      search_manager: "Search employees or leave type",
      prev: "Prev",
      next: "Next",
      monday: "Monday",
      tuesday: "Tuesday",
      wednesday: "Wednesday",
      thursday: "Thursday",
      friday: "Friday",
      saturday: "Saturday",
      sunday: "Sunday"
    },
    ar: {
      sign_out: "تسجيل الخروج",
      role_employee: "موظف",
      role_hr: "الموارد البشرية",
      role_manager: "الإدارة",
      role_user: "مستخدم",
      to: "إلى",
      left: "متبقي",
      more: "أكثر",
      pending: "قيد الانتظار",
      status_pending_hr: "بانتظار الموارد البشرية",
      status_pending_manager: "بانتظار المدير",
      status_approved: "موافق عليه",
      status_rejected: "مرفوض",
      fill_required: "يرجى تعبئة جميع الحقول المطلوبة مع تواريخ صحيحة.",
      no_requests_employee: "لا توجد طلبات إجازة لهذا الموظف حالياً.",
      no_requests_tab: "لا توجد طلبات في هذا التبويب.",
      no_requests_pending_manager: "لا توجد طلبات بانتظار اعتماد المدير.",
      no_notifications: "لا توجد إشعارات حالياً.",
      request_submitted_hr: "تم إرسال الطلب. تم إرسال بريد إلى الموارد البشرية.",
      hr_approved_manager: "تم اعتماد الطلب من الموارد البشرية. تم إرسال بريد إلى المدير.",
      hr_rejected_employee: "تم رفض الطلب من الموارد البشرية. تم إرسال بريد إلى الموظف.",
      manager_approved_final: "تم اعتماد الطلب من المدير. تم إرسال بريد الاعتماد النهائي.",
      manager_rejected_employee: "تم رفض الطلب من المدير. تم إرسال بريد إلى الموظف.",
      logged_in_as: "تم تسجيل الدخول كـ",
      redirecting: "جاري التحويل...",
      view: "عرض",
      download_pdf: "تنزيل PDF",
      approve: "اعتماد",
      reject: "رفض",
      employee_space: "مساحة الموظف",
      dashboard: "لوحة التحكم",
      my_requests: "طلباتي",
      notification_log: "سجل الإشعارات",
      employee_account: "حساب الموظف",
      employee_dashboard: "لوحة الموظف",
      employee_dashboard_sub: "تابع الرصيد، وقدّم الطلبات، وراقب الاعتمادات في مكان واحد.",
      apply_leave: "طلب إجازة",
      available_leaves: "الإجازات المتاحة",
      approved: "معتمد",
      rejected: "مرفوض",
      statuses_line: "الحالات: بانتظار الموارد البشرية، بانتظار المدير، معتمد، مرفوض",
      request_id: "رقم الطلب",
      leave_type: "نوع الإجازة",
      dates: "التواريخ",
      days: "الأيام",
      reason: "السبب",
      status: "الحالة",
      created: "تاريخ الإنشاء",
      security_note_title: "ملاحظة الأمان / التوافق",
      security_note_body: "جميع الموافقات تتم عبر النظام دون استخدام صورة توقيع. يتم تسجيل كل إجراء مع الدور والوقت والرقم المرجعي.",
      security_note_demo: "تنبيهات البريد الإلكتروني هنا محاكاة لغرض العرض فقط.",
      apply_leave_title: "تقديم طلب إجازة",
      leave_type_select: "اختر نوع الإجازة",
      annual: "سنوية",
      sick: "مرضية",
      emergency: "طارئة",
      unpaid: "غير مدفوعة",
      start_date: "تاريخ البداية",
      end_date: "تاريخ النهاية",
      total_days: "إجمالي الأيام",
      reason_placeholder: "اكتب سبب الإجازة",
      address_absent: "العنوان أثناء الإجازة",
      address_absent_placeholder: "أدخل عنوانك المؤقت أثناء الإجازة",
      responsible_person: "الشخص المسؤول (الاسم / التواصل)",
      responsible_person_placeholder: "مثال: علي حسن - ‎+966 50 123 4567",
      attachment_ui: "مرفق (واجهة فقط)",
      cancel: "إلغاء",
      submit_request: "إرسال الطلب",
      search_employee: "ابحث في الطلبات أو التواريخ أو الحالات",
      hr_command_center: "مركز قيادة الموارد البشرية",
      approvals: "الاعتمادات",
      approval_queues: "صفوف الاعتماد",
      hr_officer: "موظف موارد بشرية",
      hr_leave_approvals: "اعتمادات إجازات الموارد البشرية",
      hr_leave_approvals_sub: "راجع الطلبات ووجّهها بموافقات رقمية متوافقة مع السياسة.",
      queue_help: "تبويبات الصفوف توضح موقع كل طلب داخل دورة الاعتماد.",
      request: "الطلب",
      employee: "الموظف",
      type: "النوع",
      balance: "الرصيد",
      actions: "الإجراءات",
      security_note_hr_sub: "التتبع الرقمي: اسم المعتمد والوقت والرقم المرجعي عناصر إلزامية.",
      request_view: "عرض الطلب",
      search_hr: "ابحث بالموظف أو الطلب أو الحالة",
      tab_pending_hr: "بانتظار الموارد البشرية",
      tab_pending_manager: "بانتظار المدير",
      tab_approved: "معتمد",
      tab_rejected: "مرفوض",
      manager_console: "وحدة المدير",
      final_approvals: "الاعتمادات النهائية",
      team_calendar: "تقويم الفريق",
      manager_desk: "مكتب اعتماد المدير",
      manager_desk_sub: "راجع الطلبات المعتمدة من الموارد البشرية واتخذ القرار النهائي.",
      final_approved: "معتمد نهائي",
      approval_queue: "صف الاعتماد",
      pending_manager_requests: "طلبات بانتظار المدير",
      pending_manager_requests_sub: "طلبات تم تحويلها من الموارد البشرية للاعتماد النهائي.",
      manager_role_sub: "المدير العام",
      team_calendar_sub: "يتم عرض طلبات الإجازة المعتمدة في التواريخ المناسبة داخل التقويم.",
      my_leave_calendar: "تقويم إجازاتي",
      employee_calendar_sub: "يتم عرض طلبات إجازاتك فقط في هذا التقويم.",
      hr_leave_calendar: "تقويم الإجازات",
      hr_calendar_sub: "يتم عرض جميع طلبات الإجازة في هذا التقويم لعرض الموارد البشرية.",
      search_manager: "ابحث بالموظفين أو نوع الإجازة",
      prev: "السابق",
      next: "التالي",
      monday: "الاثنين",
      tuesday: "الثلاثاء",
      wednesday: "الأربعاء",
      thursday: "الخميس",
      friday: "الجمعة",
      saturday: "السبت",
      sunday: "الأحد"
    }
  };

  let flashRequestId = "";

  document.addEventListener("DOMContentLoaded", function () {
    const page = document.body.dataset.page || "";

    seedDemoData();
    if (page !== "index") applyPageLanguage(page);
    hydrateUserHeader();
    bindSignOut();
    initSidebarAnchors();
    renderNotificationLog();

    if (page === "index") initIndexPage();
    if (page === "employee") initEmployeePage();
    if (page === "hr") initHrPage();
    if (page === "manager") initManagerPage();
  });

  function initSidebarAnchors() {
    const links = document.querySelectorAll(".sidebar-nav a[href^='#']");
    if (!links.length) return;

    function setActive(targetId) {
      links.forEach(function (item) {
        item.classList.remove("anchor-active");
        if (item.getAttribute("href") === targetId) {
          item.classList.add("anchor-active");
        }
      });
    }

    links.forEach(function (link) {
      link.addEventListener("click", function (event) {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const target = document.querySelector(targetId);
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActive(targetId);
        setTimeout(function () {
          history.replaceState(null, "", targetId);
        }, 200);
      });
    });

    if (window.location.hash) {
      setActive(window.location.hash);
    }
  }

  function getCurrentLanguage() {
    return localStorage.getItem(STORAGE.language) === "ar" ? "ar" : "en";
  }

  function tr(key) {
    const lang = getCurrentLanguage();
    return (I18N[lang] && I18N[lang][key]) || (I18N.en && I18N.en[key]) || key;
  }

  function applyPageLanguage(page) {
    const lang = getCurrentLanguage();
    document.documentElement.setAttribute("lang", lang);
    document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    document.body.classList.toggle("lang-ar", lang === "ar");

    if (page === "employee") applyEmployeeLanguage();
    if (page === "hr") applyHrLanguage();
    if (page === "manager") applyManagerLanguage();
  }

  function applyEmployeeLanguage() {
    const navItems = document.querySelectorAll(".sidebar-nav .nav-item");
    const stats = document.querySelectorAll(".stats-grid .stat-card p");
    const headers = document.querySelectorAll("#my-requests thead th");
    const formLabels = document.querySelectorAll("#apply-leave-form > label");
    const modalButtons = document.querySelectorAll("#apply-leave-form .modal-actions .btn");
    const leaveTypeOptions = document.querySelectorAll("#leave-type option");

    setTextBySelector(".brand-sub", tr("employee_space"));
    if (navItems[0]) navItems[0].textContent = tr("dashboard");
    if (navItems[1]) navItems[1].textContent = tr("my_requests");
    if (navItems[2]) navItems[2].textContent = tr("notification_log");
    setTextBySelector(".logout-btn", tr("sign_out"));
    setInputPlaceholder(".search-box input", tr("search_employee"));
    setTextBySelector(".user-sub", tr("employee_account"));
    setTextBySelector(".section-header h1", tr("employee_dashboard"));
    setTextBySelector(".section-header p", tr("employee_dashboard_sub"));
    setText("open-apply-modal", tr("apply_leave"));

    if (stats[0]) stats[0].textContent = tr("available_leaves");
    if (stats[1]) stats[1].textContent = tr("pending");
    if (stats[2]) stats[2].textContent = tr("approved");
    if (stats[3]) stats[3].textContent = tr("rejected");

    setTextBySelector("#my-requests .card-head h2", tr("my_requests"));
    setTextBySelector("#my-requests .card-head .muted", tr("statuses_line"));
    updateTableHeaders(headers, [tr("request_id"), tr("leave_type"), tr("dates"), tr("days"), tr("reason"), tr("status"), tr("created")]);

    setTextBySelector(".security-note h3", tr("security_note_title"));
    const secP = document.querySelectorAll(".security-note p");
    if (secP[0]) secP[0].textContent = tr("security_note_body");
    if (secP[1]) secP[1].textContent = tr("security_note_demo");
    setTextBySelector("#employee-calendar .card-head h3", tr("my_leave_calendar"));
    setText("employee-calendar-prev", tr("prev"));
    setText("employee-calendar-next", tr("next"));
    setTextBySelector("#employee-calendar > .muted", tr("employee_calendar_sub"));
    const weekDays = document.querySelectorAll("#employee-calendar .team-weekdays span");
    if (weekDays[0]) weekDays[0].textContent = tr("monday");
    if (weekDays[1]) weekDays[1].textContent = tr("tuesday");
    if (weekDays[2]) weekDays[2].textContent = tr("wednesday");
    if (weekDays[3]) weekDays[3].textContent = tr("thursday");
    if (weekDays[4]) weekDays[4].textContent = tr("friday");
    if (weekDays[5]) weekDays[5].textContent = tr("saturday");
    if (weekDays[6]) weekDays[6].textContent = tr("sunday");
    setTextBySelector("#notification-log .card-head h3", tr("notification_log"));
    setTextBySelector("#apply-modal .modal-head h3", tr("apply_leave_title"));

    setLabelText(formLabels[0], tr("leave_type"));
    setLabelText(formLabels[1], tr("start_date"));
    setLabelText(formLabels[2], tr("end_date"));
    setLabelText(formLabels[3], tr("total_days"));
    setLabelText(formLabels[4], tr("reason"));
    setLabelText(formLabels[5], tr("address_absent"));
    setLabelText(formLabels[6], tr("responsible_person"));
    setLabelText(formLabels[7], tr("attachment_ui"));

    if (leaveTypeOptions[0]) leaveTypeOptions[0].textContent = tr("leave_type_select");
    if (leaveTypeOptions[1]) leaveTypeOptions[1].textContent = tr("annual");
    if (leaveTypeOptions[2]) leaveTypeOptions[2].textContent = tr("sick");
    if (leaveTypeOptions[3]) leaveTypeOptions[3].textContent = tr("emergency");
    if (leaveTypeOptions[4]) leaveTypeOptions[4].textContent = tr("unpaid");

    setInputPlaceholder("#reason", tr("reason_placeholder"));
    setInputPlaceholder("#absent-address", tr("address_absent_placeholder"));
    setInputPlaceholder("#responsible-person", tr("responsible_person_placeholder"));

    if (modalButtons[0]) modalButtons[0].textContent = tr("cancel");
    if (modalButtons[1]) modalButtons[1].textContent = tr("submit_request");
  }

  function applyHrLanguage() {
    const navItems = document.querySelectorAll(".sidebar-nav .nav-item");
    const headers = document.querySelectorAll("#hr-tabs thead th");
    const secP = document.querySelectorAll(".security-note p");

    setTextBySelector(".brand-sub", tr("hr_command_center"));
    if (navItems[0]) {
      const count = navItems[0].querySelector(".nav-count");
      navItems[0].innerHTML = tr("approvals") + " " + (count ? count.outerHTML : "");
    }
    if (navItems[1]) navItems[1].textContent = tr("approval_queues");
    if (navItems[2]) navItems[2].textContent = tr("notification_log");
    setTextBySelector(".logout-btn", tr("sign_out"));
    setInputPlaceholder(".search-box input", tr("search_hr"));
    setTextBySelector(".user-sub", tr("hr_officer"));
    setTextBySelector(".section-header h1", tr("hr_leave_approvals"));
    setTextBySelector(".section-header p", tr("hr_leave_approvals_sub"));
    setTextBySelector(".hr-tab-help", tr("queue_help"));

    updateTableHeaders(headers, [tr("request"), tr("employee"), tr("type"), tr("dates"), tr("balance"), tr("reason"), tr("status"), tr("actions")]);
    setTextBySelector(".security-note h3", tr("security_note_title"));
    if (secP[0]) secP[0].textContent = tr("security_note_body");
    if (secP[1]) secP[1].textContent = tr("security_note_hr_sub");
    setTextBySelector("#hr-calendar .card-head h3", tr("hr_leave_calendar"));
    setText("hr-calendar-prev", tr("prev"));
    setText("hr-calendar-next", tr("next"));
    setTextBySelector("#hr-calendar > .muted", tr("hr_calendar_sub"));
    const weekDays = document.querySelectorAll("#hr-calendar .team-weekdays span");
    if (weekDays[0]) weekDays[0].textContent = tr("monday");
    if (weekDays[1]) weekDays[1].textContent = tr("tuesday");
    if (weekDays[2]) weekDays[2].textContent = tr("wednesday");
    if (weekDays[3]) weekDays[3].textContent = tr("thursday");
    if (weekDays[4]) weekDays[4].textContent = tr("friday");
    if (weekDays[5]) weekDays[5].textContent = tr("saturday");
    if (weekDays[6]) weekDays[6].textContent = tr("sunday");
    setTextBySelector("#notification-log .card-head h3", tr("notification_log"));
    setTextBySelector("#request-drawer .drawer-head h3", tr("request_view"));
  }

  function applyManagerLanguage() {
    const navItems = document.querySelectorAll(".sidebar-nav .nav-item");
    const stats = document.querySelectorAll(".stats-grid .stat-card p");
    const headers = document.querySelectorAll(".table-card thead th");
    const weekDays = document.querySelectorAll(".team-weekdays span");

    setTextBySelector(".brand-sub", tr("manager_console"));
    if (navItems[0]) navItems[0].textContent = tr("final_approvals");
    if (navItems[1]) navItems[1].textContent = tr("team_calendar");
    if (navItems[2]) navItems[2].textContent = tr("notification_log");
    setTextBySelector(".logout-btn", tr("sign_out"));
    setInputPlaceholder(".search-box input", tr("search_manager"));
    setTextBySelector(".user-sub", tr("manager_role_sub"));
    setTextBySelector(".section-header h1", tr("manager_desk"));
    setTextBySelector(".section-header p", tr("manager_desk_sub"));

    if (stats[0]) stats[0].textContent = tr("tab_pending_manager");
    if (stats[1]) stats[1].textContent = tr("final_approved");
    if (stats[2]) stats[2].textContent = tr("rejected");
    if (stats[3]) stats[3].textContent = tr("approval_queue");

    setTextBySelector(".table-card .card-head h2", tr("pending_manager_requests"));
    setTextBySelector(".table-card .card-head .muted", tr("pending_manager_requests_sub"));
    updateTableHeaders(headers, [tr("request"), tr("employee"), tr("type"), tr("dates"), tr("days"), tr("status"), tr("actions")]);

    setTextBySelector("#team-calendar .card-head h3", tr("team_calendar"));
    setText("calendar-prev", tr("prev"));
    setText("calendar-next", tr("next"));
    if (weekDays[0]) weekDays[0].textContent = tr("monday");
    if (weekDays[1]) weekDays[1].textContent = tr("tuesday");
    if (weekDays[2]) weekDays[2].textContent = tr("wednesday");
    if (weekDays[3]) weekDays[3].textContent = tr("thursday");
    if (weekDays[4]) weekDays[4].textContent = tr("friday");
    if (weekDays[5]) weekDays[5].textContent = tr("saturday");
    if (weekDays[6]) weekDays[6].textContent = tr("sunday");
    setTextBySelector("#team-calendar > .muted", tr("team_calendar_sub"));
    setTextBySelector("#notification-log .card-head h3", tr("notification_log"));
    setTextBySelector("#manager-drawer .drawer-head h3", tr("request_view"));
  }

  function setTextBySelector(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  }

  function setInputPlaceholder(selector, value) {
    const element = document.querySelector(selector);
    if (element) element.setAttribute("placeholder", value);
  }

  function updateTableHeaders(elements, labels) {
    if (!elements || !labels) return;
    labels.forEach(function (label, index) {
      if (elements[index]) elements[index].textContent = label;
    });
  }

  function setLabelText(label, text) {
    if (!label) return;
    const node = label.firstChild;
    if (node && node.nodeType === 3) {
      node.nodeValue = "\n          " + text + "\n          ";
    } else {
      label.insertBefore(document.createTextNode(text + " "), label.firstChild || null);
    }
  }

  function seedDemoData() {
    if (localStorage.getItem(STORAGE.initialized)) return;

    const seededRequests = [
      {
        id: "LV-2026-001",
        employee: "Ahmed Khan",
        department: "Sales",
        leaveType: "Annual",
        startDate: "2026-03-02",
        endDate: "2026-03-05",
        days: 4,
        reason: "Family travel",
        absentAddress: "Al Olaya District, Riyadh",
        responsiblePerson: "Ali Hassan - +966 50 123 4567",
        status: "Pending HR",
        createdAt: "2026-02-20 09:15 AM",
        referenceCode: "REF-26001-6812"
      },
      {
        id: "LV-2026-002",
        employee: "Sara Malik",
        department: "Accounts",
        leaveType: "Sick",
        startDate: "2026-02-25",
        endDate: "2026-02-26",
        days: 2,
        reason: "Medical rest",
        absentAddress: "Al Murabba, Riyadh",
        responsiblePerson: "Maha Saeed - +966 55 700 8812",
        status: "Pending Manager",
        createdAt: "2026-02-21 08:55 AM",
        hrApprovedBy: "Noura Al-Harbi",
        hrApprovedAt: "2026-02-22 11:30 AM",
        referenceCode: "REF-26002-7144"
      },
      {
        id: "LV-2026-003",
        employee: "Omar Ali",
        department: "Engineering",
        leaveType: "Emergency",
        startDate: "2026-02-18",
        endDate: "2026-02-19",
        days: 2,
        reason: "Personal emergency",
        absentAddress: "Al Nakheel, Jeddah",
        responsiblePerson: "Faisal Noor - +966 58 220 1143",
        status: "Approved",
        createdAt: "2026-02-16 02:30 PM",
        hrApprovedBy: "Noura Al-Harbi",
        managerApprovedBy: "SHIEKH (GM)",
        managerApprovedAt: "2026-02-17 04:45 PM",
        approvedAt: "2026-02-17 04:45 PM",
        referenceCode: "REF-26003-9920"
      }
    ];

    const seededNotifications = [
      {
        id: "LOG-202602200915",
        actor: "System",
        role: "demo",
        message: "Seed data loaded for Leave Portal demo.",
        requestId: "-",
        timestamp: "2026-02-24 09:00 AM",
        type: "info"
      }
    ];

    writeStore(STORAGE.requests, seededRequests);
    writeStore(STORAGE.notifications, seededNotifications);
    writeStore(STORAGE.session, {
      role: "employee",
      name: "Ahmed Khan",
      department: "Sales"
    });
    localStorage.setItem(STORAGE.initialized, "true");
  }

  function initIndexPage() {
    const profiles = {
      employee: { name: "Ahmed Khan", department: "Sales", redirect: "employee.html" },
      hr: { name: "Noura Al-Harbi", department: "HR", redirect: "hr.html" },
      manager: { name: "SHIEKH (GM)", department: "Executive", redirect: "manager.html" }
    };

    const i18n = {
      en: {
        portalTag: "Advanced Leave Management Portal",
        title: "Login",
        subtitle: "Secure role-based access for employee, HR, and management workflows.",
        username: "Username",
        usernamePh: "demo.user@portal",
        password: "Password",
        remember: "Remember me",
        forgot: "Forgot Password?",
        loginBtn: "Login",
        loginAs: "Login As",
        employee: "Employee",
        hr: "HR",
        management: "Management",
        note: "Approvals are system-based. No signature image is used. Each action is recorded with role, timestamp, and reference ID."
      },
      ar: {
        portalTag: "بوابة إدارة الإجازات المتقدمة",
        title: "تسجيل الدخول",
        subtitle: "دخول آمن حسب الدور للموظف والموارد البشرية والإدارة.",
        username: "اسم المستخدم",
        usernamePh: "demo.user@portal",
        password: "كلمة المرور",
        remember: "تذكرني",
        forgot: "هل نسيت كلمة المرور؟",
        loginBtn: "دخول",
        loginAs: "تسجيل الدخول كـ",
        employee: "موظف",
        hr: "الموارد البشرية",
        management: "الإدارة",
        note: "جميع الموافقات تتم عبر النظام دون استخدام صورة توقيع. يتم تسجيل كل إجراء مع الدور والوقت والرقم المرجعي."
      }
    };

    const form = document.getElementById("portal-login-form");
    const buttons = document.querySelectorAll(".demo-login");
    const langButtons = document.querySelectorAll(".lang-btn");
    let selectedRole = "employee";

    function byId(id) {
      return document.getElementById(id);
    }

    function applyIndexLanguage(language) {
      const lang = language === "ar" ? "ar" : "en";
      const t = i18n[lang];

      document.documentElement.setAttribute("lang", lang);
      document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
      document.body.classList.toggle("lang-ar", lang === "ar");

      setText("portal-tag", t.portalTag);
      setText("login-title", t.title);
      setText("login-subtitle", t.subtitle);
      setText("label-username-text", t.username);
      setText("label-password-text", t.password);
      setText("remember-text", t.remember);
      setText("forgot-link", t.forgot);
      setText("primary-login-btn", t.loginBtn);
      setText("city-role-label", t.loginAs);
      setText("role-employee", t.employee);
      setText("role-hr", t.hr);
      setText("role-management", t.management);
      setText("city-note", t.note);

      const usernameInput = byId("portal-username");
      if (usernameInput) usernameInput.placeholder = t.usernamePh;

      langButtons.forEach(function (btn) {
        const active = btn.dataset.lang === lang;
        btn.classList.toggle("active", active);
      });
    }

    function loginByRole(role) {
      const profile = profiles[role] || profiles.employee;
      writeStore(STORAGE.session, {
        role: role,
        name: profile.name,
        department: profile.department
      });
      showToast(tr("logged_in_as") + " " + readableRole(role) + ". " + tr("redirecting"), "info");
      setTimeout(function () {
        window.location.href = profile.redirect;
      }, 280);
    }

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        loginByRole(selectedRole);
      });
    }

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        const role = button.dataset.role || "employee";
        selectedRole = role;
        loginByRole(role);
      });
    });

    langButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const lang = button.dataset.lang === "ar" ? "ar" : "en";
        localStorage.setItem(STORAGE.language, lang);
        applyIndexLanguage(lang);
      });
    });

    applyIndexLanguage(localStorage.getItem(STORAGE.language) || "en");
  }

  function initEmployeePage() {
    const modal = document.getElementById("apply-modal");
    const form = document.getElementById("apply-leave-form");
    const openButton = document.getElementById("open-apply-modal");
    const closeButtons = document.querySelectorAll("[data-close-modal]");
    const startDateInput = document.getElementById("start-date");
    const endDateInput = document.getElementById("end-date");
    const totalDaysInput = document.getElementById("total-days");
    const employeeCalendarGrid = document.getElementById("employee-month-grid");
    const employeeCalendarMonthLabel = document.getElementById("employee-calendar-month-label");
    const employeeCalendarPrevBtn = document.getElementById("employee-calendar-prev");
    const employeeCalendarNextBtn = document.getElementById("employee-calendar-next");
    const session = getSession();
    const now = new Date();
    const calendarState = {
      cursor: new Date(now.getFullYear(), now.getMonth(), 1),
      initialized: false
    };

    if (openButton && modal) {
      openButton.addEventListener("click", function () {
        modal.classList.add("open");
      });
    }

    closeButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (modal) modal.classList.remove("open");
      });
    });

    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) modal.classList.remove("open");
      });
    }

    function updateDayCount() {
      const days = calculateDays(startDateInput.value, endDateInput.value);
      totalDaysInput.value = days > 0 ? String(days) : "";
    }

    if (startDateInput) startDateInput.addEventListener("change", updateDayCount);
    if (endDateInput) endDateInput.addEventListener("change", updateDayCount);

    if (employeeCalendarPrevBtn) {
      employeeCalendarPrevBtn.addEventListener("click", function () {
        calendarState.cursor = new Date(calendarState.cursor.getFullYear(), calendarState.cursor.getMonth() - 1, 1);
        renderEmployeeTable();
      });
    }

    if (employeeCalendarNextBtn) {
      employeeCalendarNextBtn.addEventListener("click", function () {
        calendarState.cursor = new Date(calendarState.cursor.getFullYear(), calendarState.cursor.getMonth() + 1, 1);
        renderEmployeeTable();
      });
    }

    if (form) {
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        const leaveType = document.getElementById("leave-type").value;
        const startDate = startDateInput.value;
        const endDate = endDateInput.value;
        const reason = document.getElementById("reason").value.trim();
        const absentAddress = document.getElementById("absent-address").value.trim();
        const responsiblePerson = document.getElementById("responsible-person").value.trim();
        const days = calculateDays(startDate, endDate);

        if (!leaveType || !startDate || !endDate || !reason || !absentAddress || !responsiblePerson || days < 1) {
          showToast(tr("fill_required"), "danger");
          return;
        }

        const requests = getRequests();
        const requestId = nextRequestId(requests);
        const request = {
          id: requestId,
          employee: session.name || "Ahmed Khan",
          department: session.department || "Sales",
          leaveType: leaveType,
          startDate: startDate,
          endDate: endDate,
          days: days,
          reason: reason,
          absentAddress: absentAddress,
          responsiblePerson: responsiblePerson,
          status: "Pending HR",
          createdAt: formatTimestamp(new Date()),
          referenceCode: createReferenceCode(requestId)
        };

        requests.unshift(request);
        setRequests(requests);
        flashRequestId = request.id;

        addNotification(tr("request_submitted_hr"), "info", request.id);
        form.reset();
        totalDaysInput.value = "";
        if (modal) modal.classList.remove("open");
        renderEmployeeTable();
      });
    }

    renderEmployeeTable();

    function renderEmployeeTable() {
      const sessionInfo = getSession();
      const requests = getRequests().filter(function (item) {
        return item.employee === sessionInfo.name;
      });
      const body = document.getElementById("employee-requests-body");

      const pendingCount = requests.filter(function (item) {
        return item.status === "Pending HR" || item.status === "Pending Manager";
      }).length;
      const approvedCount = requests.filter(function (item) {
        return item.status === "Approved";
      }).length;
      const rejectedCount = requests.filter(function (item) {
        return item.status === "Rejected";
      }).length;

      setText("available-leaves", "14");
      setText("pending-count", String(pendingCount));
      setText("approved-count", String(approvedCount));
      setText("rejected-count", String(rejectedCount));

      if (!body) return;
      if (!requests.length) {
        body.innerHTML = "<tr><td colspan='7' class='empty-cell'>" + escapeHtml(tr("no_requests_employee")) + "</td></tr>";
        renderEmployeeCalendar(requests);
        return;
      }

      body.innerHTML = requests.map(function (item) {
        const flashClass = item.id === flashRequestId ? "row-flash" : "";
        return "<tr class='" + flashClass + "'>" +
          "<td>" + escapeHtml(item.id) + "</td>" +
          "<td>" + escapeHtml(displayLeaveType(item.leaveType)) + "</td>" +
          "<td>" + formatRange(item.startDate, item.endDate) + "</td>" +
          "<td>" + escapeHtml(String(item.days)) + "</td>" +
          "<td>" + escapeHtml(truncate(item.reason, 45)) + "</td>" +
          "<td>" + statusBadge(item.status) + "</td>" +
          "<td>" + escapeHtml(item.createdAt || "-") + "</td>" +
          "</tr>";
      }).join("");

      flashRequestId = "";
      renderEmployeeCalendar(requests);
    }

    function renderEmployeeCalendar(requests) {
      if (!employeeCalendarGrid || !employeeCalendarMonthLabel) return;
      initEmployeeCalendarCursor(requests);
      const year = calendarState.cursor.getFullYear();
      const month = calendarState.cursor.getMonth();
      const monthStart = new Date(year, month, 1);
      employeeCalendarMonthLabel.textContent = monthStart.toLocaleDateString(getCurrentLanguage() === "ar" ? "ar-SA" : "en-US", { month: "long", year: "numeric" });

      const firstWeekday = (monthStart.getDay() + 6) % 7;
      const gridStart = new Date(year, month, 1 - firstWeekday);
      const eventMap = buildEmployeeEventMap(requests);
      const todayKey = toDateKey(new Date());
      const cells = [];

      for (let i = 0; i < 42; i += 1) {
        const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
        const cellKey = toDateKey(cellDate);
        const inMonth = cellDate.getMonth() === month;
        const isToday = cellKey === todayKey;
        const dayEvents = eventMap[cellKey] || [];

        let eventsHtml = "";
        if (dayEvents.length) {
          eventsHtml = dayEvents.slice(0, 2).map(function (item) {
            return "<div class='team-event-chip'>" +
              "<strong>" + escapeHtml(displayLeaveType(item.leaveType)) + "</strong> - " + escapeHtml(displayStatus(item.status)) + "</div>";
          }).join("");
          if (dayEvents.length > 2) {
            eventsHtml += "<div class='team-event-more'>+" + escapeHtml(String(dayEvents.length - 2)) + " " + escapeHtml(tr("more")) + "</div>";
          }
        }

        cells.push(
          "<article class='team-day-cell " + (inMonth ? "" : "out-month ") + (isToday ? "today-cell" : "") + "'>" +
          "<div class='team-day-top'><span class='team-day-number'>" + escapeHtml(String(cellDate.getDate())) + "</span>" +
          "<span class='team-day-add'>+</span></div>" +
          "<div class='team-day-events'>" + eventsHtml + "</div>" +
          "</article>"
        );
      }

      employeeCalendarGrid.innerHTML = cells.join("");
    }

    function initEmployeeCalendarCursor(requests) {
      if (calendarState.initialized) return;
      if (!requests.length) {
        calendarState.initialized = true;
        return;
      }
      const sorted = requests.slice().sort(function (a, b) {
        return String(a.startDate || "").localeCompare(String(b.startDate || ""));
      });
      const firstDate = parseIsoDate(sorted[0].startDate);
      if (firstDate) {
        calendarState.cursor = new Date(firstDate.getFullYear(), firstDate.getMonth(), 1);
      }
      calendarState.initialized = true;
    }

    function buildEmployeeEventMap(requests) {
      const map = {};
      requests.forEach(function (item) {
        const start = parseIsoDate(item.startDate);
        const end = parseIsoDate(item.endDate);
        if (!start || !end || end < start) return;
        const days = Math.min(60, Math.floor((end.getTime() - start.getTime()) / 86400000) + 1);
        for (let i = 0; i < days; i += 1) {
          const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
          const key = toDateKey(date);
          if (!map[key]) map[key] = [];
          map[key].push(item);
        }
      });
      return map;
    }
  }

  function initHrPage() {
    const tableBody = document.getElementById("hr-table-body");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const drawer = document.getElementById("request-drawer");
    const drawerContent = document.getElementById("drawer-content");
    const closeDrawerBtn = document.getElementById("close-drawer");
    const hrCalendarGrid = document.getElementById("hr-month-grid");
    const hrCalendarMonthLabel = document.getElementById("hr-calendar-month-label");
    const hrCalendarPrevBtn = document.getElementById("hr-calendar-prev");
    const hrCalendarNextBtn = document.getElementById("hr-calendar-next");
    const now = new Date();
    const state = {
      activeTab: "pending-hr",
      openRequestId: "",
      calendarCursor: new Date(now.getFullYear(), now.getMonth(), 1),
      calendarInitialized: false
    };

    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tabButtons.forEach(function (item) {
          item.classList.remove("active");
        });
        btn.classList.add("active");
        state.activeTab = btn.dataset.tab || "pending-hr";
        renderHrTable();
      });
    });

    if (closeDrawerBtn) {
      closeDrawerBtn.addEventListener("click", function () {
        if (drawer) drawer.classList.remove("open");
      });
    }

    if (hrCalendarPrevBtn) {
      hrCalendarPrevBtn.addEventListener("click", function () {
        state.calendarCursor = new Date(state.calendarCursor.getFullYear(), state.calendarCursor.getMonth() - 1, 1);
        renderHrTable();
      });
    }

    if (hrCalendarNextBtn) {
      hrCalendarNextBtn.addEventListener("click", function () {
        state.calendarCursor = new Date(state.calendarCursor.getFullYear(), state.calendarCursor.getMonth() + 1, 1);
        renderHrTable();
      });
    }

    if (tableBody) {
      tableBody.addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        const action = button.dataset.action;
        const requestId = button.dataset.id || "";
        const request = getRequests().find(function (item) {
          return item.id === requestId;
        });
        if (!request) return;

        if (action === "view") {
          state.openRequestId = request.id;
          if (drawer && drawerContent) {
            drawerContent.innerHTML = requestDetailsTemplate(request);
            drawer.classList.add("open");
          }
        }

        if (action === "approve") {
          const updated = getRequests();
          const target = updated.find(function (item) {
            return item.id === requestId;
          });
          if (!target || target.status !== "Pending HR") return;
          target.status = "Pending Manager";
          target.hrApprovedBy = getSession().name || "Noura Al-Harbi";
          target.hrApprovedAt = formatTimestamp(new Date());
          target.referenceCode = target.referenceCode || createReferenceCode(target.id);
          setRequests(updated);
          flashRequestId = target.id;
          addNotification(tr("hr_approved_manager"), "success", target.id);
          renderHrTable();
        }

        if (action === "reject") {
          const updated = getRequests();
          const target = updated.find(function (item) {
            return item.id === requestId;
          });
          if (!target || target.status !== "Pending HR") return;
          target.status = "Rejected";
          target.hrRejectedBy = getSession().name || "Noura Al-Harbi";
          target.hrRejectedAt = formatTimestamp(new Date());
          target.referenceCode = target.referenceCode || createReferenceCode(target.id);
          setRequests(updated);
          flashRequestId = target.id;
          addNotification(tr("hr_rejected_employee"), "danger", target.id);
          renderHrTable();
        }

        if (action === "download") {
          openPrintPage(request, "HR");
        }
      });
    }

    renderHrTable();

    function renderHrTable() {
      const allRequests = getRequests();
      updateHrIndicators(allRequests);
      renderHrCalendar(allRequests);

      const filtered = allRequests.filter(function (item) {
        if (state.activeTab === "pending-hr") return item.status === "Pending HR";
        if (state.activeTab === "pending-manager") return item.status === "Pending Manager";
        if (state.activeTab === "approved") return item.status === "Approved";
        if (state.activeTab === "rejected") return item.status === "Rejected";
        return false;
      });

      if (!tableBody) return;
      if (!filtered.length) {
        tableBody.innerHTML = "<tr><td colspan='8' class='empty-cell'>" + escapeHtml(tr("no_requests_tab")) + "</td></tr>";
        return;
      }

      tableBody.innerHTML = filtered.map(function (item) {
        const balance = Math.max(0, 14 - Number(item.days || 0));
        const flashClass = item.id === flashRequestId ? "row-flash" : "";
        let actions =
          "<button class='inline-btn' data-action='view' data-id='" + escapeAttr(item.id) + "'>" + escapeHtml(tr("view")) + "</button>" +
          "<button class='inline-btn' data-action='download' data-id='" + escapeAttr(item.id) + "'>" + escapeHtml(tr("download_pdf")) + "</button>";

        if (item.status === "Pending HR") {
          actions +=
            "<button class='inline-btn success' data-action='approve' data-id='" + escapeAttr(item.id) + "'>" + escapeHtml(tr("approve")) + "</button>" +
            "<button class='inline-btn danger' data-action='reject' data-id='" + escapeAttr(item.id) + "'>" + escapeHtml(tr("reject")) + "</button>";
        }

        return "<tr class='" + flashClass + "'>" +
          "<td>" + escapeHtml(item.id) + "</td>" +
          "<td>" + escapeHtml(item.employee) + "<br><span class='muted'>" + escapeHtml(item.department || "-") + "</span></td>" +
          "<td>" + escapeHtml(displayLeaveType(item.leaveType)) + "</td>" +
          "<td>" + formatRange(item.startDate, item.endDate) + "</td>" +
          "<td>" + escapeHtml(String(balance)) + " " + escapeHtml(tr("left")) + "</td>" +
          "<td>" + escapeHtml(truncate(item.reason, 42)) + "</td>" +
          "<td>" + statusBadge(item.status) + "</td>" +
          "<td><div class='action-row'>" + actions + "</div></td>" +
          "</tr>";
      }).join("");

      flashRequestId = "";
      const openRequest = getRequests().find(function (item) {
        return item.id === state.openRequestId;
      });
      if (openRequest && drawerContent && drawer && drawer.classList.contains("open")) {
        drawerContent.innerHTML = requestDetailsTemplate(openRequest);
      }
    }

    function updateHrIndicators(requests) {
      const counts = {
        "pending-hr": 0,
        "pending-manager": 0,
        "approved": 0,
        "rejected": 0
      };

      requests.forEach(function (item) {
        if (item.status === "Pending HR") counts["pending-hr"] += 1;
        if (item.status === "Pending Manager") counts["pending-manager"] += 1;
        if (item.status === "Approved") counts["approved"] += 1;
        if (item.status === "Rejected") counts["rejected"] += 1;
      });

      setText("hr-nav-pending-count", String(counts["pending-hr"]));

      tabButtons.forEach(function (button) {
        const tab = button.dataset.tab || "";
        if (!tab) return;
        if (tab === "pending-hr") button.textContent = tr("tab_pending_hr") + " (" + counts["pending-hr"] + ")";
        if (tab === "pending-manager") button.textContent = tr("tab_pending_manager") + " (" + counts["pending-manager"] + ")";
        if (tab === "approved") button.textContent = tr("tab_approved") + " (" + counts["approved"] + ")";
        if (tab === "rejected") button.textContent = tr("tab_rejected") + " (" + counts["rejected"] + ")";
      });
    }

    function renderHrCalendar(requests) {
      if (!hrCalendarGrid || !hrCalendarMonthLabel) return;
      initHrCalendarCursor(requests);
      const year = state.calendarCursor.getFullYear();
      const month = state.calendarCursor.getMonth();
      const monthStart = new Date(year, month, 1);
      hrCalendarMonthLabel.textContent = monthStart.toLocaleDateString(getCurrentLanguage() === "ar" ? "ar-SA" : "en-US", { month: "long", year: "numeric" });

      const firstWeekday = (monthStart.getDay() + 6) % 7;
      const gridStart = new Date(year, month, 1 - firstWeekday);
      const eventMap = buildHrEventMap(requests);
      const todayKey = toDateKey(new Date());
      const cells = [];

      for (let i = 0; i < 42; i += 1) {
        const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
        const cellKey = toDateKey(cellDate);
        const inMonth = cellDate.getMonth() === month;
        const isToday = cellKey === todayKey;
        const dayEvents = eventMap[cellKey] || [];

        let eventsHtml = "";
        if (dayEvents.length) {
          eventsHtml = dayEvents.slice(0, 2).map(function (item) {
            return "<div class='team-event-chip'>" +
              "<strong>" + escapeHtml(item.employee) + "</strong> - " + escapeHtml(displayLeaveType(item.leaveType)) + "</div>";
          }).join("");
          if (dayEvents.length > 2) {
            eventsHtml += "<div class='team-event-more'>+" + escapeHtml(String(dayEvents.length - 2)) + " " + escapeHtml(tr("more")) + "</div>";
          }
        }

        cells.push(
          "<article class='team-day-cell " + (inMonth ? "" : "out-month ") + (isToday ? "today-cell" : "") + "'>" +
          "<div class='team-day-top'><span class='team-day-number'>" + escapeHtml(String(cellDate.getDate())) + "</span>" +
          "<span class='team-day-add'>+</span></div>" +
          "<div class='team-day-events'>" + eventsHtml + "</div>" +
          "</article>"
        );
      }

      hrCalendarGrid.innerHTML = cells.join("");
    }

    function initHrCalendarCursor(requests) {
      if (state.calendarInitialized) return;
      if (!requests.length) {
        state.calendarInitialized = true;
        return;
      }
      const sorted = requests.slice().sort(function (a, b) {
        return String(a.startDate || "").localeCompare(String(b.startDate || ""));
      });
      const firstDate = parseIsoDate(sorted[0].startDate);
      if (firstDate) {
        state.calendarCursor = new Date(firstDate.getFullYear(), firstDate.getMonth(), 1);
      }
      state.calendarInitialized = true;
    }

    function buildHrEventMap(requests) {
      const map = {};
      requests.forEach(function (item) {
        const start = parseIsoDate(item.startDate);
        const end = parseIsoDate(item.endDate);
        if (!start || !end || end < start) return;
        const days = Math.min(60, Math.floor((end.getTime() - start.getTime()) / 86400000) + 1);
        for (let i = 0; i < days; i += 1) {
          const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
          const key = toDateKey(date);
          if (!map[key]) map[key] = [];
          map[key].push(item);
        }
      });
      return map;
    }
  }

  function initManagerPage() {
    const tableBody = document.getElementById("manager-table-body");
    const calendarGrid = document.getElementById("team-month-grid");
    const calendarMonthLabel = document.getElementById("calendar-month-label");
    const calendarPrevBtn = document.getElementById("calendar-prev");
    const calendarNextBtn = document.getElementById("calendar-next");
    const drawer = document.getElementById("manager-drawer");
    const drawerContent = document.getElementById("manager-drawer-content");
    const closeBtn = document.getElementById("close-manager-drawer");
    const now = new Date();
    const state = {
      openRequestId: "",
      calendarCursor: new Date(now.getFullYear(), now.getMonth(), 1),
      calendarInitialized: false
    };

    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        if (drawer) drawer.classList.remove("open");
      });
    }

    if (tableBody) {
      tableBody.addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action]");
        if (!button) return;
        const action = button.dataset.action;
        const requestId = button.dataset.id || "";
        const request = getRequests().find(function (item) {
          return item.id === requestId;
        });
        if (!request) return;

        if (action === "view") {
          state.openRequestId = request.id;
          if (drawer && drawerContent) {
            drawerContent.innerHTML = requestDetailsTemplate(request);
            drawer.classList.add("open");
          }
        }

        if (action === "approve") {
          const updated = getRequests();
          const target = updated.find(function (item) {
            return item.id === requestId;
          });
          if (!target || target.status !== "Pending Manager") return;
          target.status = "Approved";
          target.managerApprovedBy = getSession().name || "SHIEKH (GM)";
          target.managerApprovedAt = formatTimestamp(new Date());
          target.approvedAt = target.managerApprovedAt;
          target.referenceCode = target.referenceCode || createReferenceCode(target.id);
          setRequests(updated);
          flashRequestId = target.id;
          addNotification(tr("manager_approved_final"), "success", target.id);
          renderManagerData();
        }

        if (action === "reject") {
          const updated = getRequests();
          const target = updated.find(function (item) {
            return item.id === requestId;
          });
          if (!target || target.status !== "Pending Manager") return;
          target.status = "Rejected";
          target.managerRejectedBy = getSession().name || "SHIEKH (GM)";
          target.managerRejectedAt = formatTimestamp(new Date());
          target.referenceCode = target.referenceCode || createReferenceCode(target.id);
          setRequests(updated);
          flashRequestId = target.id;
          addNotification(tr("manager_rejected_employee"), "danger", target.id);
          renderManagerData();
        }

        if (action === "download") {
          openPrintPage(request, "Manager");
        }
      });
    }

    if (calendarPrevBtn) {
      calendarPrevBtn.addEventListener("click", function () {
        state.calendarCursor = new Date(state.calendarCursor.getFullYear(), state.calendarCursor.getMonth() - 1, 1);
        renderManagerData();
      });
    }

    if (calendarNextBtn) {
      calendarNextBtn.addEventListener("click", function () {
        state.calendarCursor = new Date(state.calendarCursor.getFullYear(), state.calendarCursor.getMonth() + 1, 1);
        renderManagerData();
      });
    }

    renderManagerData();

    function renderManagerData() {
      const all = getRequests();
      const pendingManager = all.filter(function (item) { return item.status === "Pending Manager"; });
      const approved = all.filter(function (item) { return item.status === "Approved"; });
      const rejected = all.filter(function (item) { return item.status === "Rejected"; });
      if (!state.calendarInitialized) {
        initCalendarCursor(approved, pendingManager);
      }

      setText("manager-pending-count", String(pendingManager.length));
      setText("manager-approved-count", String(approved.length));
      setText("manager-rejected-count", String(rejected.length));
      setText("manager-total-count", String(pendingManager.length + approved.length + rejected.length));

      if (tableBody) {
        if (!pendingManager.length) {
          tableBody.innerHTML = "<tr><td colspan='7' class='empty-cell'>" + escapeHtml(tr("no_requests_pending_manager")) + "</td></tr>";
        } else {
          tableBody.innerHTML = pendingManager.map(function (item) {
            const flashClass = item.id === flashRequestId ? "row-flash" : "";
            const actions =
              "<button class='inline-btn' data-action='view' data-id='" + escapeAttr(item.id) + "'>" + escapeHtml(tr("view")) + "</button>" +
              "<button class='inline-btn success' data-action='approve' data-id='" + escapeAttr(item.id) + "'>" + escapeHtml(tr("approve")) + "</button>" +
              "<button class='inline-btn danger' data-action='reject' data-id='" + escapeAttr(item.id) + "'>" + escapeHtml(tr("reject")) + "</button>" +
              "<button class='inline-btn' data-action='download' data-id='" + escapeAttr(item.id) + "'>" + escapeHtml(tr("download_pdf")) + "</button>";

            return "<tr class='" + flashClass + "'>" +
              "<td>" + escapeHtml(item.id) + "</td>" +
              "<td>" + escapeHtml(item.employee) + "<br><span class='muted'>" + escapeHtml(item.department || "-") + "</span></td>" +
              "<td>" + escapeHtml(displayLeaveType(item.leaveType)) + "</td>" +
              "<td>" + formatRange(item.startDate, item.endDate) + "</td>" +
              "<td>" + escapeHtml(String(item.days)) + "</td>" +
              "<td>" + statusBadge(item.status) + "</td>" +
              "<td><div class='action-row'>" + actions + "</div></td>" +
              "</tr>";
          }).join("");
          flashRequestId = "";
        }
      }

      renderTeamCalendar(approved);

      const openRequest = getRequests().find(function (item) {
        return item.id === state.openRequestId;
      });
      if (openRequest && drawerContent && drawer && drawer.classList.contains("open")) {
        drawerContent.innerHTML = requestDetailsTemplate(openRequest);
      }
    }

    function initCalendarCursor(approved, pendingManager) {
      const source = approved.length ? approved : pendingManager;
      if (!source.length) {
        state.calendarInitialized = true;
        return;
      }
      const sorted = source.slice().sort(function (a, b) {
        return String(a.startDate || "").localeCompare(String(b.startDate || ""));
      });
      const firstDate = parseIsoDate(sorted[0].startDate);
      if (firstDate) {
        state.calendarCursor = new Date(firstDate.getFullYear(), firstDate.getMonth(), 1);
      }
      state.calendarInitialized = true;
    }

    function renderTeamCalendar(approved) {
      if (!calendarGrid || !calendarMonthLabel) return;
      const year = state.calendarCursor.getFullYear();
      const month = state.calendarCursor.getMonth();
      const monthStart = new Date(year, month, 1);

      calendarMonthLabel.textContent = monthStart.toLocaleDateString(getCurrentLanguage() === "ar" ? "ar-SA" : "en-US", { month: "long", year: "numeric" });

      const firstWeekday = (monthStart.getDay() + 6) % 7;
      const gridStart = new Date(year, month, 1 - firstWeekday);
      const eventMap = buildApprovedEventMap(approved);
      const todayKey = toDateKey(new Date());
      const cells = [];

      for (let i = 0; i < 42; i += 1) {
        const cellDate = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + i);
        const cellKey = toDateKey(cellDate);
        const inMonth = cellDate.getMonth() === month;
        const isToday = cellKey === todayKey;
        const dayEvents = eventMap[cellKey] || [];

        let eventsHtml = "";
        if (dayEvents.length) {
          eventsHtml = dayEvents.slice(0, 2).map(function (item) {
            return "<div class='team-event-chip'>" +
              "<strong>" + escapeHtml(item.employee) + "</strong> - " + escapeHtml(displayLeaveType(item.leaveType)) + "</div>";
          }).join("");
          if (dayEvents.length > 2) {
            eventsHtml += "<div class='team-event-more'>+" + escapeHtml(String(dayEvents.length - 2)) + " " + escapeHtml(tr("more")) + "</div>";
          }
        }

        cells.push(
          "<article class='team-day-cell " + (inMonth ? "" : "out-month ") + (isToday ? "today-cell" : "") + "'>" +
          "<div class='team-day-top'><span class='team-day-number'>" + escapeHtml(String(cellDate.getDate())) + "</span>" +
          "<span class='team-day-add'>+</span></div>" +
          "<div class='team-day-events'>" + eventsHtml + "</div>" +
          "</article>"
        );
      }

      calendarGrid.innerHTML = cells.join("");
    }

    function buildApprovedEventMap(approved) {
      const map = {};
      approved.forEach(function (item) {
        const start = parseIsoDate(item.startDate);
        const end = parseIsoDate(item.endDate);
        if (!start || !end || end < start) return;
        const days = Math.min(60, Math.floor((end.getTime() - start.getTime()) / 86400000) + 1);
        for (let i = 0; i < days; i += 1) {
          const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
          const key = toDateKey(date);
          if (!map[key]) map[key] = [];
          map[key].push(item);
        }
      });
      return map;
    }
  }

  function requestDetailsTemplate(request) {
    const pendingText = tr("pending");
    return (
      "<div class='detail-grid'>" +
      detailRow(tr("request_id"), request.id) +
      detailRow(tr("employee"), request.employee + " (" + (request.department || "-") + ")") +
      detailRow(tr("leave_type"), displayLeaveType(request.leaveType)) +
      detailRow(tr("dates"), formatRange(request.startDate, request.endDate)) +
      detailRow(tr("days"), String(request.days || "-")) +
      detailRow(tr("reason"), request.reason || "-") +
      detailRow(tr("address_absent"), request.absentAddress || "-") +
      detailRow(tr("responsible_person"), request.responsiblePerson || "-") +
      detailRow(tr("status"), displayStatus(request.status)) +
      detailRow(tr("created"), request.createdAt || "-") +
      detailRow("HR " + tr("status"), request.hrApprovedAt || request.hrRejectedAt || pendingText) +
      detailRow("Reference Code", request.referenceCode || "-") +
      detailRow("Digitally approved in portal", ((request.managerApprovedBy || request.hrApprovedBy || pendingText) + " | " + (request.managerApprovedAt || request.hrApprovedAt || pendingText))) +
      "</div>" +
      "<div class='security-banner'>" + escapeHtml(tr("security_note_body")) + "</div>"
    );
  }

  function detailRow(label, value) {
    return "<div class='detail-row'><span class='detail-label'>" + escapeHtml(label) +
      "</span><span class='detail-value'>" + escapeHtml(value) + "</span></div>";
  }

  function openPrintPage(request, actorRole) {
    const printWindow = window.open("", "_blank", "width=980,height=720");
    if (!printWindow) return;
    const generatedAt = formatTimestamp(new Date());
    const signatureBlock = actorRole === "HR"
      ? "<div class='block'><strong>Manager E-Signature (Sample)</strong>" +
        "<p class='sig-label'>Approved by Manager (Demo Sample)</p>" +
        "<p class='sig-name'>SHIEKH (GM)</p>" +
        "<p class='sig-meta'>Reference: " + escapeHtml(request.referenceCode || "-") + " | Timestamp: " +
        escapeHtml(request.managerApprovedAt || formatTimestamp(new Date())) + "</p></div>"
      : "";

    const html = "<!doctype html><html><head><meta charset='utf-8'>" +
      "<title>Leave Request " + escapeHtml(request.id) + "</title>" +
      "<style>" +
      "body{font-family:Arial,Helvetica,sans-serif;background:#f4f6fb;margin:0;padding:20px;color:#1e293b;}" +
      ".sheet{width:210mm;min-height:297mm;background:#fff;margin:0 auto;padding:24px;border:1px solid #dbe4f5;}" +
      "h1{margin:0 0 8px;font-size:22px;color:#1d4ed8;}p{margin:3px 0;font-size:13px;}" +
      ".block{margin-top:14px;padding:12px;border:1px solid #e2e8f0;background:#f8fafc;}" +
      "table{width:100%;border-collapse:collapse;margin-top:6px;}th,td{font-size:12px;padding:8px;border:1px solid #dbe4f5;text-align:left;}" +
      ".sig-label{font-size:12px;color:#64748b;margin-top:8px;}" +
      ".sig-name{font-family:'Segoe Script','Brush Script MT',cursive;font-size:24px;color:#0f172a;margin:2px 0 4px;}" +
      ".sig-meta{font-size:11px;color:#475569;}" +
      ".note{margin-top:16px;padding:10px;border:1px dashed #94a3b8;background:#f8fafc;font-size:12px;}" +
      "</style></head><body>" +
      "<div class='sheet'>" +
      "<h1>Leave Management Portal - Request Form</h1>" +
      "<p>Generated by: " + escapeHtml(actorRole) + " Portal</p>" +
      "<p>Generated at: " + escapeHtml(generatedAt) + "</p>" +
      "<div class='block'><strong>Request Metadata</strong>" +
      "<table><tr><th>Request ID</th><th>Created Time</th><th>HR Action Time</th><th>Reference Code</th></tr>" +
      "<tr><td>" + escapeHtml(request.id) + "</td><td>" + escapeHtml(request.createdAt || "-") + "</td><td>" +
      escapeHtml(request.hrApprovedAt || request.hrRejectedAt || "Pending") + "</td><td>" +
      escapeHtml(request.referenceCode || "-") + "</td></tr></table></div>" +
      "<div class='block'><strong>Employee and Leave Details</strong>" +
      "<table><tr><th>Employee</th><th>Department</th><th>Leave Type</th><th>Dates</th><th>Days</th></tr>" +
      "<tr><td>" + escapeHtml(request.employee) + "</td><td>" + escapeHtml(request.department || "-") + "</td><td>" +
      escapeHtml(request.leaveType) + "</td><td>" + formatRange(request.startDate, request.endDate) + "</td><td>" +
      escapeHtml(String(request.days || "-")) + "</td></tr></table>" +
      "<p><strong>Reason:</strong> " + escapeHtml(request.reason || "-") + "</p>" +
      "<p><strong>Address While Absent:</strong> " + escapeHtml(request.absentAddress || "-") + "</p>" +
      "<p><strong>Person Responsible:</strong> " + escapeHtml(request.responsiblePerson || "-") + "</p></div>" +
      "<div class='block'><strong>Approval History</strong>" +
      "<p>HR Approval: " + escapeHtml((request.hrApprovedBy || request.hrRejectedBy || "Pending")) + " | " +
      escapeHtml(request.hrApprovedAt || request.hrRejectedAt || "Pending") + "</p>" +
      "<p>Manager Approval: " + escapeHtml((request.managerApprovedBy || request.managerRejectedBy || "Pending")) + " | " +
      escapeHtml(request.managerApprovedAt || request.managerRejectedAt || "Pending") + "</p>" +
      "<p><strong>Digitally Approved via Leave Portal</strong> - No signature image is used.</p></div>" +
      signatureBlock +
      "<div class='note'>Approvals are system-based. No signature image is used. Each action is recorded with user role, timestamp, and reference ID.</div>" +
      "</div></body></html>";

    printWindow.document.open();
    printWindow.document.write(html);
    printWindow.document.close();
    setTimeout(function () {
      printWindow.print();
    }, 220);
  }

  function bindSignOut() {
    const buttons = document.querySelectorAll(".logout-btn");
    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        localStorage.removeItem(STORAGE.session);
        window.location.href = "index.html";
      });
    });
  }

  function hydrateUserHeader() {
    const session = getSession();
    document.querySelectorAll("[data-current-user]").forEach(function (el) {
      el.textContent = session.name;
    });
    document.querySelectorAll("[data-current-role]").forEach(function (el) {
      el.textContent = readableRole(session.role);
    });
    document.querySelectorAll("[data-avatar]").forEach(function (el) {
      el.textContent = toInitials(session.name);
    });
  }

  function renderNotificationLog() {
    const target = document.getElementById("notify-log-list");
    if (!target) return;
    const logs = getNotifications();
    if (!logs.length) {
      target.innerHTML = "<li class='log-item'><p>" + escapeHtml(tr("no_notifications")) + "</p></li>";
      return;
    }

    target.innerHTML = logs.slice(0, 18).map(function (item) {
      return "<li class='log-item'><p>" + escapeHtml(localizeNotificationMessage(item.message)) + "</p>" +
        "<div class='log-meta'>" + escapeHtml(item.timestamp) + " | " + escapeHtml(item.actor) +
        " (" + escapeHtml(item.role) + ") | " + escapeHtml(item.requestId || "-") + "</div></li>";
    }).join("");
  }

  function addNotification(message, type, requestId) {
    const session = getSession();
    const logs = getNotifications();
    logs.unshift({
      id: "LOG-" + Date.now(),
      actor: session.name || "User",
      role: readableRole(session.role),
      message: message,
      requestId: requestId || "-",
      timestamp: formatTimestamp(new Date()),
      type: type || "info"
    });
    writeStore(STORAGE.notifications, logs.slice(0, 120));
    showToast(message, type || "info");
    renderNotificationLog();
  }

  function localizeNotificationMessage(message) {
    const mappings = {
      "Request submitted. Email sent to HR.": tr("request_submitted_hr"),
      "HR approved. Email sent to Manager.": tr("hr_approved_manager"),
      "HR rejected. Email sent to Employee.": tr("hr_rejected_employee"),
      "Manager approved. Final approval email sent.": tr("manager_approved_final"),
      "Manager rejected. Email sent to Employee.": tr("manager_rejected_employee"),
      "Seed data loaded for Leave Portal demo.": getCurrentLanguage() === "ar" ? "تم تحميل بيانات تجريبية لبوابة الإجازات." : "Seed data loaded for Leave Portal demo."
    };
    return mappings[message] || message;
  }

  function showToast(message, type) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast " + (type || "info");
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(function () {
      toast.remove();
    }, 3200);
  }

  function getSession() {
    const session = readStore(STORAGE.session, null);
    if (session && session.name) return session;
    return { role: "employee", name: "Ahmed Khan", department: "Sales" };
  }

  function getRequests() {
    return readStore(STORAGE.requests, []);
  }

  function setRequests(requests) {
    writeStore(STORAGE.requests, requests);
  }

  function getNotifications() {
    return readStore(STORAGE.notifications, []);
  }

  function nextRequestId(requests) {
    const currentYear = new Date().getFullYear();
    let max = 0;
    requests.forEach(function (item) {
      const match = String(item.id || "").match(/^LV-\d{4}-(\d+)$/);
      if (!match) return;
      const value = Number(match[1]);
      if (value > max) max = value;
    });
    return "LV-" + String(currentYear) + "-" + String(max + 1).padStart(3, "0");
  }

  function createReferenceCode(requestId) {
    const compact = String(requestId).replace(/[^\d]/g, "").slice(-5);
    const random = Math.floor(Math.random() * 9000 + 1000);
    return "REF-" + compact + "-" + random;
  }

  function formatRange(startDate, endDate) {
    return formatDate(startDate) + " " + tr("to") + " " + formatDate(endDate);
  }

  function formatDate(isoDate) {
    if (!isoDate) return "-";
    const date = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(date.getTime())) return isoDate;
    return date.toLocaleDateString(getCurrentLanguage() === "ar" ? "ar-SA" : "en-US", { month: "short", day: "2-digit", year: "numeric" });
  }

  function parseIsoDate(isoDate) {
    if (!isoDate) return null;
    const date = new Date(isoDate + "T00:00:00");
    if (Number.isNaN(date.getTime())) return null;
    return date;
  }

  function toDateKey(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return year + "-" + month + "-" + day;
  }

  function calculateDays(startDate, endDate) {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate + "T00:00:00");
    const end = new Date(endDate + "T00:00:00");
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
    if (end < start) return 0;
    const millis = end.getTime() - start.getTime();
    return Math.floor(millis / 86400000) + 1;
  }

  function statusBadge(status) {
    return "<span class='status-badge " + statusClass(status) + "'>" + escapeHtml(displayStatus(status)) + "</span>";
  }

  function displayStatus(status) {
    if (status === "Pending HR") return tr("status_pending_hr");
    if (status === "Pending Manager") return tr("status_pending_manager");
    if (status === "Approved") return tr("status_approved");
    if (status === "Rejected") return tr("status_rejected");
    return status;
  }

  function statusClass(status) {
    if (status === "Pending HR") return "status-pending-hr";
    if (status === "Pending Manager") return "status-pending-manager";
    if (status === "Approved") return "status-approved";
    if (status === "Rejected") return "status-rejected";
    return "";
  }

  function displayLeaveType(type) {
    if (type === "Annual") return tr("annual");
    if (type === "Sick") return tr("sick");
    if (type === "Emergency") return tr("emergency");
    if (type === "Unpaid") return tr("unpaid");
    return type;
  }

  function formatTimestamp(date) {
    const d = date instanceof Date ? date : new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    let hour = d.getHours();
    const minute = String(d.getMinutes()).padStart(2, "0");
    const ampm = hour >= 12 ? "PM" : "AM";
    hour = hour % 12;
    if (hour === 0) hour = 12;
    const hourText = String(hour).padStart(2, "0");
    return year + "-" + month + "-" + day + " " + hourText + ":" + minute + " " + ampm;
  }

  function readableRole(role) {
    if (role === "employee") return tr("role_employee");
    if (role === "hr") return tr("role_hr");
    if (role === "manager") return tr("role_manager");
    return tr("role_user");
  }

  function toInitials(name) {
    if (!name) return "U";
    const parts = name.split(" ").filter(Boolean).slice(0, 2);
    return parts.map(function (part) {
      return part.charAt(0).toUpperCase();
    }).join("");
  }

  function truncate(text, maxLength) {
    if (!text) return "";
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength - 1) + "...";
  }

  function setText(id, value) {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  }

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function writeStore(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, "&#96;");
  }
})();

