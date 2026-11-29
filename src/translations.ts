export type Language = 'en' | 'hi' | 'ta';

export interface TranslationSchema {
  // Navigation & Branding
  brandName: string;
  appDescription: string;
  doctors: string;
  hospitals: string;
  patients: string;
  dashboard: string;
  emrRecords: string;
  patientManagement: string;
  logout: string;
  signIn: string;
  signup: string;
  orDivider: string;
  close: string;

  // General Actions
  save: string;
  cancel: string;
  backToDashboard: string;
  newConsultation: string;
  loading: string;
  errors: string;
  notifications: string;
  refresh: string;

  // Landing Screen
  clinicalPlatform: string;
  landingHeadline: string;
  landingSubtitle: string;
  landingDescription: string;
  landingFooter: string;

  // Login & Registration Screen
  loginPortalHeader: string;
  authorizedPersonnelOnly: string;
  patientPortalRegistrationHeader: string;
  patientPortalRegistrationSubtitle: string;
  newPatientSignUpTab: string;
  loginAsLabel: string;
  roleDoctor: string;
  rolePatient: string;
  fullNameLabel: string;
  fullNamePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  patientIdentifierLabel: string;
  patientIdentifierPlaceholder: string;
  passwordLabel: string;
  passwordPlaceholder: string;
  invalidCredentials: string;
  accessSystemButton: string;
  newPatientPrompt: string;
  returnToHomepage: string;
  regPatientIdLabel: string;
  regPatientIdHint: string;
  regPatientFullNameLabel: string;
  regPhoneLabel: string;
  regCreatePasswordLabel: string;
  regConfirmPasswordLabel: string;
  regActivatingAccount: string;
  regCreateActivateButton: string;
  regExistingAccountPrompt: string;
  regErrFullName: string;
  regErrEmail: string;
  regErrPhone: string;
  regErrPasswordLength: string;
  regErrPasswordMismatch: string;
  regSuccessRedirect: string;
  regNotifTitle: string;
  regNotifMessage: (name: string, patientId: string) => string;

  // Dashboard Overview
  helloDoctor: string;
  welcomeDoctorText: string;
  hospitalSystemConnected: string;
  secureSessionActive: string;
  newConsultationDesc: string;
  emrRecordsDesc: string;

  // Consultation Session Drawer
  consultationSessionHeader: string;
  consultationSessionSubtitle: string;
  minimizeSession: string;
  recordConversationHeader: string;
  activePatientAutoSave: string;
  noRegisteredPatientsOption: string;
  microphoneAriaStop: string;
  microphoneAriaStopConnecting: string;
  microphoneAriaStart: string;
  processingFinalTranscript: string;
  processingFinalTranscriptWait: string;
  recordingCompleted: string;
  recordingTimeLabel: string;
  stateLiveCapturing: string;
  stateStopping: string;
  stateConnecting: string;
  stateContinuousSpeech: string;
  tipLiveListening: string;
  tipStopping: string;
  tipConnecting: string;
  tipInitial: string;
  liveApiEngine: string;
  typePrescriptionLabel: string;
  typePrescriptionPlaceholder: string;
  targetLanguageLabel: string;
  languageHindi: string;
  languageTamil: string;
  translateToHindiButton: string;
  translateToTamilButton: string;
  translatingStatus: string;
  hindiTranslationLabel: string;
  tamilTranslationLabel: string;
  hindiTranslationPlaceholder: string;
  tamilTranslationPlaceholder: string;
  enterTextToTranslateError: string;
  submittingNote: string;
  submitRecordButton: string;
  generatingPrescription: string;
  digitalPrescriptionReady: string;
  digitalPrescriptionReadyDesc: (patientName: string) => string;
  viewPrescriptionPopup: string;
  digitalClinicalPrescriptionTitle: string;
  prescriptionModalFooterHint: string;
  closePopup: string;
  errEnterNotesFirst: string;
  errRegisterPatientFirst: string;
  savingTranscriptDb: string;
  savedTranscriptDbSuccess: (patientId: string) => string;
  savedTranscriptDbError: (errMsg: string) => string;

  // Dept Summary Panel
  deptSummaryHeader: string;
  todaysVisitsLabel: string;
  todaysVisitsValue: string;
  consultationsFiledLabel: string;
  consultationsFiledValue: string;
  avgSessionTimeLabel: string;
  avgSessionTimeValue: string;
  pendingLabApprovalsLabel: string;
  pendingLabApprovalsValue: string;

  // EMR view & Search Table
  emrTitleText: string;
  emrSubtitleText: string;
  searchPlaceholder: string;
  showingRecordsText: (count: number, total: number) => string;
  showingDbRecordsText: (count: number, total: number) => string;
  noMedicalRecordsFound: string;
  noMedicalRecordsSearchTip: string;
  emrEmptyTitle: string;
  emrEmptyDesc: string;
  emrClinicalComplaintSection: string;
  emrChiefComplaintLabel: string;
  emrIdentifiedSymptomsLabel: string;
  emrTreatmentPlanSection: string;
  emrPrescribedRxLabel: string;
  emrDosageInstructionsLabel: string;
  emrDoctorsAdviceLabel: string;
  emrRelationalTranscriptSection: string;
  emrLinkedDialogueLabel: string;
  emrNoRawTranscript: string;
  emrRelationalBadge: string;

  // Table Columns & Gender
  colSNo: string;
  colPatientId: string;
  colPatientName: string;
  colAge: string;
  colGender: string;
  genderMale: string;
  genderFemale: string;
  genderOther: string;
  colVisitDate: string;
  colDiagnosis: string;
  colPrescription: string;
  colFollowUpDate: string;

  // Database Audit Logs
  auditLogsTitle: string;
  auditLogsSubtitle: string;
  auditSecureVerified: string;
  auditLoading: string;
  auditRetry: string;
  auditEmptyTitle: string;
  auditEmptyDesc: string;
  auditPatientLabel: string;
  auditIdenticalSpeech: string;
  auditRawInputHeader: string;

  // Patient Management
  pmTitle: string;
  pmSubtitle: string;
  pmCloseForm: string;
  pmRegisterNewPatient: string;
  pmBackToDirectory: string;
  pmRegisteredDate: string;
  pmStartConsultation: string;
  pmBioMetrics: string;
  pmHeightCm: string;
  pmWeightKg: string;
  pmPhoneNumber: string;
  pmAddress: string;
  pmBloodGroup: string;
  pmKnownAllergies: string;
  pmNoKnownAllergies: string;
  pmConsultationHistory: string;
  pmNoConsultations: string;
  pmPrescriptionHistory: string;
  pmNoPrescriptions: string;
  pmNewPatientFormTitle: string;
  pmNewPatientFormSubtitle: string;
  pmCorrectErrors: string;
  pmFirstNameReq: string;
  pmLastNameReq: string;
  pmAgeReq: string;
  pmGenderReq: string;
  pmPhoneReq: string;
  pmPersonalAddress: string;
  pmAllergiesClinicalFlags: string;
  pmRegisterPatientBtn: string;
  pmSearchPlaceholder: string;
  pmSortBy: string;
  pmSortNewest: string;
  pmSortOldest: string;
  pmLoadingRegistry: string;
  pmNoMatchingPatients: string;
  pmNoMatchingPatientsTip: string;
  pmCreatedDate: string;
  pmSendEmailTitle: string;
  pmErrFirstNameReq: string;
  pmErrFirstNameMin: string;
  pmErrFirstNameInvalid: string;
  pmErrLastNameReq: string;
  pmErrLastNameMin: string;
  pmErrLastNameInvalid: string;
  pmErrAgeInvalid: string;
  pmErrHeightInvalid: string;
  pmErrWeightInvalid: string;
  pmErrPhoneReq: string;
  pmErrPhoneMin: string;
  pmErrEmailInvalid: string;
  pmRegisterSuccess: (patientId: string) => string;

  // Prescription Card & Modal Toolbar
  rxDocumentReady: string;
  rxCopied: string;
  rxCopyEmrText: string;
  rxSavedToEmrDb: string;
  rxSaveToEmrDb: string;
  rxGeneratingPdf: string;
  rxDownloadPdf: string;
  rxPdfDownloaded: string;
  rxPreviewPrint: string;
  rxModalTitle: string;
  rxAccreditedFooter: string;

  // Patient Portal Navigation & Views
  ppDashboard: string;
  ppMedicalHistory: string;
  ppPatientHistory: string;
  ppPrescriptions: string;
  ppAppointments: string;
  ppProfile: string;
  ppPortalBadge: string;
  ppWelcome: (firstName: string) => string;
  ppWelcomeSubtitle: string;
  ppAccountActive: string;
  ppBloodAgeSummary: (bloodGroup: string, age: string) => string;
  ppUpcomingAppointment: string;
  ppNone: string;
  ppDoctorName: string;
  ppDepartment: string;
  ppStatus: string;
  ppNoUpcomingAppointments: string;
  ppViewAllAppointments: string;
  ppLatestPrescription: string;
  ppPrimaryDiagnosis: string;
  ppNoPrescriptionsAvailable: string;
  ppViewPrescription: string;
  ppDoctorConsulted: string;
  ppConsultationsLabel: string;
  ppLastVisitLabel: string;
  ppConsultationsEmrTitle: string;
  ppMedicalHistoryTimeline: string;
  ppRecordedDrugAllergies: string;

  // Patient History View
  phBadge: string;
  phTitle: string;
  phSubtitle: string;
  phSearchPlaceholder: string;
  phDoctorLabel: string;
  phChiefComplaintLabel: string;
  phMedicationsPrescribedLabel: string;
  phFollowUpDateLabel: string;
  phNotRequired: string;

  // Patient Prescriptions View
  prBadge: string;
  prTitle: string;
  prSubtitle: string;
  prSearchPlaceholder: string;
  prPrescribedMedicines: string;
  prPdfShort: string;

  // Patient Appointments View
  paBadge: string;
  paTitle: string;
  paSubtitle: string;
  paBookNew: string;
  paHospital: string;
  paModalTitle: string;
  paBookedSuccess: string;
  paSelectDoctor: string;
  paAppointmentDate: string;
  paTimeSlot: string;
  paConfirmBooking: string;

  // Patient Notifications View
  pnBadge: string;
  pnTitle: string;
  pnSubtitle: string;
  pnMarkAllRead: string;
  pnNoNotifications: string;

  // Patient Profile View
  pfUpdatedSuccess: string;
  pfContactSection: string;
  pfEmergencyContact: string;
  pfResidentialAddress: string;
  pfSaveChanges: string;
  pfClinicalSection: string;
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    brandName: "Clinora AI",
    appDescription: "Multilingual Medical Assistant",
    doctors: "Doctors",
    hospitals: "Hospitals",
    patients: "Patients",
    dashboard: "Dashboard",
    emrRecords: "EMR Records",
    patientManagement: "Patient Management",
    logout: "Logout",
    signIn: "Sign In",
    signup: "Sign Up",
    orDivider: "OR",
    close: "Close",

    save: "Overview",
    cancel: "Cancel",
    backToDashboard: "Back to Dashboard",
    newConsultation: "New Consultation",
    loading: "Loading...",
    errors: "Errors",
    notifications: "Notifications",
    refresh: "Refresh",

    clinicalPlatform: "Clinical Platform",
    landingHeadline: "Clinora AI",
    landingSubtitle: "Multilingual Medical Assistant",
    landingDescription: "Premium digital solutions for healthcare professionals. Streamlining patient records, clinical workflows, and multilingual consultation documentation.",
    landingFooter: "© 2026 Clinora AI. Dedicated Hospital Medical Systems. All Rights Reserved.",

    loginPortalHeader: "Hospital Portal Access",
    authorizedPersonnelOnly: "Authorized Personnel Only",
    patientPortalRegistrationHeader: "Patient Portal Registration",
    patientPortalRegistrationSubtitle: "Access your digital prescriptions and doctor consultation notes after your visit.",
    newPatientSignUpTab: "New Patient Sign Up",
    loginAsLabel: "Login As",
    roleDoctor: "Doctor",
    rolePatient: "Patient",
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "Enter authorized name",
    emailLabel: "Email Address",
    emailPlaceholder: "doctor@clinora.ai",
    patientIdentifierLabel: "Patient ID / Email / Phone",
    patientIdentifierPlaceholder: "e.g. PID-2026-001 or harini@clinora.ai",
    passwordLabel: "Security Password",
    passwordPlaceholder: "••••••",
    invalidCredentials: "Invalid Email or Password",
    accessSystemButton: "Access System",
    newPatientPrompt: "New patient? Click here to register your portal account",
    returnToHomepage: "Return to Homepage",
    regPatientIdLabel: "Patient ID / Medical Record No. (Optional)",
    regPatientIdHint: "Find this ID on your prescription receipt or doctor consultation notes.",
    regPatientFullNameLabel: "Patient Full Name",
    regPhoneLabel: "Phone Number",
    regCreatePasswordLabel: "Create Password",
    regConfirmPasswordLabel: "Confirm Password",
    regActivatingAccount: "Activating Account...",
    regCreateActivateButton: "Create & Activate Patient Account",
    regExistingAccountPrompt: "Already have a patient account? Sign In here",
    regErrFullName: "Please enter a valid full name (at least 2 characters).",
    regErrEmail: "Please enter a valid email address.",
    regErrPhone: "Please enter a valid phone number (at least 7 digits).",
    regErrPasswordLength: "Password must be at least 6 characters long.",
    regErrPasswordMismatch: "Passwords do not match.",
    regSuccessRedirect: "Account created and linked successfully! Redirecting to your patient portal...",
    regNotifTitle: "Patient Portal Account Activated",
    regNotifMessage: (name: string, patientId: string) =>
      `Welcome ${name}! Your account has been linked to your clinical file (${patientId}). You can now view your digital prescriptions and consultation notes.`,

    helloDoctor: "Hello Dr. Harini",
    welcomeDoctorText: "Welcome to Clinora AI. What would you like to do today?",
    hospitalSystemConnected: "Hospital System Connected",
    secureSessionActive: "Secure Session Active",
    newConsultationDesc: "Start a new patient consultation and capture diagnosis automatically.",
    emrRecordsDesc: "View and manage historical patient medical records and reports.",

    consultationSessionHeader: "New Patient Consultation Session",
    consultationSessionSubtitle: "Input clinical details to generate patient diagnostic reports and multilingual translations.",
    minimizeSession: "Minimize Session",
    recordConversationHeader: "Record the Conversation",
    activePatientAutoSave: "Active Patient (Auto-Save)",
    noRegisteredPatientsOption: "No registered patients - Register first",
    microphoneAriaStop: "Stop Voice Recording",
    microphoneAriaStopConnecting: "Cancel Connection Attempt",
    microphoneAriaStart: "Start Voice Recording",
    processingFinalTranscript: "Processing final transcript...",
    processingFinalTranscriptWait: "Please wait while final transcript is processed...",
    recordingCompleted: "Recording Completed",
    recordingTimeLabel: "Recording Time: ",
    stateLiveCapturing: "🔴 Gemini Live Capturing...",
    stateStopping: "🛑 Stopping...",
    stateConnecting: "⏳ Connecting to Gemini Live...",
    stateContinuousSpeech: "Continuous Speech Capturing",
    tipLiveListening: "Speak clearly in English. Click the red button to finish capturing and auto-translate.",
    tipStopping: "Completing session audio capture and auto-translating notes...",
    tipConnecting: "Initializing secure microphone and real-time audio pipeline...",
    tipInitial: "Click the button above to speak clinical notes in English directly.",
    liveApiEngine: "Live API Engine",
    typePrescriptionLabel: "Type your Prescription",
    typePrescriptionPlaceholder: "Type prescription notes, diagnosis, medication list, dosages, or follow-up schedules manually here...",
    targetLanguageLabel: "Translation Language",
    languageHindi: "Hindi (हिन्दी)",
    languageTamil: "Tamil (தமிழ்)",
    translateToHindiButton: "Translate to Hindi",
    translateToTamilButton: "Translate to Tamil",
    translatingStatus: "Translating...",
    hindiTranslationLabel: "Hindi Translation",
    tamilTranslationLabel: "Tamil Translation",
    hindiTranslationPlaceholder: "Hindi translation will appear here...",
    tamilTranslationPlaceholder: "Tamil translation will appear here...",
    enterTextToTranslateError: "Please enter some English text to translate.",
    submittingNote: "Note: Click below to generate an official AI-assisted digital prescription.",
    submitRecordButton: "Create Prescription",
    generatingPrescription: "Generating Prescription...",
    digitalPrescriptionReady: "Digital Prescription Ready",
    digitalPrescriptionReadyDesc: (patientName: string) =>
      `Prescription generated for ${patientName}. Click to review, download or save.`,
    viewPrescriptionPopup: "View Prescription Popup",
    digitalClinicalPrescriptionTitle: "Digital Clinical Prescription",
    prescriptionModalFooterHint: "Use the toolbar above to download, print, or store directly in EMR DB.",
    closePopup: "Close Popup",
    errEnterNotesFirst: "Please enter or record consultation notes first.",
    errRegisterPatientFirst: "Please register a new patient first in the Patient Management section.",
    savingTranscriptDb: "Saving raw transcript to database...",
    savedTranscriptDbSuccess: (patientId: string) => `✅ Transcript saved to database for patient: ${patientId}!`,
    savedTranscriptDbError: (errMsg: string) => `❌ Database error: ${errMsg || 'Connection failed'}.`,

    deptSummaryHeader: "Authorized Department Summary (Internal Medicine)",
    todaysVisitsLabel: "Today's Visits",
    todaysVisitsValue: "12 Patients",
    consultationsFiledLabel: "Consultations Filed",
    consultationsFiledValue: "8 Completed",
    avgSessionTimeLabel: "Average Session Time",
    avgSessionTimeValue: "8.5 Minutes",
    pendingLabApprovalsLabel: "Pending Lab Approvals",
    pendingLabApprovalsValue: "3 Orders",

    emrTitleText: "Electronic Medical Records",
    emrSubtitleText: "Explore complete records of patient diagnoses, medication protocols, and follow-up clinical indicators.",
    searchPlaceholder: "Search by Patient Name, ID, or Diagnosis...",
    showingRecordsText: (count: number, total: number) => `Showing ${count} of ${total} electronic medical records`,
    showingDbRecordsText: (count: number, total: number) => `Showing ${count} of ${total} database records`,
    noMedicalRecordsFound: "No medical records found",
    noMedicalRecordsSearchTip: "Try searching for a different patient name or ID.",
    emrEmptyTitle: "No Medical Records in Database",
    emrEmptyDesc: "The database is currently empty. Start a consultation, record dialogue with the patient, and stop recording. The EMR pipeline will trigger, structure it, and save a dynamic row instantly!",
    emrClinicalComplaintSection: "Clinical Complaint & Symptoms",
    emrChiefComplaintLabel: "Chief Complaint",
    emrIdentifiedSymptomsLabel: "Identified Symptoms",
    emrTreatmentPlanSection: "Structured Treatment Plan",
    emrPrescribedRxLabel: "Prescribed Rx",
    emrDosageInstructionsLabel: "Dosage instructions",
    emrDoctorsAdviceLabel: "Doctor's Advice & Remarks",
    emrRelationalTranscriptSection: "Relational Audio Transcript Reference",
    emrLinkedDialogueLabel: "Linked Dialogue Speech-to-Text Input",
    emrNoRawTranscript: "No raw speech transcript referenced.",
    emrRelationalBadge: "Relational (Zero duplication)",

    colSNo: "ID",
    colPatientId: "Patient ID",
    colPatientName: "Patient Name",
    colAge: "Age",
    colGender: "Gender",
    genderMale: "Male",
    genderFemale: "Female",
    genderOther: "Other",
    colVisitDate: "Visit Date",
    colDiagnosis: "Diagnosis",
    colPrescription: "Prescription",
    colFollowUpDate: "Follow-up Date",

    auditLogsTitle: "Live Database Audit Log (Consultation Transcripts)",
    auditLogsSubtitle: "Raw clinical speech transcripts written directly to the database - Final Source of Truth",
    auditSecureVerified: "SECURE & VERIFIED",
    auditLoading: "Querying consultation records...",
    auditRetry: "Retry Database Query",
    auditEmptyTitle: "No saved transcripts found in the database yet.",
    auditEmptyDesc: "Start a new consultation, speak into the microphone, and stop recording. The raw text will instantly persist and appear here.",
    auditPatientLabel: "Patient",
    auditIdenticalSpeech: "100% Identical Raw Speech",
    auditRawInputHeader: "Final Generated Speech-to-Text Input",

    pmTitle: "Reception Desk & Patient Management",
    pmSubtitle: "Register new patients, search through clinic registry, and initiate medical consultations",
    pmCloseForm: "Close Form",
    pmRegisterNewPatient: "Register New Patient",
    pmBackToDirectory: "Back to Patient Directory",
    pmRegisteredDate: "Registered:",
    pmStartConsultation: "Start Consultation",
    pmBioMetrics: "Patient Bio & Metrics",
    pmHeightCm: "Height (cm)",
    pmWeightKg: "Weight (kg)",
    pmPhoneNumber: "Phone Number",
    pmAddress: "Address",
    pmBloodGroup: "Blood Group",
    pmKnownAllergies: "Known Allergies",
    pmNoKnownAllergies: "No known allergies",
    pmConsultationHistory: "Consultation History",
    pmNoConsultations: "No consultations available.",
    pmPrescriptionHistory: "Prescription History",
    pmNoPrescriptions: "No prescriptions available.",
    pmNewPatientFormTitle: "New Patient Registration",
    pmNewPatientFormSubtitle: "Please enter patient demographics and clinical baseline metrics below.",
    pmCorrectErrors: "Please correct the following errors:",
    pmFirstNameReq: "First Name *",
    pmLastNameReq: "Last Name *",
    pmAgeReq: "Age *",
    pmGenderReq: "Gender *",
    pmPhoneReq: "Phone Number *",
    pmPersonalAddress: "Personal Address",
    pmAllergiesClinicalFlags: "Known Allergies & Clinical Flags",
    pmRegisterPatientBtn: "Register Patient",
    pmSearchPlaceholder: "Search by ID, name, phone, or email...",
    pmSortBy: "Sort By:",
    pmSortNewest: "Newest",
    pmSortOldest: "Oldest",
    pmLoadingRegistry: "Loading registry files...",
    pmNoMatchingPatients: "No patients match your search criteria.",
    pmNoMatchingPatientsTip: "Try adjusting your search keywords or register a new patient.",
    pmCreatedDate: "Created Date",
    pmSendEmailTitle: "Send Email",
    pmErrFirstNameReq: "First name is required.",
    pmErrFirstNameMin: "First name must be at least 2 characters.",
    pmErrFirstNameInvalid: "Please enter a valid first name (cannot be numbers only).",
    pmErrLastNameReq: "Last name is required.",
    pmErrLastNameMin: "Last name must be at least 2 characters.",
    pmErrLastNameInvalid: "Please enter a valid last name (cannot be numbers only).",
    pmErrAgeInvalid: "Please enter a realistic age (between 1 and 120 years).",
    pmErrHeightInvalid: "Please enter a realistic height (between 30 cm and 250 cm).",
    pmErrWeightInvalid: "Please enter a realistic weight (between 2 kg and 350 kg).",
    pmErrPhoneReq: "Phone number is required.",
    pmErrPhoneMin: "Please enter a valid phone number (at least 7 digits).",
    pmErrEmailInvalid: "Please enter a valid email address.",
    pmRegisterSuccess: (patientId: string) => `✅ Patient registered successfully! ID: ${patientId}`,

    rxDocumentReady: "Clinical EMR Document Ready",
    rxCopied: "Copied!",
    rxCopyEmrText: "Copy EMR Text",
    rxSavedToEmrDb: "Saved to EMR DB",
    rxSaveToEmrDb: "Save to EMR DB",
    rxGeneratingPdf: "Generating PDF...",
    rxDownloadPdf: "Download PDF",
    rxPdfDownloaded: "PDF Downloaded!",
    rxPreviewPrint: "Preview / Print",
    rxModalTitle: "Digital EMR Prescription",
    rxAccreditedFooter: "Clinora AI Hospital Accredited EMR Record",

    ppDashboard: "Patient Dashboard",
    ppMedicalHistory: "Medical History",
    ppPatientHistory: "Patient History",
    ppPrescriptions: "Prescriptions",
    ppAppointments: "Appointments",
    ppProfile: "Profile",
    ppPortalBadge: "Patient Portal",
    ppWelcome: (firstName: string) => `Welcome, ${firstName}`,
    ppWelcomeSubtitle: "Access your upcoming clinical appointments, digital prescriptions, and medical records in real-time.",
    ppAccountActive: "EHR Patient Account Active",
    ppBloodAgeSummary: (bloodGroup: string, age: string) => `Blood Group: ${bloodGroup} | Age: ${age}`,
    ppUpcomingAppointment: "Upcoming Appointment",
    ppNone: "None",
    ppDoctorName: "Doctor Name",
    ppDepartment: "Department",
    ppStatus: "Status",
    ppNoUpcomingAppointments: "No Upcoming Appointments.",
    ppViewAllAppointments: "View All Appointments",
    ppLatestPrescription: "Latest Prescription",
    ppPrimaryDiagnosis: "Primary Diagnosis",
    ppNoPrescriptionsAvailable: "No prescriptions available.",
    ppViewPrescription: "View Prescription",
    ppDoctorConsulted: "Doctor Consulted",
    ppConsultationsLabel: "Consultations",
    ppLastVisitLabel: "Last Visit:",
    ppConsultationsEmrTitle: "Consultations & EMR Records",
    ppMedicalHistoryTimeline: "Medical History Timeline",
    ppRecordedDrugAllergies: "Recorded Drug Allergies",

    phBadge: "Patient Clinical History",
    phTitle: "Medical Consultation History",
    phSubtitle: "Complete archive of all physician consultations, clinical assessments, and generated EMR prescriptions.",
    phSearchPlaceholder: "Search diagnosis or doctor...",
    phDoctorLabel: "Doctor",
    phChiefComplaintLabel: "Chief Complaint",
    phMedicationsPrescribedLabel: "Medications Prescribed",
    phFollowUpDateLabel: "Follow-Up Date",
    phNotRequired: "Not Required",

    prBadge: "Digital EMR Prescriptions",
    prTitle: "Issued Medical Prescriptions",
    prSubtitle: "All official digital prescriptions generated during your doctor visits. Click to view or download high-fidelity PDF.",
    prSearchPlaceholder: "Search medicine or diagnosis...",
    prPrescribedMedicines: "Prescribed Medicines",
    prPdfShort: "PDF",

    paBadge: "Clinical Appointment Schedule",
    paTitle: "Appointments",
    paSubtitle: "Track upcoming physician appointments and schedule follow-up visits.",
    paBookNew: "Book New Appointment",
    paHospital: "Hospital",
    paModalTitle: "Book New Appointment",
    paBookedSuccess: "Appointment Booked Successfully!",
    paSelectDoctor: "Select Doctor",
    paAppointmentDate: "Appointment Date",
    paTimeSlot: "Time Slot",
    paConfirmBooking: "Confirm Booking",

    pnBadge: "Patient System Notifications",
    pnTitle: "Medical Notifications",
    pnSubtitle: "Real-time alerts regarding upcoming appointments, new digital prescriptions, follow-up dates, and uploaded lab reports.",
    pnMarkAllRead: "Mark All as Read",
    pnNoNotifications: "No notifications available.",

    pfUpdatedSuccess: "Profile updated successfully!",
    pfContactSection: "Contact & Address Information",
    pfEmergencyContact: "Emergency Contact",
    pfResidentialAddress: "Residential Address",
    pfSaveChanges: "Save Profile Changes",
    pfClinicalSection: "Clinical & Vital Parameters"
  },

  hi: {
    brandName: "क्लिनोरा एआई",
    appDescription: "बहुभाषी चिकित्सा सहायक",
    doctors: "डॉक्टर",
    hospitals: "अस्पताल",
    patients: "रोगी",
    dashboard: "डैशबोर्ड",
    emrRecords: "ईएमआर रिकॉर्ड",
    patientManagement: "रोगी प्रबंधन",
    logout: "लॉगआउट",
    signIn: "साइन इन",
    signup: "साइन अप",
    orDivider: "या",
    close: "बंद करें",

    save: "सारांश",
    cancel: "रद्द करें",
    backToDashboard: "डैशबोर्ड पर वापस जाएं",
    newConsultation: "नया परामर्श",
    loading: "लोड हो रहा है...",
    errors: "त्रुटियाँ",
    notifications: "सूचनाएँ",
    refresh: "रीफ़्रेश करें",

    clinicalPlatform: "क्लिनिकल प्लेटफ़ॉर्म",
    landingHeadline: "क्लिनोरा एआई",
    landingSubtitle: "बहुभाषी चिकित्सा सहायक",
    landingDescription: "स्वास्थ्य देखभाल पेशेवरों के लिए उन्नत डिजिटल समाधान। रोगी रिकॉर्ड, क्लिनिकल कार्यप्रवाह और बहुभाषी परामर्श दस्तावेज़ीकरण को सरल बनाना।",
    landingFooter: "© 2026 क्लिनोरा एआई। समर्पित अस्पताल चिकित्सा प्रणाली। सर्वाधिकार सुरक्षित।",

    loginPortalHeader: "अस्पताल पोर्टल लॉगिन",
    authorizedPersonnelOnly: "केवल अधिकृत कर्मियों के लिए",
    patientPortalRegistrationHeader: "रोगी पोर्टल पंजीकरण",
    patientPortalRegistrationSubtitle: "अपनी विज़िट के बाद अपने डिजिटल प्रिस्क्रिप्शन और डॉक्टर के परामर्श नोट्स देखें।",
    newPatientSignUpTab: "नया रोगी साइन अप",
    loginAsLabel: "लॉगिन भूमिका",
    roleDoctor: "डॉक्टर",
    rolePatient: "रोगी",
    fullNameLabel: "पूरा नाम",
    fullNamePlaceholder: "अधिकृत नाम दर्ज करें",
    emailLabel: "ईमेल पता",
    emailPlaceholder: "doctor@clinora.ai",
    patientIdentifierLabel: "रोगी आईडी / ईमेल / फ़ोन",
    patientIdentifierPlaceholder: "उदा. PID-2026-001 या harini@clinora.ai",
    passwordLabel: "सुरक्षा पासवर्ड",
    passwordPlaceholder: "••••••",
    invalidCredentials: "अमान्य ईमेल या पासवर्ड",
    accessSystemButton: "सिस्टम में प्रवेश करें",
    newPatientPrompt: "नए रोगी हैं? अपना पोर्टल खाता पंजीकृत करने के लिए यहाँ क्लिक करें",
    returnToHomepage: "होमपेज पर लौटें",
    regPatientIdLabel: "रोगी आईडी / मेडिकल रिकॉर्ड नंबर (वैकल्पिक)",
    regPatientIdHint: "यह आईडी आपके प्रिस्क्रिप्शन रसीद या डॉक्टर के परामर्श नोट्स पर उपलब्ध है।",
    regPatientFullNameLabel: "रोगी का पूरा नाम",
    regPhoneLabel: "फ़ोन नंबर",
    regCreatePasswordLabel: "पासवर्ड बनाएं",
    regConfirmPasswordLabel: "पासवर्ड की पुष्टि करें",
    regActivatingAccount: "खाता सक्रिय हो रहा है...",
    regCreateActivateButton: "रोगी खाता बनाएं और सक्रिय करें",
    regExistingAccountPrompt: "क्या पहले से रोगी खाता है? यहाँ साइन इन करें",
    regErrFullName: "कृपया मान्य पूरा नाम दर्ज करें (कम से कम 2 अक्षर)।",
    regErrEmail: "कृपया मान्य ईमेल पता दर्ज करें।",
    regErrPhone: "कृपया मान्य फ़ोन नंबर दर्ज करें (कम से कम 7 अंक)।",
    regErrPasswordLength: "पासवर्ड कम से कम 6 अक्षरों का होना चाहिए।",
    regErrPasswordMismatch: "पासवर्ड मेल नहीं खाते।",
    regSuccessRedirect: "खाता सफलतापूर्वक बनाया और जोड़ा गया! आपके रोगी पोर्टल पर ले जाया जा रहा है...",
    regNotifTitle: "रोगी पोर्टल खाता सक्रिय हो गया",
    regNotifMessage: (name: string, patientId: string) =>
      `स्वागत है ${name}! आपका खाता आपकी क्लिनिकल फ़ाइल (${patientId}) से जुड़ गया है। अब आप अपने डिजिटल प्रिस्क्रिप्शन और परामर्श नोट्स देख सकते हैं।`,

    helloDoctor: "नमस्ते डॉ. हारिनी",
    welcomeDoctorText: "क्लिनोरा एआई में आपका स्वागत है। आज आप क्या करना चाहेंगी?",
    hospitalSystemConnected: "अस्पताल सिस्टम जुड़ा हुआ है",
    secureSessionActive: "सुरक्षित सत्र सक्रिय",
    newConsultationDesc: "नया रोगी परामर्श शुरू करें और निदान स्वतः दर्ज करें।",
    emrRecordsDesc: "रोगियों के पिछले चिकित्सा रिकॉर्ड और रिपोर्ट देखें व प्रबंधित करें।",

    consultationSessionHeader: "नया रोगी परामर्श सत्र",
    consultationSessionSubtitle: "रोगी की निदान रिपोर्ट और बहुभाषी अनुवाद बनाने के लिए क्लिनिकल जानकारी दर्ज करें।",
    minimizeSession: "सत्र छोटा करें",
    recordConversationHeader: "वार्तालाप रिकॉर्ड करें",
    activePatientAutoSave: "सक्रिय रोगी (ऑटो-सेव)",
    noRegisteredPatientsOption: "कोई पंजीकृत रोगी नहीं - पहले पंजीकरण करें",
    microphoneAriaStop: "वॉइस रिकॉर्डिंग रोकें",
    microphoneAriaStopConnecting: "कनेक्शन प्रयास रद्द करें",
    microphoneAriaStart: "वॉइस रिकॉर्डिंग शुरू करें",
    processingFinalTranscript: "अंतिम ट्रांसक्रिप्ट संसाधित हो रहा है...",
    processingFinalTranscriptWait: "कृपया अंतिम ट्रांसक्रिप्ट और अनुवाद संसाधित होने तक प्रतीक्षा करें...",
    recordingCompleted: "रिकॉर्डिंग पूर्ण हुई",
    recordingTimeLabel: "रिकॉर्डिंग समय: ",
    stateLiveCapturing: "🔴 जेमिनी लाइव कैप्चर हो रहा है...",
    stateStopping: "🛑 रोका जा रहा है...",
    stateConnecting: "⏳ जेमिनी लाइव से जुड़ रहा है...",
    stateContinuousSpeech: "निरंतर वाणी कैप्चरिंग",
    tipLiveListening: "अंग्रेज़ी में स्पष्ट बोलें। रिकॉर्डिंग समाप्त करने और स्वतः अनुवाद के लिए लाल बटन दबाएँ।",
    tipStopping: "ऑडियो कैप्चर पूरा किया जा रहा है और नोट्स का अनुवाद हो रहा है...",
    tipConnecting: "सुरक्षित माइक्रोफ़ोन और रीयल-टाइम ऑडियो पाइपलाइन शुरू हो रही है...",
    tipInitial: "सीधे अंग्रेज़ी में क्लिनिकल नोट्स बोलने के लिए ऊपर दिए बटन पर क्लिक करें।",
    liveApiEngine: "लाइव एपीआई इंजन",
    typePrescriptionLabel: "अपना प्रिस्क्रिप्शन लिखें",
    typePrescriptionPlaceholder: "परामर्श नोट्स, निदान, दवाओं की सूची, खुराक या फ़ॉलो-अप शेड्यूल यहाँ मैन्युअल रूप से लिखें...",
    targetLanguageLabel: "अनुवाद भाषा",
    languageHindi: "हिन्दी (Hindi)",
    languageTamil: "तमिल (தமிழ்)",
    translateToHindiButton: "हिन्दी में अनुवाद करें",
    translateToTamilButton: "तमिल में अनुवाद करें",
    translatingStatus: "अनुवाद हो रहा है...",
    hindiTranslationLabel: "हिन्दी अनुवाद",
    tamilTranslationLabel: "तमिल अनुवाद",
    hindiTranslationPlaceholder: "हिन्दी अनुवाद यहाँ दिखाई देगा...",
    tamilTranslationPlaceholder: "तमिल अनुवाद यहाँ दिखाई देगा...",
    enterTextToTranslateError: "कृपया अनुवाद करने के लिए कुछ अंग्रेज़ी पाठ दर्ज करें।",
    submittingNote: "नोट: आधिकारिक एआई-सहायता प्राप्त डिजिटल प्रिस्क्रिप्शन बनाने के लिए नीचे क्लिक करें।",
    submitRecordButton: "प्रिस्क्रिप्शन बनाएं",
    generatingPrescription: "प्रिस्क्रिप्शन बन रहा है...",
    digitalPrescriptionReady: "डिजिटल प्रिस्क्रिप्शन तैयार है",
    digitalPrescriptionReadyDesc: (patientName: string) =>
      `${patientName} के लिए प्रिस्क्रिप्शन तैयार हो गया है। समीक्षा, डाउनलोड या सहेजने के लिए क्लिक करें।`,
    viewPrescriptionPopup: "प्रिस्क्रिप्शन पॉपअप देखें",
    digitalClinicalPrescriptionTitle: "डिजिटल क्लिनिकल प्रिस्क्रिप्शन",
    prescriptionModalFooterHint: "प्रिस्क्रिप्शन डाउनलोड, प्रिंट या ईएमआर डेटाबेस में सहेजने के लिए ऊपर दिए टूलबार का उपयोग करें।",
    closePopup: "पॉपअप बंद करें",
    errEnterNotesFirst: "कृपया पहले परामर्श नोट्स लिखें या रिकॉर्ड करें।",
    errRegisterPatientFirst: "कृपया पहले रोगी प्रबंधन अनुभाग में एक नया रोगी पंजीकृत करें।",
    savingTranscriptDb: "कच्चा ट्रांसक्रिप्ट डेटाबेस में सहेजा जा रहा है...",
    savedTranscriptDbSuccess: (patientId: string) => `✅ रोगी ${patientId} के लिए ट्रांसक्रिप्ट डेटाबेस में सफलतापूर्वक सहेजा गया!`,
    savedTranscriptDbError: (errMsg: string) => `❌ डेटाबेस त्रुटि: ${errMsg || 'कनेक्शन विफल'}।`,

    deptSummaryHeader: "अधिकृत विभाग सारांश (आंतरिक चिकित्सा)",
    todaysVisitsLabel: "आज की विज़िट",
    todaysVisitsValue: "12 रोगी",
    consultationsFiledLabel: "दर्ज परामर्श",
    consultationsFiledValue: "8 पूर्ण",
    avgSessionTimeLabel: "औसत सत्र समय",
    avgSessionTimeValue: "8.5 मिनट",
    pendingLabApprovalsLabel: "लंबित लैब अनुमोदन",
    pendingLabApprovalsValue: "3 आदेश",

    emrTitleText: "इलेक्ट्रॉनिक मेडिकल रिकॉर्ड्स (EMR)",
    emrSubtitleText: "रोगी निदान, दवा प्रोटोकॉल और फ़ॉलो-अप क्लिनिकल संकेतकों के संपूर्ण रिकॉर्ड देखें।",
    searchPlaceholder: "रोगी के नाम, आईडी या निदान से खोजें...",
    showingRecordsText: (count: number, total: number) => `${total} में से ${count} इलेक्ट्रॉनिक मेडिकल रिकॉर्ड दिखाए जा रहे हैं`,
    showingDbRecordsText: (count: number, total: number) => `${total} में से ${count} डेटाबेस रिकॉर्ड दिखाए जा रहे हैं`,
    noMedicalRecordsFound: "कोई चिकित्सा रिकॉर्ड नहीं मिला",
    noMedicalRecordsSearchTip: "किसी अन्य रोगी के नाम या आईडी से खोजने का प्रयास करें।",
    emrEmptyTitle: "डेटाबेस में कोई मेडिकल रिकॉर्ड नहीं है",
    emrEmptyDesc: "डेटाबेस वर्तमान में खाली है। एक नया परामर्श शुरू करें, रोगी के साथ बातचीत रिकॉर्ड करें और रिकॉर्डिंग रोकें। ईएमआर पाइपलाइन स्वतः रिकॉर्ड सहेज देगी।",
    emrClinicalComplaintSection: "क्लिनिकल शिकायत एवं लक्षण",
    emrChiefComplaintLabel: "मुख्य शिकायत",
    emrIdentifiedSymptomsLabel: "पहचाने गए लक्षण",
    emrTreatmentPlanSection: "संरचित उपचार योजना",
    emrPrescribedRxLabel: "निर्धारित दवाएँ (Rx)",
    emrDosageInstructionsLabel: "खुराक के निर्देश",
    emrDoctorsAdviceLabel: "डॉक्टर की सलाह और टिप्पणियाँ",
    emrRelationalTranscriptSection: "रिलेशनल ऑडियो ट्रांसक्रिप्ट संदर्भ",
    emrLinkedDialogueLabel: "लिंक किया गया स्पीच-टू-टेक्स्ट संवाद",
    emrNoRawTranscript: "कोई मूल वॉइस ट्रांसक्रिप्ट उपलब्ध नहीं है।",
    emrRelationalBadge: "रिलेशनल (शून्य दोहराव)",

    colSNo: "क्र.",
    colPatientId: "रोगी आईडी",
    colPatientName: "रोगी का नाम",
    colAge: "आयु",
    colGender: "लिंग",
    genderMale: "पुरुष",
    genderFemale: "महिला",
    genderOther: "अन्य",
    colVisitDate: "विज़िट तिथि",
    colDiagnosis: "निदान",
    colPrescription: "प्रिस्क्रिप्शन",
    colFollowUpDate: "फ़ॉलो-अप तिथि",

    auditLogsTitle: "लाइव डेटाबेस ऑडिट लॉग (परामर्श ट्रांसक्रिप्ट)",
    auditLogsSubtitle: "सीधे डेटाबेस में सहेजे गए मूल क्लिनिकल वॉइस ट्रांसक्रिप्ट - अंतिम सत्य स्रोत (MySQL)",
    auditSecureVerified: "सुरक्षित एवं सत्यापित",
    auditLoading: "परामर्श रिकॉर्ड लोड हो रहे हैं...",
    auditRetry: "पुनः प्रयास करें",
    auditEmptyTitle: "डेटाबेस में अभी तक कोई सहेजा गया ट्रांसक्रिप्ट नहीं है।",
    auditEmptyDesc: "नया परामर्श शुरू करें, माइक्रोफ़ोन में बोलें और रिकॉर्डिंग रोकें। मूल पाठ तुरंत यहाँ दिखाई देगा।",
    auditPatientLabel: "रोगी",
    auditIdenticalSpeech: "100% सटीक मूल वाणी",
    auditRawInputHeader: "अंतिम जनित स्पीच-टू-टेक्स्ट इनपुट",

    pmTitle: "रिसेप्शन डेस्क और रोगी प्रबंधन",
    pmSubtitle: "नए रोगियों का पंजीकरण करें, क्लिनिक रजिस्ट्री में खोजें और चिकित्सा परामर्श शुरू करें",
    pmCloseForm: "फ़ॉर्म बंद करें",
    pmRegisterNewPatient: "नया रोगी पंजीकृत करें",
    pmBackToDirectory: "रोगी निर्देशिका पर लौटें",
    pmRegisteredDate: "पंजीकृत:",
    pmStartConsultation: "परामर्श शुरू करें",
    pmBioMetrics: "रोगी विवरण और माप",
    pmHeightCm: "ऊँचाई (सेमी)",
    pmWeightKg: "वज़न (किग्रा)",
    pmPhoneNumber: "फ़ोन नंबर",
    pmAddress: "पता",
    pmBloodGroup: "रक्त समूह",
    pmKnownAllergies: "ज्ञात एलर्जी",
    pmNoKnownAllergies: "कोई ज्ञात एलर्जी नहीं",
    pmConsultationHistory: "परामर्श इतिहास",
    pmNoConsultations: "कोई परामर्श उपलब्ध नहीं है।",
    pmPrescriptionHistory: "प्रिस्क्रिप्शन इतिहास",
    pmNoPrescriptions: "कोई प्रिस्क्रिप्शन उपलब्ध नहीं है।",
    pmNewPatientFormTitle: "नया रोगी पंजीकरण फ़ॉर्म",
    pmNewPatientFormSubtitle: "कृपया नीचे रोगी का व्यक्तिगत विवरण और क्लिनिकल माप दर्ज करें।",
    pmCorrectErrors: "कृपया निम्नलिखित त्रुटियों को सुधारें:",
    pmFirstNameReq: "पहला नाम *",
    pmLastNameReq: "अंतिम नाम *",
    pmAgeReq: "आयु *",
    pmGenderReq: "लिंग *",
    pmPhoneReq: "फ़ोन नंबर *",
    pmPersonalAddress: "व्यक्तिगत पता",
    pmAllergiesClinicalFlags: "ज्ञात एलर्जी और क्लिनिकल संकेत",
    pmRegisterPatientBtn: "रोगी पंजीकृत करें",
    pmSearchPlaceholder: "आईडी, नाम, फ़ोन या ईमेल से खोजें...",
    pmSortBy: "क्रमबद्ध करें:",
    pmSortNewest: "नवीनतम",
    pmSortOldest: "सबसे पुराना",
    pmLoadingRegistry: "रोगी रिकॉर्ड लोड हो रहे हैं...",
    pmNoMatchingPatients: "आपकी खोज से मेल खाने वाला कोई रोगी नहीं मिला।",
    pmNoMatchingPatientsTip: "कृपया खोज शब्द बदलें या नया रोगी पंजीकृत करें।",
    pmCreatedDate: "पंजीकरण तिथि",
    pmSendEmailTitle: "ईमेल भेजें",
    pmErrFirstNameReq: "पहला नाम आवश्यक है।",
    pmErrFirstNameMin: "पहला नाम कम से कम 2 अक्षरों का होना चाहिए।",
    pmErrFirstNameInvalid: "कृपया मान्य पहला नाम दर्ज करें (केवल अंक नहीं)।",
    pmErrLastNameReq: "अंतिम नाम आवश्यक है।",
    pmErrLastNameMin: "अंतिम नाम कम से कम 2 अक्षरों का होना चाहिए।",
    pmErrLastNameInvalid: "कृपया मान्य अंतिम नाम दर्ज करें (केवल अंक नहीं)।",
    pmErrAgeInvalid: "कृपया वास्तविक आयु दर्ज करें (1 से 120 वर्ष के बीच)।",
    pmErrHeightInvalid: "कृपया वास्तविक ऊँचाई दर्ज करें (30 सेमी से 250 सेमी के बीच)।",
    pmErrWeightInvalid: "कृपया वास्तविक वज़न दर्ज करें (2 किग्रा से 350 किग्रा के बीच)।",
    pmErrPhoneReq: "फ़ोन नंबर आवश्यक है।",
    pmErrPhoneMin: "कृपया मान्य फ़ोन नंबर दर्ज करें (कम से कम 7 अंक)।",
    pmErrEmailInvalid: "कृपया मान्य ईमेल पता दर्ज करें।",
    pmRegisterSuccess: (patientId: string) => `✅ रोगी सफलतापूर्वक पंजीकृत हो गया! आईडी: ${patientId}`,

    rxDocumentReady: "क्लिनिकल ईएमआर दस्तावेज़ तैयार है",
    rxCopied: "कॉपी किया गया!",
    rxCopyEmrText: "ईएमआर टेक्स्ट कॉपी करें",
    rxSavedToEmrDb: "ईएमआर डीबी में सहेजा गया",
    rxSaveToEmrDb: "ईएमआर डीबी में सहेजें",
    rxGeneratingPdf: "पीडीएफ बन रहा है...",
    rxDownloadPdf: "पीडीएफ डाउनलोड करें",
    rxPdfDownloaded: "पीडीएफ डाउनलोड हो गया!",
    rxPreviewPrint: "पूर्वावलोकन / प्रिंट",
    rxModalTitle: "डिजिटल ईएमआर प्रिस्क्रिप्शन",
    rxAccreditedFooter: "क्लिनोरा एआई अस्पताल मान्यता प्राप्त ईएमआर रिकॉर्ड",

    ppDashboard: "रोगी डैशबोर्ड",
    ppMedicalHistory: "चिकित्सा इतिहास",
    ppPatientHistory: "रोगी इतिहास",
    ppPrescriptions: "प्रिस्क्रिप्शन",
    ppAppointments: "अपॉइंटमेंट",
    ppProfile: "प्रोफ़ाइल",
    ppPortalBadge: "रोगी पोर्टल",
    ppWelcome: (firstName: string) => `स्वागत है, ${firstName}`,
    ppWelcomeSubtitle: "अपने आगामी क्लिनिकल अपॉइंटमेंट, डिजिटल प्रिस्क्रिप्शन और मेडिकल रिकॉर्ड रीयल-टाइम में देखें।",
    ppAccountActive: "ईएचआर रोगी खाता सक्रिय",
    ppBloodAgeSummary: (bloodGroup: string, age: string) => `रक्त समूह: ${bloodGroup} | आयु: ${age}`,
    ppUpcomingAppointment: "आगामी अपॉइंटमेंट",
    ppNone: "कोई नहीं",
    ppDoctorName: "डॉक्टर का नाम",
    ppDepartment: "विभाग",
    ppStatus: "स्थिति",
    ppNoUpcomingAppointments: "कोई आगामी अपॉइंटमेंट नहीं।",
    ppViewAllAppointments: "सभी अपॉइंटमेंट देखें",
    ppLatestPrescription: "नवीनतम प्रिस्क्रिप्शन",
    ppPrimaryDiagnosis: "प्राथमिक निदान",
    ppNoPrescriptionsAvailable: "कोई प्रिस्क्रिप्शन उपलब्ध नहीं है।",
    ppViewPrescription: "प्रिस्क्रिप्शन देखें",
    ppDoctorConsulted: "परामर्श डॉक्टर",
    ppConsultationsLabel: "परामर्श",
    ppLastVisitLabel: "अंतिम विज़िट:",
    ppConsultationsEmrTitle: "परामर्श एवं ईएमआर रिकॉर्ड",
    ppMedicalHistoryTimeline: "चिकित्सा इतिहास समयरेखा",
    ppRecordedDrugAllergies: "दर्ज दवा एलर्जी",

    phBadge: "रोगी क्लिनिकल इतिहास",
    phTitle: "चिकित्सा परामर्श इतिहास",
    phSubtitle: "सभी चिकित्सक परामर्शों, क्लिनिकल मूल्यांकनों और जनित ईएमआर प्रिस्क्रिप्शन का संपूर्ण संग्रह।",
    phSearchPlaceholder: "निदान या डॉक्टर से खोजें...",
    phDoctorLabel: "डॉक्टर",
    phChiefComplaintLabel: "मुख्य शिकायत",
    phMedicationsPrescribedLabel: "निर्धारित दवाएँ",
    phFollowUpDateLabel: "फ़ॉलो-अप तिथि",
    phNotRequired: "आवश्यक नहीं",

    prBadge: "डिजिटल ईएमआर प्रिस्क्रिप्शन",
    prTitle: "जारी चिकित्सा प्रिस्क्रिप्शन",
    prSubtitle: "आपकी डॉक्टर विज़िट के दौरान जारी किए गए सभी आधिकारिक डिजिटल प्रिस्क्रिप्शन। देखने या पीडीएफ डाउनलोड करने के लिए क्लिक करें।",
    prSearchPlaceholder: "दवा या निदान से खोजें...",
    prPrescribedMedicines: "निर्धारित दवाएँ",
    prPdfShort: "पीडीएफ",

    paBadge: "क्लिनिकल अपॉइंटमेंट अनुसूची",
    paTitle: "अपॉइंटमेंट",
    paSubtitle: "आगामी डॉक्टर अपॉइंटमेंट ट्रैक करें और नई फ़ॉलो-अप विज़िट बुक करें।",
    paBookNew: "नया अपॉइंटमेंट बुक करें",
    paHospital: "अस्पताल",
    paModalTitle: "नया अपॉइंटमेंट बुक करें",
    paBookedSuccess: "अपॉइंटमेंट सफलतापूर्वक बुक हो गया!",
    paSelectDoctor: "डॉक्टर चुनें",
    paAppointmentDate: "अपॉइंटमेंट तिथि",
    paTimeSlot: "समय स्लॉट",
    paConfirmBooking: "बुकिंग की पुष्टि करें",

    pnBadge: "रोगी सिस्टम सूचनाएँ",
    pnTitle: "चिकित्सा सूचनाएँ",
    pnSubtitle: "आगामी अपॉइंटमेंट, नए डिजिटल प्रिस्क्रिप्शन, फ़ॉलो-अप तिथियों और लैब रिपोर्ट के बारे में रीयल-टाइम अलर्ट।",
    pnMarkAllRead: "सभी को पढ़ा हुआ चिह्नित करें",
    pnNoNotifications: "कोई सूचना उपलब्ध नहीं है।",

    pfUpdatedSuccess: "प्रोफ़ाइल सफलतापूर्वक अपडेट की गई!",
    pfContactSection: "संपर्क और पता जानकारी",
    pfEmergencyContact: "आपातकालीन संपर्क",
    pfResidentialAddress: "आवासीय पता",
    pfSaveChanges: "प्रोफ़ाइल परिवर्तन सहेजें",
    pfClinicalSection: "क्लिनिकल और महत्वपूर्ण मानदंड"
  },

  ta: {
    brandName: "க்ளினோரா ஏஐ",
    appDescription: "பன்மொழி மருத்துவ உதவியாளர்",
    doctors: "மருத்துவர்கள்",
    hospitals: "மருத்துவமனைகள்",
    patients: "நோயாளிகள்",
    dashboard: "கட்டுப்பாட்டு பலகை",
    emrRecords: "மருத்துவ பதிவுகள் (EMR)",
    patientManagement: "நோயாளி மேலாண்மை",
    logout: "வெளியேறு",
    signIn: "உள்நுழைக",
    signup: "பதிவு செய்க",
    orDivider: "அல்லது",
    close: "மூடு",

    save: "சுருக்கம்",
    cancel: "ரத்து செய்",
    backToDashboard: "கட்டுப்பாட்டு பலகைக்குத் திரும்பு",
    newConsultation: "புதிய ஆலோசனை",
    loading: "ஏற்றப்படுகிறது...",
    errors: "பிழைகள்",
    notifications: "அறிவிப்புகள்",
    refresh: "புதுப்பி",

    clinicalPlatform: "மருத்துவ தளம்",
    landingHeadline: "க்ளினோரா ஏஐ",
    landingSubtitle: "பன்மொழி மருத்துவ உதவியாளர்",
    landingDescription: "மருத்துவ நிபுணர்களுக்கான மேம்பட்ட டிஜிட்டல் தீர்வுகள். நோயாளி பதிவுகள், மருத்துவ செயல்முறைகள் மற்றும் பன்மொழி ஆலோசனை ஆவணங்களை எளிதாக்குகிறது.",
    landingFooter: "© 2026 க்ளினோரா ஏஐ. பிரத்யேக மருத்துவமனை அமைப்புகள். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.",

    loginPortalHeader: "மருத்துவமனை போர்டல் அணுகல்",
    authorizedPersonnelOnly: "அங்கீகரிக்கப்பட்ட பணியாளர்களுக்கு மட்டும்",
    patientPortalRegistrationHeader: "நோயாளி போர்டல் பதிவு",
    patientPortalRegistrationSubtitle: "உங்கள் சந்திப்பிற்குப் பிறகு டிஜிட்டல் மருந்துச் சீட்டுகள் மற்றும் மருத்துவர் ஆலோசனை குறிப்புகளைப் பெறுங்கள்.",
    newPatientSignUpTab: "புதிய நோயாளி பதிவு",
    loginAsLabel: "உள்நுழைவு வகை",
    roleDoctor: "மருத்துவர்",
    rolePatient: "நோயாளி",
    fullNameLabel: "முழுப் பெயர்",
    fullNamePlaceholder: "அங்கீகரிக்கப்பட்ட பெயரை உள்ளிடவும்",
    emailLabel: "மின்னஞ்சல் முகவரி",
    emailPlaceholder: "doctor@clinora.ai",
    patientIdentifierLabel: "நோயாளி எண் / மின்னஞ்சல் / தொலைபேசி",
    patientIdentifierPlaceholder: "எ.கா. PID-2026-001 அல்லது harini@clinora.ai",
    passwordLabel: "பாதுகாப்பு கடவுச்சொல்",
    passwordPlaceholder: "••••••",
    invalidCredentials: "தவறான மின்னஞ்சல் அல்லது கடவுச்சொல்",
    accessSystemButton: "அமைப்பில் நுழைக",
    newPatientPrompt: "புதிய நோயாளியா? உங்கள் போர்டல் கணக்கைப் பதிவு செய்ய இங்கே கிளிக் செய்க",
    returnToHomepage: "முகப்புப் பக்கத்திற்குத் திரும்பு",
    regPatientIdLabel: "நோயாளி எண் / மருத்துவப் பதிவு எண் (விருப்பத்திற்குரியது)",
    regPatientIdHint: "இந்த எண் உங்கள் மருந்துச் சீட்டு அல்லது மருத்துவர் ஆலோசனைக் குறிப்புகளில் இருக்கும்.",
    regPatientFullNameLabel: "நோயாளியின் முழுப் பெயர்",
    regPhoneLabel: "தொலைபேசி எண்",
    regCreatePasswordLabel: "கடவுச்சொல் உருவாக்கவும்",
    regConfirmPasswordLabel: "கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    regActivatingAccount: "கணக்கு செயல்படுத்தப்படுகிறது...",
    regCreateActivateButton: "நோயாளி கணக்கை உருவாக்கி செயல்படுத்துக",
    regExistingAccountPrompt: "ஏற்கனவே நோயாளி கணக்கு உள்ளதா? இங்கே உள்நுழையவும்",
    regErrFullName: "சரியான முழுப் பெயரை உள்ளிடவும் (குறைந்தது 2 எழுத்துகள்).",
    regErrEmail: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
    regErrPhone: "சரியான தொலைபேசி எண்ணை உள்ளிடவும் (குறைந்தது 7 இலக்கங்கள்).",
    regErrPasswordLength: "கடவுச்சொல் குறைந்தது 6 எழுத்துகள் கொண்டிருக்க வேண்டும்.",
    regErrPasswordMismatch: "கடவுச்சொற்கள் பொருந்தவில்லை.",
    regSuccessRedirect: "கணக்கு வெற்றிகரமாக உருவாக்கப்பட்டு இணைக்கப்பட்டது! நோயாளி போர்டலுக்கு அழைத்துச் செல்லப்படுகிறது...",
    regNotifTitle: "நோயாளி போர்டல் கணக்கு செயல்படுத்தப்பட்டது",
    regNotifMessage: (name: string, patientId: string) =>
      `வரவேற்கிறோம் ${name}! உங்கள் கணக்கு உங்கள் மருத்துவக் கோப்புடன் (${patientId}) இணைக்கப்பட்டுள்ளது. இப்போது உங்கள் டிஜிட்டல் மருந்துச் சீட்டுகளைப் பார்க்கலாம்.`,

    helloDoctor: "வணக்கம் மருத்துவர் ஹரிணி",
    welcomeDoctorText: "க்ளினோரா ஏஐ-க்கு வரவேற்கிறோம். இன்று நீங்கள் என்ன செய்ய விரும்புகிறீர்கள்?",
    hospitalSystemConnected: "மருத்துவமனை அமைப்பு இணைக்கப்பட்டுள்ளது",
    secureSessionActive: "பாதுகாப்பான அமர்வு செயலில் உள்ளது",
    newConsultationDesc: "புதிய நோயாளி ஆலோசனையைத் தொடங்கி நோயறிதலை தானாகப் பதிவு செய்யவும்.",
    emrRecordsDesc: "நோயாளிகளின் முந்தைய மருத்துவப் பதிவுகள் மற்றும் அறிக்கைகளைப் பார்த்து நிர்வகிக்கவும்.",

    consultationSessionHeader: "புதிய நோயாளி ஆலோசனை அமர்வு",
    consultationSessionSubtitle: "நோயறிதல் அறிக்கைகள் மற்றும் பன்மொழி மொழிபெயர்ப்புகளை உருவாக்க மருத்துவ விவரங்களை உள்ளிடவும்.",
    minimizeSession: "அமர்வைச் சுருக்கு",
    recordConversationHeader: "உரையாடலைப் பதிவு செய்க",
    activePatientAutoSave: "தற்போதைய நோயாளி (தானியங்கி சேமிப்பு)",
    noRegisteredPatientsOption: "பதிவு செய்யப்பட்ட நோயாளிகள் இல்லை - முதலில் பதிவு செய்க",
    microphoneAriaStop: "குரல் பதிவை நிறுத்து",
    microphoneAriaStopConnecting: "இணைப்பு முயற்சியை ரத்து செய்",
    microphoneAriaStart: "குரல் பதிவைத் தொடங்கு",
    processingFinalTranscript: "இறுதி உரையாடல் செயலாக்கப்படுகிறது...",
    processingFinalTranscriptWait: "இறுதி உரையாடல் மற்றும் மொழிபெயர்ப்பு தயாராகும் வரை காத்திருக்கவும்...",
    recordingCompleted: "பதிவு முடிந்தது",
    recordingTimeLabel: "பதிவு நேரம்: ",
    stateLiveCapturing: "🔴 ஜெமினி நேரலை பதிவு...",
    stateStopping: "🛑 நிறுத்தப்படுகிறது...",
    stateConnecting: "⏳ ஜெமினி நேரலையுடன் இணைகிறது...",
    stateContinuousSpeech: "தொடர்ச்சியான பேச்சுப் பதிவு",
    tipLiveListening: "ஆங்கிலத்தில் தெளிவாகப் பேசுங்கள். பதிவை முடித்து தானாக மொழிபெயர்க்க சிவப்பு பொத்தானை அழுத்தவும்.",
    tipStopping: "ஒலிப் பதிவு முடிக்கப்பட்டு குறிப்புகள் மொழிபெயர்க்கப்படுகின்றன...",
    tipConnecting: "பாதுகாப்பான மைக்ரோஃபோன் மற்றும் நேரலை ஒலிப் பாதை தொடங்கப்படுகிறது...",
    tipInitial: "ஆங்கிலத்தில் மருத்துவக் குறிப்புகளைப் பேச மேலே உள்ள பொத்தானை அழுத்தவும்.",
    liveApiEngine: "நேரலை API இயந்திரம்",
    typePrescriptionLabel: "உங்கள் மருந்துச் சீட்டைத் தட்டச்சு செய்க",
    typePrescriptionPlaceholder: "மருத்துவக் குறிப்புகள், நோயறிதல், மருந்துகள், அளவுகள் அல்லது தொடர் சந்திப்பு விவரங்களை இங்கே தட்டச்சு செய்க...",
    targetLanguageLabel: "மொழிபெயர்ப்பு மொழி",
    languageHindi: "இந்தி (हिन्दी)",
    languageTamil: "தமிழ் (Tamil)",
    translateToHindiButton: "இந்தியில் மொழிபெயர்",
    translateToTamilButton: "தமிழில் மொழிபெயர்",
    translatingStatus: "மொழிபெயர்க்கப்படுகிறது...",
    hindiTranslationLabel: "இந்தி மொழிபெயர்ப்பு",
    tamilTranslationLabel: "தமிழ் மொழிபெயர்ப்பு",
    hindiTranslationPlaceholder: "இந்தி மொழிபெயர்ப்பு இங்கே தோன்றும்...",
    tamilTranslationPlaceholder: "தமிழ் மொழிபெயர்ப்பு இங்கே தோன்றும்...",
    enterTextToTranslateError: "மொழிபெயர்க்க ஆங்கில உரையை உள்ளிடவும்.",
    submittingNote: "குறிப்பு: அதிகாரப்பூர்வ ஏஐ டிஜிட்டல் மருந்துச் சீட்டை உருவாக்க கீழே கிளிக் செய்க.",
    submitRecordButton: "மருந்துச் சீட்டு உருவாக்கு",
    generatingPrescription: "மருந்துச் சீட்டு உருவாக்கப்படுகிறது...",
    digitalPrescriptionReady: "டிஜிட்டல் மருந்துச் சீட்டு தயார்",
    digitalPrescriptionReadyDesc: (patientName: string) =>
      `${patientName} அவர்களுக்கான மருந்துச் சீட்டு உருவாக்கப்பட்டது. பார்க்க, பதிவிறக்க அல்லது சேமிக்க கிளிக் செய்க.`,
    viewPrescriptionPopup: "மருந்துச் சீட்டைப் பார்",
    digitalClinicalPrescriptionTitle: "டிஜிட்டல் மருத்துவ மருந்துச் சீட்டு",
    prescriptionModalFooterHint: "பதிவிறக்க, அச்சிட அல்லது EMR தரவுத்தளத்தில் சேமிக்க மேலே உள்ள கருவிப்பட்டியைப் பயன்படுத்தவும்.",
    closePopup: "சாளரத்தை மூடு",
    errEnterNotesFirst: "முதலில் ஆலோசனைக் குறிப்புகளைத் தட்டச்சு செய்யவும் அல்லது பதிவு செய்யவும்.",
    errRegisterPatientFirst: "முதலில் நோயாளி மேலாண்மைப் பிரிவில் புதிய நோயாளியைப் பதிவு செய்யவும்.",
    savingTranscriptDb: "உரையாடல் பதிவு தரவுத்தளத்தில் சேமிக்கப்படுகிறது...",
    savedTranscriptDbSuccess: (patientId: string) => `✅ நோயாளி ${patientId} அவர்களின் உரையாடல் தரவுத்தளத்தில் சேமிக்கப்பட்டது!`,
    savedTranscriptDbError: (errMsg: string) => `❌ தரவுத்தளப் பிழை: ${errMsg || 'இணைப்பு தோல்வியடைந்தது'}.`,

    deptSummaryHeader: "அங்கீகரிக்கப்பட்ட துறைச் சுருக்கம் (பொது மருத்துவம்)",
    todaysVisitsLabel: "இன்றைய வருகைகள்",
    todaysVisitsValue: "12 நோயாளிகள்",
    consultationsFiledLabel: "பதிவு செய்யப்பட்ட ஆலோசனைகள்",
    consultationsFiledValue: "8 முடிந்தன",
    avgSessionTimeLabel: "சராசரி அமர்வு நேரம்",
    avgSessionTimeValue: "8.5 நிமிடங்கள்",
    pendingLabApprovalsLabel: "நிலுவையில் உள்ள ஆய்வக ஒப்புதல்கள்",
    pendingLabApprovalsValue: "3 உத்தரவுகள்",

    emrTitleText: "மின்னணு மருத்துவப் பதிவுகள் (EMR)",
    emrSubtitleText: "நோயாளிகளின் நோயறிதல், மருந்து விவரங்கள் மற்றும் தொடர் கண்காணிப்புப் பதிவுகளை ஆராயுங்கள்.",
    searchPlaceholder: "நோயாளி பெயர், எண் அல்லது நோயறிதல் மூலம் தேடுக...",
    showingRecordsText: (count: number, total: number) => `மொத்தம் ${total} மருத்துவப் பதிவுகளில் ${count} காட்டப்படுகின்றன`,
    showingDbRecordsText: (count: number, total: number) => `மொத்தம் ${total} தரவுத்தளப் பதிவுகளில் ${count} காட்டப்படுகின்றன`,
    noMedicalRecordsFound: "மருத்துவப் பதிவுகள் எதுவும் இல்லை",
    noMedicalRecordsSearchTip: "வேறு நோயாளி பெயர் அல்லது எண்ணைத் தேடிப் பார்க்கவும்.",
    emrEmptyTitle: "தரவுத்தளத்தில் மருத்துவப் பதிவுகள் இல்லை",
    emrEmptyDesc: "தரவுத்தளம் தற்போது காலியாக உள்ளது. புதிய ஆலோசனையைத் தொடங்கி நோயாளியுடன் உரையாடலைப் பதிவு செய்து நிறுத்தவும். EMR பதிவு தானாகச் சேமிக்கப்படும்.",
    emrClinicalComplaintSection: "மருத்துவப் புகார் & அறிகுறிகள்",
    emrChiefComplaintLabel: "முக்கிய புகார்",
    emrIdentifiedSymptomsLabel: "அடையாளம் காணப்பட்ட அறிகுறிகள்",
    emrTreatmentPlanSection: "கட்டமைக்கப்பட்ட சிகிச்சைத் திட்டம்",
    emrPrescribedRxLabel: "பரிந்துரைக்கப்பட்ட மருந்துகள் (Rx)",
    emrDosageInstructionsLabel: "மருந்து அளவு வழிமுறைகள்",
    emrDoctorsAdviceLabel: "மருத்துவரின் ஆலோசனை மற்றும் குறிப்புகள்",
    emrRelationalTranscriptSection: "தொடர்புடைய ஒலி உரையாடல் குறிப்பு",
    emrLinkedDialogueLabel: "இணைக்கப்பட்ட பேச்சு-உரை உள்ளீடு",
    emrNoRawTranscript: "மூல குரல் உரையாடல் எதுவும் இல்லை.",
    emrRelationalBadge: "தொடர்பு தரவு (நகல் இன்றி)",

    colSNo: "எண்",
    colPatientId: "நோயாளி எண்",
    colPatientName: "நோயாளி பெயர்",
    colAge: "வயது",
    colGender: "பாலினம்",
    genderMale: "ஆண்",
    genderFemale: "பெண்",
    genderOther: "மற்றவை",
    colVisitDate: "வருகை தேதி",
    colDiagnosis: "நோயறிதல்",
    colPrescription: "மருந்துச் சீட்டு",
    colFollowUpDate: "தொடர் சந்திப்பு",

    auditLogsTitle: "நேரலை தரவுத்தள தணிக்கை பதிவு (ஆலோசனை உரையாடல்கள்)",
    auditLogsSubtitle: "தரவுத்தளத்தில் நேரடியாகச் சேமிக்கப்பட்ட மூல மருத்துவக் குரல் பதிவுகள் (MySQL)",
    auditSecureVerified: "பாதுகாப்பானது & சரிபார்க்கப்பட்டது",
    auditLoading: "ஆலோசனைப் பதிவுகள் ஏற்றப்படுகின்றன...",
    auditRetry: "மீண்டும் முயற்சி செய்க",
    auditEmptyTitle: "தரவுத்தளத்தில் சேமிக்கப்பட்ட உரையாடல்கள் இன்னும் இல்லை.",
    auditEmptyDesc: "புதிய ஆலோசனையைத் தொடங்கி மைக்ரோஃபோனில் பேசி நிறுத்தவும். மூல உரை உடனடியாக இங்கே சேமிக்கப்படும்.",
    auditPatientLabel: "நோயாளி",
    auditIdenticalSpeech: "100% துல்லிய மூலப் பேச்சு",
    auditRawInputHeader: "உருவாக்கப்பட்ட பேச்சு-உரை உள்ளீடு",

    pmTitle: "வரவேற்பு மேசை & நோயாளி மேலாண்மை",
    pmSubtitle: "புதிய நோயாளிகளைப் பதிவு செய்க, பதிவேட்டில் தேடுக, மருத்துவ ஆலோசனைகளைத் தொடங்குக",
    pmCloseForm: "படிவத்தை மூடு",
    pmRegisterNewPatient: "புதிய நோயாளியைப் பதிவு செய்க",
    pmBackToDirectory: "நோயாளி பட்டியலுக்குத் திரும்பு",
    pmRegisteredDate: "பதிவு தேதி:",
    pmStartConsultation: "ஆலோசனையைத் தொடங்கு",
    pmBioMetrics: "நோயாளி விவரம் & அளவீடுகள்",
    pmHeightCm: "உயரம் (செ.மீ)",
    pmWeightKg: "எடை (கி.கி)",
    pmPhoneNumber: "தொலைபேசி எண்",
    pmAddress: "முகவரி",
    pmBloodGroup: "இரத்த வகை",
    pmKnownAllergies: "தெரிந்த ஒவ்வாமைகள்",
    pmNoKnownAllergies: "ஒவ்வாமைகள் எதுவும் இல்லை",
    pmConsultationHistory: "ஆலோசனை வரலாறு",
    pmNoConsultations: "ஆலோசனைகள் எதுவும் இல்லை.",
    pmPrescriptionHistory: "மருந்துச் சீட்டு வரலாறு",
    pmNoPrescriptions: "மருந்துச் சீட்டுகள் எதுவும் இல்லை.",
    pmNewPatientFormTitle: "புதிய நோயாளி பதிவுப் படிவம்",
    pmNewPatientFormSubtitle: "கீழே நோயாளியின் விவரங்கள் மற்றும் அடிப்படை மருத்துவ அளவீடுகளை உள்ளிடவும்.",
    pmCorrectErrors: "கீழ்க்கண்ட பிழைகளைச் சரிசெய்யவும்:",
    pmFirstNameReq: "முதல் பெயர் *",
    pmLastNameReq: "கடைசிப் பெயர் *",
    pmAgeReq: "வயது *",
    pmGenderReq: "பாலினம் *",
    pmPhoneReq: "தொலைபேசி எண் *",
    pmPersonalAddress: "தனிப்பட்ட முகவரி",
    pmAllergiesClinicalFlags: "தெரிந்த ஒவ்வாமைகள் & மருத்துவக் குறிப்புகள்",
    pmRegisterPatientBtn: "நோயாளியைப் பதிவு செய்க",
    pmSearchPlaceholder: "எண், பெயர், தொலைபேசி அல்லது மின்னஞ்சல் மூலம் தேடுக...",
    pmSortBy: "வரிசைப்படுத்து:",
    pmSortNewest: "புதியவை முதலில்",
    pmSortOldest: "பழையவை முதலில்",
    pmLoadingRegistry: "நோயாளி பதிவுகள் ஏற்றப்படுகின்றன...",
    pmNoMatchingPatients: "உங்கள் தேடலுக்குப் பொருந்தும் நோயாளிகள் இல்லை.",
    pmNoMatchingPatientsTip: "தேடல் சொற்களை மாற்றவும் அல்லது புதிய நோயாளியைப் பதிவு செய்யவும்.",
    pmCreatedDate: "பதிவு செய்யப்பட்ட தேதி",
    pmSendEmailTitle: "மின்னஞ்சல் அனுப்பு",
    pmErrFirstNameReq: "முதல் பெயர் அவசியம்.",
    pmErrFirstNameMin: "முதல் பெயர் குறைந்தது 2 எழுத்துகள் இருக்க வேண்டும்.",
    pmErrFirstNameInvalid: "சரியான முதல் பெயரை உள்ளிடவும் (எண்கள் மட்டும் கூடாது).",
    pmErrLastNameReq: "கடைசிப் பெயர் அவசியம்.",
    pmErrLastNameMin: "கடைசிப் பெயர் குறைந்தது 2 எழுத்துகள் இருக்க வேண்டும்.",
    pmErrLastNameInvalid: "சரியான கடைசிப் பெயரை உள்ளிடவும் (எண்கள் மட்டும் கூடாது).",
    pmErrAgeInvalid: "சரியான வயதை உள்ளிடவும் (1 முதல் 120 வயதுக்குள்).",
    pmErrHeightInvalid: "சரியான உயரத்தை உள்ளிடவும் (30 செ.மீ முதல் 250 செ.மீ வரை).",
    pmErrWeightInvalid: "சரியான எடையை உள்ளிடவும் (2 கி.கி முதல் 350 கி.கி வரை).",
    pmErrPhoneReq: "தொலைபேசி எண் அவசியம்.",
    pmErrPhoneMin: "சரியான தொலைபேசி எண்ணை உள்ளிடவும் (குறைந்தது 7 இலக்கங்கள்).",
    pmErrEmailInvalid: "சரியான மின்னஞ்சல் முகவரியை உள்ளிடவும்.",
    pmRegisterSuccess: (patientId: string) => `✅ நோயாளி வெற்றிகரமாகப் பதிவு செய்யப்பட்டார்! எண்: ${patientId}`,

    rxDocumentReady: "மருத்துவ EMR ஆவணம் தயார்",
    rxCopied: "நகலெடுக்கப்பட்டது!",
    rxCopyEmrText: "EMR உரையை நகலெடு",
    rxSavedToEmrDb: "EMR தரவுத்தளத்தில் சேமிக்கப்பட்டது",
    rxSaveToEmrDb: "EMR தரவுத்தளத்தில் சேமி",
    rxGeneratingPdf: "PDF உருவாக்கப்படுகிறது...",
    rxDownloadPdf: "PDF பதிவிறக்கு",
    rxPdfDownloaded: "PDF பதிவிறக்கப்பட்டது!",
    rxPreviewPrint: "முன்னோட்டம் / அச்சிடு",
    rxModalTitle: "டிஜிட்டல் EMR மருந்துச் சீட்டு",
    rxAccreditedFooter: "க்ளினோரா ஏஐ மருத்துவமனை அங்கீகரிக்கப்பட்ட EMR பதிவு",

    ppDashboard: "நோயாளி பலகை",
    ppMedicalHistory: "மருத்துவ வரலாறு",
    ppPatientHistory: "நோயாளி வரலாறு",
    ppPrescriptions: "மருந்துச் சீட்டுகள்",
    ppAppointments: "சந்திப்புகள்",
    ppProfile: "சுயவிவரம்",
    ppPortalBadge: "நோயாளி போர்டல்",
    ppWelcome: (firstName: string) => `வரவேற்கிறோம், ${firstName}`,
    ppWelcomeSubtitle: "உங்கள் வரவிருக்கும் மருத்துவச் சந்திப்புகள், டிஜிட்டல் மருந்துச் சீட்டுகள் மற்றும் மருத்துவப் பதிவுகளை நேரடியாகப் பாருங்கள்.",
    ppAccountActive: "EHR நோயாளி கணக்கு செயலில் உள்ளது",
    ppBloodAgeSummary: (bloodGroup: string, age: string) => `இரத்த வகை: ${bloodGroup} | வயது: ${age}`,
    ppUpcomingAppointment: "வரவிருக்கும் சந்திப்பு",
    ppNone: "இல்லை",
    ppDoctorName: "மருத்துவர் பெயர்",
    ppDepartment: "துறை",
    ppStatus: "நிலை",
    ppNoUpcomingAppointments: "வரவிருக்கும் சந்திப்புகள் இல்லை.",
    ppViewAllAppointments: "அனைத்து சந்திப்புகளையும் பார்",
    ppLatestPrescription: "சமீபத்திய மருந்துச் சீட்டு",
    ppPrimaryDiagnosis: "முதன்மை நோயறிதல்",
    ppNoPrescriptionsAvailable: "மருந்துச் சீட்டுகள் இல்லை.",
    ppViewPrescription: "மருந்துச் சீட்டைப் பார்",
    ppDoctorConsulted: "ஆலோசனை மருத்துவர்",
    ppConsultationsLabel: "ஆலோசனைகள்",
    ppLastVisitLabel: "கடைசி வருகை:",
    ppConsultationsEmrTitle: "ஆலோசனைகள் & EMR பதிவுகள்",
    ppMedicalHistoryTimeline: "மருத்துவ வரலாற்று காலவரிசை",
    ppRecordedDrugAllergies: "பதிவு செய்யப்பட்ட மருந்து ஒவ்வாமைகள்",

    phBadge: "நோயாளி மருத்துவ வரலாறு",
    phTitle: "மருத்துவ ஆலோசனை வரலாறு",
    phSubtitle: "அனைத்து மருத்துவர் ஆலோசனைகள், மருத்துவ மதிப்பீடுகள் மற்றும் டிஜிட்டல் EMR மருந்துச் சீட்டுகளின் முழுத் தொகுப்பு.",
    phSearchPlaceholder: "நோயறிதல் அல்லது மருத்துவரைத் தேடுக...",
    phDoctorLabel: "மருத்துவர்",
    phChiefComplaintLabel: "முக்கிய புகார்",
    phMedicationsPrescribedLabel: "பரிந்துரைக்கப்பட்ட மருந்துகள்",
    phFollowUpDateLabel: "தொடர் சந்திப்பு தேதி",
    phNotRequired: "தேவையில்லை",

    prBadge: "டிஜிட்டல் EMR மருந்துச் சீட்டுகள்",
    prTitle: "வழங்கப்பட்ட மருந்துச் சீட்டுகள்",
    prSubtitle: "உங்கள் மருத்துவர் வருகைகளில் உருவாக்கப்பட்ட அனைத்து அதிகாரப்பூர்வ டிஜிட்டல் மருந்துச் சீட்டுகள். PDF பதிவிறக்க கிளிக் செய்க.",
    prSearchPlaceholder: "மருந்து அல்லது நோயறிதலைத் தேடுக...",
    prPrescribedMedicines: "பரிந்துரைக்கப்பட்ட மருந்துகள்",
    prPdfShort: "PDF",

    paBadge: "மருத்துவச் சந்திப்பு அட்டவணை",
    paTitle: "சந்திப்புகள்",
    paSubtitle: "வரவிருக்கும் மருத்துவர் சந்திப்புகளைக் கண்காணிக்கவும் மற்றும் புதிய தொடர் சந்திப்புகளை முன்பதிவு செய்யவும்.",
    paBookNew: "புதிய சந்திப்பை முன்பதிவு செய்க",
    paHospital: "மருத்துவமனை",
    paModalTitle: "புதிய சந்திப்பை முன்பதிவு செய்க",
    paBookedSuccess: "சந்திப்பு வெற்றிகரமாக முன்பதிவு செய்யப்பட்டது!",
    paSelectDoctor: "மருத்துவரைத் தேர்ந்தெடுக்கவும்",
    paAppointmentDate: "சந்திப்பு தேதி",
    paTimeSlot: "நேர அட்டவணை",
    paConfirmBooking: "முன்பதிவை உறுதி செய்க",

    pnBadge: "நோயாளி அமைப்பு அறிவிப்புகள்",
    pnTitle: "மருத்துவ அறிவிப்புகள்",
    pnSubtitle: "வரவிருக்கும் சந்திப்புகள், புதிய டிஜிட்டல் மருந்துச் சீட்டுகள், தொடர் தேதிகள் மற்றும் ஆய்வக அறிக்கைகள் குறித்த நேரலை எச்சரிக்கைகள்.",
    pnMarkAllRead: "அனைத்தையும் படித்ததாகக் குறி",
    pnNoNotifications: "அறிவிப்புகள் எதுவும் இல்லை.",

    pfUpdatedSuccess: "சுயவிவரம் வெற்றிகரமாகப் புதுப்பிக்கப்பட்டது!",
    pfContactSection: "தொடர்பு & முகவரி விவரங்கள்",
    pfEmergencyContact: "அவசர தொடர்பு",
    pfResidentialAddress: "குடியிருப்பு முகவரி",
    pfSaveChanges: "மாற்றங்களைச் சேமி",
    pfClinicalSection: "மருத்துவ & முக்கிய அளவுருக்கள்"
  }
};
