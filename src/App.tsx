import React, { useState, useEffect } from 'react';
import { Mic, Folder, ArrowLeft, LogOut, Lock, Mail, User as UserIcon, ShieldCheck, HeartPulse, CheckCircle2, ChevronRight, Loader2, ChevronLeft, Sparkles, FileText, Eye, X, Bell, Pill, Calendar, Stethoscope, Activity, UserPlus, Check, Square } from 'lucide-react';
import { RoutePath, PatientRecord, DUMMY_RECORDS, UserRole } from './types';
import PageContainer from './components/PageContainer';
import Navbar from './components/Navbar';
import StatCard from './components/StatCard';
import ActionCard from './components/ActionCard';
import SectionTitle from './components/SectionTitle';
import PatientTable from './components/PatientTable';
import DatabaseAuditLogs from './components/DatabaseAuditLogs';
import InputField from './components/InputField';
import PrimaryButton from './components/PrimaryButton';
import SecondaryButton from './components/SecondaryButton';
import { translateClinicalText } from './services/translate';
import { GeminiLiveService } from './services/geminiLive';
import { useLanguage } from './LanguageContext';
import { Language } from './translations';
import PatientManagement from './components/PatientManagement';
import { PrescriptionCardView } from './components/ClinicalDocumentationAssistant';
import { ClinicalPrescription } from './backend/services/PrescriptionService';

// Patient Portal Imports
import { PatientDashboardView } from './components/patient/PatientDashboardView';
import { PatientHistoryView } from './components/patient/PatientHistoryView';
import { PatientPrescriptionsView } from './components/patient/PatientPrescriptionsView';
import { PatientAppointmentsView } from './components/patient/PatientAppointmentsView';
import { PatientNotificationsView } from './components/patient/PatientNotificationsView';
import { PatientProfileView } from './components/patient/PatientProfileView';
import { PatientDataStore, PatientProfileData } from './services/patientStore';
import { AuthService } from './services/authService';

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [landingFadeState, setLandingFadeState] = useState<'visible' | 'fading'>('visible');

  const handleLandingLanguageChange = (newLang: Language) => {
    if (newLang === language) return;
    setLandingFadeState('fading');
    setTimeout(() => {
      setLanguage(newLang);
      setLandingFadeState('visible');
    }, 250);
  };
  // Support custom client-side path tracking that syncs with browser history
  const [currentPath, setCurrentPath] = useState<RoutePath>('/');

  // Initialize path from window.location.pathname on load
  useEffect(() => {
    const handleLocationChange = () => {
      const path = window.location.pathname;
      const validPaths = [
        '/', '/login', '/signup', '/dashboard', '/emr-records', '/patients',
        '/patient-dashboard', '/patient-history', '/patient-prescriptions',
        '/patient-appointments', '/patient-notifications', '/patient-profile'
      ];
      if (validPaths.includes(path)) {
        setCurrentPath(path as RoutePath);
      } else {
        // Fallback or default
        setCurrentPath('/');
      }
    };

    handleLocationChange();
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Custom navigation handler to keep routing fully client-side but updating browser address bar
  const navigateTo = (path: RoutePath) => {
    setCurrentPath(path);
    window.history.pushState({}, '', path);
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth Mode (Sign In vs Patient Sign Up)
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    if (currentPath === '/signup') {
      setAuthMode('register');
    } else if (currentPath === '/login' && authMode !== 'register') {
      setAuthMode('login');
    }
  }, [currentPath]);

  // Login form state variables
  const [selectedRole, setSelectedRole] = useState<UserRole>('doctor');
  const [loginName, setLoginName] = useState('Harini');
  const [loginEmail, setLoginEmail] = useState('doctor@clinora.ai');
  const [loginPassword, setLoginPassword] = useState('123456');
  const [loginError, setLoginError] = useState('');

  // Registration Form state variables
  const [regPatientId, setRegPatientId] = useState('');
  const [regFullName, setRegFullName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  // Consultation panel state variables
  const [isConsultationExpanded, setIsConsultationExpanded] = useState(false);
  const [prescriptionText, setPrescriptionText] = useState('');
  const [translatedNotes, setTranslatedNotes] = useState('');
  const [targetTranslationLang, setTargetTranslationLang] = useState<'hi' | 'ta'>('hi');
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationError, setTranslationError] = useState('');

  useEffect(() => {
    if (language === 'hi' || language === 'ta') {
      setTargetTranslationLang(language);
    }
  }, [language]);

  // Gemini Live state variables
  const [isLiveListening, setIsLiveListening] = useState(false);
  const [isLiveConnecting, setIsLiveConnecting] = useState(false);
  const [isStopping, setIsStopping] = useState(false);
  const [recordingState, setRecordingState] = useState<'idle' | 'recording' | 'stopping' | 'completed'>('idle');
  const [liveError, setLiveError] = useState('');
  const [liveModel, setLiveModel] = useState('gemini-3.8-live');
  const [liveServiceInstance, setLiveServiceInstance] = useState<any>(null);

  // New auto-stop timers and notices
  const [recordingSeconds, setRecordingSeconds] = useState(60);
  const [inactivitySeconds, setInactivitySeconds] = useState(15);
  const [autoStopNotice, setAutoStopNotice] = useState('');

  // New Database persistence states (Feature 1)
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [dbPatients, setDbPatients] = useState<any[]>([]);

  // Fetch registered patients from DB
  useEffect(() => {
    const fetchDbPatients = async () => {
      try {
        const response = await fetch('/api/patients');
        if (response.ok) {
          const result = await response.json();
          if (result.success && result.data) {
            setDbPatients(result.data);
            if (result.data.length > 0) {
              setSelectedPatientId(prev => prev || result.data[0].patientId);
            }
          }
        }
      } catch (err) {
        console.error('Failed to fetch patients:', err);
      }
    };

    fetchDbPatients();
    window.addEventListener('refresh-patients', fetchDbPatients);
    return () => {
      window.removeEventListener('refresh-patients', fetchDbPatients);
    };
  }, []);

  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'success' | 'error'>('idle');
  const [saveStatusMessage, setSaveStatusMessage] = useState('');
  const lastSavedTranscriptRef = React.useRef<string>('');

  // Digital Prescription Creation States
  const [isCreatingPrescription, setIsCreatingPrescription] = useState<boolean>(false);
  const [generatedPrescription, setGeneratedPrescription] = useState<ClinicalPrescription | null>(null);
  const [prescriptionError, setPrescriptionError] = useState<string | null>(null);
  const [isPrescriptionModalOpen, setIsPrescriptionModalOpen] = useState<boolean>(false);

  const handleCreatePrescription = async () => {
    const activeText = prescriptionText || translatedNotes || "";
    if (!activeText.trim()) {
      setPrescriptionError(t.errEnterNotesFirst);
      return;
    }

    // Find active patient details from registered patients
    const activeDbPatient = dbPatients.find(p => p.patientId === selectedPatientId) || dbPatients[0];

    if (!activeDbPatient) {
      setPrescriptionError(t.errRegisterPatientFirst);
      return;
    }

    setIsCreatingPrescription(true);
    setPrescriptionError(null);

    const heightVal = activeDbPatient.heightCm ?? (activeDbPatient as any).height;
    const weightVal = activeDbPatient.weightKg ?? (activeDbPatient as any).weight;

    const patientInfo = {
      patientName: `${activeDbPatient.firstName} ${activeDbPatient.lastName}`,
      patientId: activeDbPatient.patientId,
      age: String(activeDbPatient.age),
      gender: activeDbPatient.gender,
      height: (heightVal !== undefined && heightVal !== null && heightVal !== '') ? `${heightVal} cm` : 'Not Mentioned',
      weight: (weightVal !== undefined && weightVal !== null && weightVal !== '') ? `${weightVal} kg` : 'Not Mentioned',
      bloodGroup: activeDbPatient.bloodGroup || 'Not Mentioned',
      date: new Date().toISOString().split('T')[0],
      consultingDoctor: 'Dr. Harini, MD'
    };

    try {
      const response = await fetch('/api/emr/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          patientInfo,
          transcript: activeText
        })
      });

      const result = await response.json();
      if (response.ok && result.success && result.data) {
        setGeneratedPrescription(result.data);
        setIsPrescriptionModalOpen(true);
        // Synchronize with Patient Portal so the record immediately appears for the patient
        PatientDataStore.addPrescription(result.data);
      } else {
        throw new Error(result.message || 'Failed to generate digital prescription.');
      }
    } catch (err: any) {
      setPrescriptionError(err.message || 'Error generating prescription.');
    } finally {
      setIsCreatingPrescription(false);
    }
  };

  // Ref to hold the active GeminiLiveService instance to bypass React state-closure lag
  const liveServiceRef = React.useRef<any>(null);
  const connectTimeoutRef = React.useRef<any>(null);
  const recordingTimerRef = React.useRef<any>(null);
  const lastSpeechTimeRef = React.useRef<number>(0);

  // Ref to always have the latest prescriptionText in async/websocket callbacks
  const prescriptionTextRef = React.useRef(prescriptionText);
  useEffect(() => {
    prescriptionTextRef.current = prescriptionText;
  }, [prescriptionText]);

  // Clean up Live session on unmount
  useEffect(() => {
    return () => {
      if (liveServiceRef.current) {
        liveServiceRef.current.stop();
        liveServiceRef.current = null;
      }
      if (connectTimeoutRef.current) {
        clearTimeout(connectTimeoutRef.current);
        connectTimeoutRef.current = null;
      }
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
    };
  }, []);

  const saveTranscriptToDatabase = async (text: string) => {
    if (!text || !text.trim()) return;
    
    // Avoid saving duplicate transcripts
    if (text.trim() === lastSavedTranscriptRef.current.trim()) {
      console.log("ℹ️ [Database] Duplicate transcript detected. Skipping save.");
      return;
    }

    setSaveStatus('saving');
    setSaveStatusMessage(t.savingTranscriptDb);

    try {
      console.log("⏳ [Database] Saving transcript to database...", {
        doctorId: "doctor@clinora.ai",
        patientId: selectedPatientId,
        transcriptLength: text.length
      });

      const response = await fetch('/api/transcripts/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          doctorId: "doctor@clinora.ai",
          patientId: selectedPatientId,
          transcript: text,
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSaveStatus('success');
        setSaveStatusMessage(
          result.aiStatus === 'unavailable' && result.aiNotice
            ? `${t.savedTranscriptDbSuccess(selectedPatientId)} (${result.aiNotice})`
            : t.savedTranscriptDbSuccess(selectedPatientId)
        );
        lastSavedTranscriptRef.current = text;
        console.log("✅ [Database] Save response:", result);

        // Dispatch custom event to notify PatientTable to reload EMR records from the database
        window.dispatchEvent(new Event('refresh-emr-table'));
      } else {
        throw new Error(result.message || "Failed to save transcript.");
      }
    } catch (err: any) {
      console.error("❌ [Database] Failed to save transcript to DB:", err);
      setSaveStatus('error');
      setSaveStatusMessage(t.savedTranscriptDbError(err.message || 'Connection failed'));
    }
  };

  const handleTranslate = async (textToTranslate?: string, overrideLang?: 'hi' | 'ta') => {
    const text = (typeof textToTranslate === 'string') ? textToTranslate : prescriptionTextRef.current;
    const langToUse = overrideLang || targetTranslationLang;
    if (!text || !text.trim()) {
      setTranslationError(t.enterTextToTranslateError);
      return;
    }
    setIsTranslating(true);
    setTranslationError('');
    try {
      const result = await translateClinicalText(text, langToUse);
      setTranslatedNotes(result);
    } catch (err) {
      console.error(err);
      setTranslationError(err instanceof Error ? err.message : 'Translation failed. Please try again.');
    } finally {
      setIsTranslating(false);
    }
  };

  const resetToIdle = () => {
    setIsLiveListening(false);
    setIsLiveConnecting(false);
    setIsStopping(false);
    setRecordingState('idle');
    if (connectTimeoutRef.current) {
      clearTimeout(connectTimeoutRef.current);
      connectTimeoutRef.current = null;
    }
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
  };

  // Dedicated unified function to safely stop recording and handle auto-translation
  const stopSpeechRecording = async (reason?: 'timeout' | 'silence') => {
    if (isStopping || recordingState === 'stopping') {
      console.log("[Recording] Already in stopping phase, skipping duplicate stopSpeechRecording call.");
      return;
    }
    console.log(`[Recording] Stop button clicked (reason: ${reason || 'user'})`);

    const wasListening = !!liveServiceRef.current;

    setIsStopping(true);
    setRecordingState('stopping');
    setIsLiveListening(false);
    setIsLiveConnecting(false);

    if (connectTimeoutRef.current) {
      clearTimeout(connectTimeoutRef.current);
      connectTimeoutRef.current = null;
    }

    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }

    try {
      if (liveServiceRef.current) {
        try {
          await liveServiceRef.current.stop();
        } catch (e) {
          console.warn("Error stopping live service:", e);
        }
        liveServiceRef.current = null;
      }
      setLiveServiceInstance(null);

      if (wasListening) {
        // Give final transcript chunks a moment to land, then auto-translate and save to DB.
        await new Promise((resolve) => setTimeout(resolve, 600));
        try {
          const text = prescriptionTextRef.current;
          if (text && text.trim()) {
            await saveTranscriptToDatabase(text);
            await handleTranslate(text);
          }
        } catch (e) {
          console.error("Error in auto-save/translate:", e);
        }
      }
    } finally {
      setIsStopping(false);
      setRecordingState('completed');
      console.log("[Recording] Cleanup completed");
    }
  };

  // Monitor active listening to manage elapsed recording time
  useEffect(() => {
    if (!isLiveListening) {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
      return;
    }

    setRecordingSeconds(0);
    setAutoStopNotice('');

    recordingTimerRef.current = setInterval(() => {
      setRecordingSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      if (recordingTimerRef.current) {
        clearInterval(recordingTimerRef.current);
        recordingTimerRef.current = null;
      }
    };
  }, [isLiveListening]);

  const startSpeechRecording = async () => {
    if (isLiveListening || isLiveConnecting || isStopping || recordingState === 'stopping' || recordingState === 'recording') {
      console.log("[Recording] Already recording or connecting, ignoring start request.");
      return;
    }

    setLiveError('');
    setIsLiveConnecting(true);
    setRecordingState('recording');

    if (connectTimeoutRef.current) {
      clearTimeout(connectTimeoutRef.current);
    }
    connectTimeoutRef.current = setTimeout(() => {
      console.warn("Connection safety timeout reached. Stopping connection.");
      setLiveError("Connection timed out. Please verify that your mic is enabled and WebSockets are not blocked.");
      if (liveServiceRef.current) {
        try {
          liveServiceRef.current.stop();
        } catch (e) {}
        liveServiceRef.current = null;
      }
      setLiveServiceInstance(null);
      resetToIdle();
    }, 10000);

    try {
      const service = new GeminiLiveService({
        model: liveModel,
        onTranscriptReceived: (text) => {
          const trimmedNew = text.trim();
          if (!trimmedNew) return;
          console.log("[Recording] Transcript chunk received:", trimmedNew);
          setPrescriptionText((prev) => {
            const current = prev.trim();
            if (!current) return trimmedNew;
            
            if (current.toLowerCase().endsWith(trimmedNew.toLowerCase())) {
              return prev;
            }

            const currentWords = current.split(/\s+/);
            const newWords = trimmedNew.split(/\s+/);
            const lastWords = currentWords.slice(-newWords.length).join(' ').toLowerCase();
            if (lastWords === trimmedNew.toLowerCase()) {
              return prev;
            }

            const needsSpace = prev.length > 0 && !prev.endsWith(' ') && !text.startsWith(' ');
            return prev + (needsSpace ? ' ' : '') + text;
          });
        },
        onStateChange: (isActive) => {
          setIsLiveListening(isActive);
          setIsLiveConnecting(false);
          if (isActive) {
            setRecordingState('recording');
            if (connectTimeoutRef.current) {
              clearTimeout(connectTimeoutRef.current);
              connectTimeoutRef.current = null;
            }
          } else {
            liveServiceRef.current = null;
            setLiveServiceInstance(null);
            if (connectTimeoutRef.current) {
              clearTimeout(connectTimeoutRef.current);
              connectTimeoutRef.current = null;
            }
          }
        },
        onError: (err) => {
          console.error("[Recording] Error received:", err);
          setLiveError(err);
          resetToIdle();
        }
      });

      liveServiceRef.current = service;
      setLiveServiceInstance(service);
      await service.start();
    } catch (err: any) {
      console.error("[Recording] Failed to start GeminiLiveService:", err);
      setLiveError(err?.message || "Could not initialize the audio capture service.");
      resetToIdle();
    }
  };

  const toggleLiveCapture = async () => {
    if (isLiveListening || isLiveConnecting || recordingState === 'recording') {
      await stopSpeechRecording();
    } else {
      await startSpeechRecording();
    }
  };
  // Handle Login validation using JWT AuthService
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    const res = await AuthService.login({
      email: loginEmail,
      password: loginPassword,
      role: selectedRole,
      patientId: loginEmail
    });

    if (res.success && res.user) {
      setLoginError('');
      if (res.user.role === 'doctor') {
        navigateTo('/dashboard');
      } else {
        if (loginName.trim()) {
          const currentProfile = PatientDataStore.getProfile();
          PatientDataStore.saveProfile({
            ...currentProfile,
            name: res.user.name || loginName.trim(),
            email: res.user.email || loginEmail.trim()
          });
        }
        navigateTo('/patient-dashboard');
      }
    } else {
      setLoginError(res.message || t.invalidCredentials);
    }
  };

  // Handle Patient Registration / Portal Activation Submit using JWT AuthService
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');
    setRegSuccess('');

    if (!regFullName.trim() || regFullName.trim().length < 2) {
      setRegError(t.regErrFullName);
      return;
    }

    if (!regEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(regEmail.trim())) {
      setRegError(t.regErrEmail);
      return;
    }

    if (!regPhone.trim() || regPhone.trim().length < 7) {
      setRegError(t.regErrPhone);
      return;
    }

    if (!regPassword || regPassword.length < 6) {
      setRegError(t.regErrPasswordLength);
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setRegError(t.regErrPasswordMismatch);
      return;
    }

    setIsRegistering(true);

    try {
      const authRes = await AuthService.register({
        fullName: regFullName.trim(),
        email: regEmail.trim(),
        phone: regPhone.trim(),
        password: regPassword,
        patientId: regPatientId.trim(),
        role: 'patient'
      });

      if (!authRes.success || !authRes.user) {
        setRegError(authRes.message || 'Registration failed.');
        setIsRegistering(false);
        return;
      }

      const activePatientId = authRes.user.patientId || regPatientId.trim() || 'PID-2026-001';

      // Save Patient Profile to local store
      const newProfile: PatientProfileData = {
        patientId: activePatientId,
        name: regFullName.trim(),
        age: '28',
        gender: 'Female',
        bloodGroup: 'O+',
        phone: regPhone.trim(),
        email: regEmail.trim(),
        emergencyContact: '+91 98401 98765 (Emergency Contact)',
        address: 'Chennai, Tamil Nadu',
        medicalConditions: 'Active Clinical Patient Account',
        allergies: 'None',
        height: '165 cm',
        weight: '62 kg',
        bmi: '22.8 (Normal)'
      };

      PatientDataStore.saveProfile(newProfile);

      // Notify user
      PatientDataStore.addNotification({
        id: `notif-${Date.now()}`,
        title: t.regNotifTitle,
        message: t.regNotifMessage(regFullName, activePatientId),
        date: new Date().toISOString().split('T')[0],
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
        type: 'appointment'
      });

      setRegSuccess(t.regSuccessRedirect);

      // Trigger patient refresh event across app
      window.dispatchEvent(new CustomEvent('refresh-patients'));

      setTimeout(() => {
        navigateTo('/patient-dashboard');
        setIsRegistering(false);
      }, 1000);

    } catch (err: any) {
      console.error("Registration error:", err);
      setRegError(err.message || 'Failed to complete patient registration.');
      setIsRegistering(false);
    }
  };

  // Helper to determine breadcrumbs
  const getBreadcrumbs = () => {
    if (currentPath === '/emr-records') {
      return [
        { label: t.dashboard, route: '/dashboard' as RoutePath },
        { label: t.emrRecords }
      ];
    }
    if (currentPath === '/patients') {
      return [
        { label: t.dashboard, route: '/dashboard' as RoutePath },
        { label: t.patientManagement }
      ];
    }
    if (currentPath === '/dashboard') {
      return [
        { label: t.dashboard }
      ];
    }
    // Patient Portal breadcrumbs
    if (currentPath === '/patient-dashboard') {
      return [
        { label: t.ppDashboard }
      ];
    }
    if (currentPath === '/patient-history') {
      return [
        { label: t.ppDashboard, route: '/patient-dashboard' as RoutePath },
        { label: t.ppPatientHistory }
      ];
    }
    if (currentPath === '/patient-prescriptions') {
      return [
        { label: t.ppDashboard, route: '/patient-dashboard' as RoutePath },
        { label: t.ppPrescriptions }
      ];
    }
    if (currentPath === '/patient-appointments') {
      return [
        { label: t.ppDashboard, route: '/patient-dashboard' as RoutePath },
        { label: t.ppAppointments }
      ];
    }
    if (currentPath === '/patient-notifications') {
      return [
        { label: t.ppDashboard, route: '/patient-dashboard' as RoutePath },
        { label: t.notifications }
      ];
    }
    if (currentPath === '/patient-profile') {
      return [
        { label: t.ppDashboard, route: '/patient-dashboard' as RoutePath },
        { label: t.ppProfile }
      ];
    }
    return [];
  };

  const isAuthRoute = [
    '/dashboard', '/emr-records', '/patients',
    '/patient-dashboard', '/patient-history', '/patient-prescriptions',
    '/patient-appointments', '/patient-notifications', '/patient-profile'
  ].includes(currentPath);

  if (isAuthRoute) {
    const isPatientRoute = currentPath.startsWith('/patient-');
    const unreadNotifCount = PatientDataStore.getNotifications().filter(n => !n.read).length;

    return (
      <PageContainer id="clinora-ai-root" className="h-screen flex flex-col overflow-hidden bg-[#F8FAFC]">
        <Navbar
          id="main-app-navbar"
          currentRoute={currentPath}
          onNavigate={navigateTo}
          breadcrumbs={getBreadcrumbs()}
        />
        <div className="flex-1 flex flex-row min-h-0 overflow-hidden">

          {/* SIDEBAR - Clean Minimalism style */}
          <aside className="hidden md:flex w-60 bg-white border-r border-brand-border flex-col p-4 shrink-0 justify-between">
            <div className="space-y-1">
              {isPatientRoute ? (
                <>
                  {/* PATIENT PORTAL SIDEBAR LINKS */}
                  <button
                    onClick={() => navigateTo('/patient-dashboard')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                      currentPath === '/patient-dashboard'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-brand-text-secondary hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <HeartPulse className="h-4.5 w-4.5" />
                    <span>{t.ppDashboard}</span>
                  </button>

                  <button
                    onClick={() => navigateTo('/patient-history')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                      currentPath === '/patient-history'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-brand-text-secondary hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <Activity className="h-4.5 w-4.5" />
                    <span>{t.ppMedicalHistory}</span>
                  </button>

                  <button
                    onClick={() => navigateTo('/patient-prescriptions')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                      currentPath === '/patient-prescriptions'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-brand-text-secondary hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <Pill className="h-4.5 w-4.5" />
                    <span>{t.ppPrescriptions}</span>
                  </button>

                  <button
                    onClick={() => navigateTo('/patient-appointments')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                      currentPath === '/patient-appointments'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-brand-text-secondary hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <Calendar className="h-4.5 w-4.5" />
                    <span>{t.ppAppointments}</span>
                  </button>

                  <button
                    onClick={() => navigateTo('/patient-notifications')}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                      currentPath === '/patient-notifications'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-brand-text-secondary hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Bell className="h-4.5 w-4.5" />
                      <span>{t.notifications}</span>
                    </div>
                    {unreadNotifCount > 0 && (
                      <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
                        {unreadNotifCount}
                      </span>
                    )}
                  </button>

                  <button
                    onClick={() => navigateTo('/patient-profile')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                      currentPath === '/patient-profile'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-brand-text-secondary hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <UserIcon className="h-4.5 w-4.5" />
                    <span>{t.ppProfile}</span>
                  </button>
                </>
              ) : (
                <>
                  {/* DOCTOR PORTAL SIDEBAR LINKS */}
                  <button
                    id="sidebar-dashboard-btn"
                    onClick={() => navigateTo('/dashboard')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-hidden cursor-pointer ${
                      currentPath === '/dashboard'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-brand-text-secondary hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <HeartPulse className="h-4.5 w-4.5" />
                    <span>{t.dashboard}</span>
                  </button>

                  <button
                    id="sidebar-patients-btn"
                    onClick={() => navigateTo('/patients')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-hidden cursor-pointer ${
                      currentPath === '/patients'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-brand-text-secondary hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <UserIcon className="h-4.5 w-4.5" />
                    <span>{t.patientManagement}</span>
                  </button>

                  <button
                    id="sidebar-emr-btn"
                    onClick={() => navigateTo('/emr-records')}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-semibold text-sm transition-all focus:outline-hidden cursor-pointer ${
                      currentPath === '/emr-records'
                        ? 'bg-[#F8FAFC] text-[#0F4C81] border-l-4 border-[#0F4C81]'
                        : 'text-[#6B7280] hover:bg-[#F8FAFC] hover:text-[#0F4C81]'
                    }`}
                  >
                    <Folder className="h-4.5 w-4.5" />
                    <span>{t.emrRecords}</span>
                  </button>
                </>
              )}
            </div>
            <div className="pt-4 border-t border-brand-border">
              <button
                id="sidebar-logout-btn"
                onClick={() => navigateTo('/')}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 hover:bg-red-50 transition-colors focus:outline-hidden font-semibold text-sm cursor-pointer"
              >
                <LogOut className="h-4.5 w-4.5" />
                <span>{t.logout}</span>
              </button>
            </div>
          </aside>

          {/* MAIN SCROLLABLE CONTENT */}
          <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-8 bg-[#F8FAFC]">

            {/* DOCTOR DASHBOARD ROUTE */}
            {currentPath === '/dashboard' && (
              <div id="doctor-dashboard-view" className="space-y-8 max-w-7xl mx-auto w-full animate-fade-in">

                {/* Welcome Header */}
                <div className="bg-white border border-brand-border rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs text-brand-text-secondary font-medium mb-1">
                      <span>{t.dashboard}</span>
                      <ChevronRight className="h-3 w-3" />
                      <span className="text-[#0F4C81]">{t.save}</span>
                    </div>
                    <h2 className="text-3xl font-bold text-[#1F2937]">{t.helloDoctor}</h2>
                    <p className="text-[#6B7280] mt-1">{t.welcomeDoctorText}</p>
                  </div>

                  {/* Quick Status Info Bar */}
                  <div className="flex items-center space-x-4 shrink-0 bg-[#F8FAFC] p-3.5 rounded-xl border border-brand-border">
                    <div className="h-2 w-2 rounded-full bg-[#38B000] animate-pulse"></div>
                    <div className="text-xs">
                      <p className="font-semibold text-[#1F2937]">{t.hospitalSystemConnected}</p>
                      <p className="text-[#6B7280]">{t.secureSessionActive}</p>
                    </div>
                  </div>
                </div>

                {/* Action Cards Container */}
                <div id="dashboard-actions-grid" className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Card One: New Consultation */}
                  <ActionCard
                    id="action-card-consultation"
                    icon={Mic}
                    title={t.newConsultation}
                    description={t.newConsultationDesc}
                    onClick={() => setIsConsultationExpanded(!isConsultationExpanded)}
                    isActive={isConsultationExpanded}
                  />

                  {/* Card Two: EMR Records */}
                  <ActionCard
                    id="action-card-emr"
                    icon={Folder}
                    title={t.emrRecords}
                    description={t.emrRecordsDesc}
                    onClick={() => navigateTo('/emr-records')}
                  />

                </div>

                {/* Consultation Drawer */}
                {isConsultationExpanded && (
                  <div
                    id="new-consultation-section"
                    className="bg-white border border-[#0F4C81] rounded-2xl p-6 sm:p-8 shadow-md space-y-6 transition-all duration-300"
                  >
                    
                    {/* Header */}
                    <div className="border-b border-brand-border pb-4 flex items-center justify-between">
                      <div>
                        <h2 className="font-display font-bold text-xl text-[#0F4C81]">
                          {t.consultationSessionHeader}
                        </h2>
                        <p className="text-xs text-brand-text-secondary mt-0.5">
                          {t.consultationSessionSubtitle}
                        </p>
                      </div>
                      <button
                        id="close-consultation-btn"
                        onClick={() => setIsConsultationExpanded(false)}
                        className="text-xs font-semibold text-brand-text-secondary hover:text-[#0F4C81] bg-[#F8FAFC] px-2.5 py-1.5 rounded-lg border border-brand-border transition-colors focus:outline-hidden cursor-pointer"
                      >
                        {t.minimizeSession}
                      </button>
                    </div>

                    {/* Consultation Body Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                      
                      {/* Left Side: Audio Recording Control */}
                      <div className="lg:col-span-5 border border-brand-border rounded-xl p-6 flex flex-col items-center justify-center text-center bg-[#F8FAFC]">
                        <span className="text-xs font-semibold text-[#0F4C81] uppercase tracking-wider mb-3 font-mono">
                          {t.recordConversationHeader}
                        </span>

                        {/* Patient Selection Dropdown */}
                        <div className="mb-4 w-full max-w-[240px] flex flex-col text-left">
                          <label htmlFor="patient-select" className="text-[10px] font-bold text-brand-text-secondary uppercase tracking-wider mb-1 text-center">
                            {t.activePatientAutoSave}
                          </label>
                          <select
                            id="patient-select"
                            value={selectedPatientId}
                            onChange={(e) => {
                              setSelectedPatientId(e.target.value);
                              setSaveStatus('idle');
                              setSaveStatusMessage('');
                            }}
                            disabled={isLiveListening || isLiveConnecting || isStopping || dbPatients.length === 0}
                            className="text-xs text-[#0F4C81] bg-white border border-brand-border rounded-md px-2 py-2 focus:outline-hidden w-full font-semibold shadow-xs cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed text-center transition-all focus:border-[#0F4C81]"
                          >
                            {dbPatients.length > 0 ? (
                              dbPatients.map((p) => (
                                <option key={p.patientId} value={p.patientId}>
                                  {p.firstName} {p.lastName} ({p.patientId})
                                </option>
                              ))
                            ) : (
                              <option value="" disabled>
                                {t.noRegisteredPatientsOption}
                              </option>
                            )}
                          </select>
                        </div>

                        {/* Microphone Circular Action Button */}
                        <div className="relative mt-2 mb-4">
                          <button
                            id="consultation-microphone-btn"
                            type="button"
                            onClick={toggleLiveCapture}
                            disabled={isStopping || recordingState === 'stopping'}
                            className={`h-16 w-16 rounded-full flex items-center justify-center border transition-all duration-300 ${
                              recordingState === 'stopping' || isStopping
                                ? "bg-red-400 text-white border-red-500 cursor-wait opacity-90 shadow-md"
                                : isLiveConnecting
                                  ? "bg-amber-500 text-white border-amber-600 animate-pulse cursor-pointer hover:bg-amber-600 opacity-90 shadow-md"
                                  : isLiveListening
                                    ? "bg-red-600 text-white border-red-700 hover:bg-red-700 shadow-lg scale-105 cursor-pointer"
                                    : "bg-[#0F4C81] text-white border-[#0F4C81]/20 hover:bg-[#0E3D68] cursor-pointer"
                            }`}
                            aria-label={
                              recordingState === 'stopping' || isStopping
                                ? t.processingFinalTranscript
                                : isLiveListening
                                  ? t.microphoneAriaStop
                                  : isLiveConnecting
                                    ? t.microphoneAriaStopConnecting
                                    : t.microphoneAriaStart
                            }
                          >
                            {recordingState === 'stopping' || isStopping ? (
                              <Loader2 className="h-6 w-6 text-white animate-spin" />
                            ) : isLiveConnecting ? (
                              <span className="h-4 w-4 bg-white rounded-xs animate-pulse"></span>
                            ) : isLiveListening ? (
                              <Square className="h-5 w-5 fill-current text-white" />
                            ) : (
                              <Mic className="h-7 w-7" />
                            )}
                          </button>
                          {/* Ring Pulse effect when live listening */}
                          {isLiveListening && (
                            <span className="absolute -inset-1.5 rounded-full border border-red-500 animate-ping opacity-45 pointer-events-none"></span>
                          )}
                        </div>

                        {/* Status Messages & Loading Indicator */}
                        {recordingState === 'stopping' || isStopping ? (
                          <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-lg animate-pulse my-1">
                            <Loader2 className="h-4 w-4 animate-spin text-amber-600 shrink-0" />
                            <span>{t.processingFinalTranscript}</span>
                          </div>
                        ) : (
                          <p className={`text-xs font-semibold ${isLiveListening ? 'text-red-600 animate-pulse' : isLiveConnecting ? 'text-amber-500 animate-pulse' : 'text-[#0F4C81]'}`}>
                            {isLiveListening ? t.stateLiveCapturing : isLiveConnecting ? t.stateConnecting : recordingState === 'completed' ? t.recordingCompleted : t.stateContinuousSpeech}
                          </p>
                        )}

                        <p className="text-[11px] text-brand-text-secondary max-w-xs mt-1 leading-relaxed">
                          {isLiveListening
                            ? t.tipLiveListening
                            : recordingState === 'stopping' || isStopping
                              ? t.processingFinalTranscriptWait
                              : isLiveConnecting
                                ? t.tipConnecting
                                : t.tipInitial}
                        </p>

                        {/* Real-time Recording Timer */}
                        {isLiveListening && (
                          <div className="flex flex-col items-center mt-3 space-y-1.5 animate-fade-in w-full max-w-[240px]">
                            <div className="inline-flex items-center space-x-1.5 bg-red-50 text-red-700 px-3 py-1 rounded-full border border-red-100 text-[10px] font-bold uppercase tracking-wider">
                              <span className="h-1.5 w-1.5 bg-red-600 rounded-full animate-ping"></span>
                              <span>
                                {t.recordingTimeLabel}
                                {recordingSeconds}s
                              </span>
                            </div>
                          </div>
                        )}

                        {liveError && (
                          <p id="live-error-msg" className="text-xs text-red-600 mt-2 font-medium max-w-xs leading-relaxed bg-red-50 p-2.5 rounded-lg border border-red-100">
                            {liveError}
                          </p>
                        )}

                        {/* Database Save Status Banner */}
                        {saveStatus !== 'idle' && (
                          <div
                            id="db-save-status-banner"
                            className={`text-xs mt-3 font-semibold max-w-xs leading-relaxed p-2.5 rounded-lg border w-full text-center ${
                              saveStatus === 'saving'
                                ? 'bg-blue-50 text-blue-700 border-blue-100 animate-pulse'
                                : saveStatus === 'success'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                  : 'bg-amber-50 text-amber-700 border-amber-100'
                            }`}
                          >
                            <span className="mr-1">💾</span>
                            {saveStatusMessage}
                          </div>
                        )}
                      </div>

                      {/* Divider Column */}
                      <div className="hidden lg:flex lg:col-span-1 items-center justify-center">
                        <span className="text-xs font-extrabold text-brand-text-secondary uppercase tracking-wider bg-[#F8FAFC] border border-brand-border px-2.5 py-1.5 rounded-full shadow-xs">
                          {t.orDivider}
                        </span>
                      </div>

                      {/* Mobile OR Divider */}
                      <div className="flex lg:hidden items-center justify-center py-2">
                        <div className="h-px bg-brand-border w-full flex-1"></div>
                        <span className="text-xs font-extrabold text-[#6B7280] px-3 uppercase">{t.orDivider}</span>
                        <div className="h-px bg-brand-border w-full flex-1"></div>
                      </div>

                      {/* Right Side: Prescription Form Textarea */}
                      <div className="lg:col-span-6 flex flex-col space-y-3">
                        <label
                          htmlFor="consultation-prescription-textarea"
                          className="text-xs font-semibold text-[#0F4C81] uppercase tracking-wider font-mono text-left"
                        >
                          {t.typePrescriptionLabel}
                        </label>

                        <textarea
                          id="consultation-prescription-textarea"
                          value={prescriptionText}
                          onChange={(e) => setPrescriptionText(e.target.value)}
                          placeholder={t.typePrescriptionPlaceholder}
                          className="w-full bg-white border border-brand-border rounded-xl p-4 text-sm text-[#1F2937] placeholder:text-gray-400 focus:outline-hidden focus:border-[#0F4C81] focus:ring-2 focus:ring-[#0F4C81]/15 transition-all duration-200 min-h-[160px] resize-y text-left"
                        ></textarea>

                        {/* Target Language Selector & Translation Button */}
                        <div className="flex flex-col items-center justify-center py-2 gap-2.5">
                          <div className="inline-flex items-center p-0.5 bg-[#F8FAFC] rounded-full border border-brand-border">
                            <button
                              id="target-lang-hi"
                              type="button"
                              onClick={() => setTargetTranslationLang('hi')}
                              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                                targetTranslationLang === 'hi'
                                  ? 'bg-[#0F4C81] text-white shadow-xs'
                                  : 'text-brand-text-secondary hover:text-[#0F4C81]'
                              }`}
                            >
                              {t.languageHindi}
                            </button>
                            <button
                              id="target-lang-ta"
                              type="button"
                              onClick={() => setTargetTranslationLang('ta')}
                              className={`px-3 py-1 text-xs font-semibold rounded-full transition-all cursor-pointer ${
                                targetTranslationLang === 'ta'
                                  ? 'bg-[#0F4C81] text-white shadow-xs'
                                  : 'text-brand-text-secondary hover:text-[#0F4C81]'
                              }`}
                            >
                              {t.languageTamil}
                            </button>
                          </div>

                          <PrimaryButton
                            id="translate-clinical-btn"
                            onClick={() => handleTranslate()}
                            disabled={isTranslating}
                            className="w-full sm:w-auto"
                          >
                            {isTranslating ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin mr-2" />
                                <span>{t.translatingStatus}</span>
                              </>
                            ) : (
                              <span>
                                🌐 {targetTranslationLang === 'hi' ? t.translateToHindiButton : t.translateToTamilButton}
                              </span>
                            )}
                          </PrimaryButton>
                          {translationError && (
                            <p id="translation-error-msg" className="text-xs text-red-600 mt-1 font-medium">
                              {translationError}
                            </p>
                          )}
                        </div>

                        {/* Hindi / Tamil Translation Textarea */}
                        <div className="flex flex-col space-y-2">
                          <label
                            htmlFor="consultation-translated-textarea"
                            className="text-xs font-semibold text-[#0F4C81] uppercase tracking-wider font-mono text-left"
                          >
                            {targetTranslationLang === 'hi' ? t.hindiTranslationLabel : t.tamilTranslationLabel}
                          </label>
                          <textarea
                            id="consultation-translated-textarea"
                            value={translatedNotes}
                            readOnly
                            placeholder={targetTranslationLang === 'hi' ? t.hindiTranslationPlaceholder : t.tamilTranslationPlaceholder}
                            dir="ltr"
                            className="w-full bg-[#F8FAFC] border border-brand-border rounded-xl p-4 text-sm text-[#1F2937] placeholder:text-gray-400 focus:outline-hidden min-h-[160px] resize-y text-left"
                          ></textarea>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <p className="text-[11px] text-brand-text-secondary font-medium">
                            {t.submittingNote}
                          </p>
                          <button
                            id="consultation-create-prescription-btn"
                            type="button"
                            onClick={handleCreatePrescription}
                            disabled={isCreatingPrescription}
                            className="px-5 py-2.5 bg-[#0F4C81] hover:bg-[#0c3c66] text-white font-semibold text-xs rounded-xl shadow-xs transition-all flex items-center space-x-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                            aria-label="Create Prescription"
                          >
                            {isCreatingPrescription ? (
                              <>
                                <Loader2 className="h-4 w-4 animate-spin text-white" />
                                <span>{t.generatingPrescription}</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="h-4 w-4 text-white" />
                                <span>{t.submitRecordButton}</span>
                              </>
                            )}
                          </button>
                        </div>

                        {prescriptionError && (
                          <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 font-medium text-left">
                            {prescriptionError}
                          </div>
                        )}

                        {generatedPrescription && (
                          <div className="pt-4 border-t border-brand-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-blue-50/70 p-4 rounded-xl border border-blue-100 text-left">
                            <div className="flex items-center gap-3">
                              <div className="p-2.5 bg-[#0F4C81] text-white rounded-xl shadow-xs shrink-0" style={{ backgroundColor: '#0f4c81' }}>
                                <Sparkles className="h-5 w-5 text-amber-300" />
                              </div>
                              <div>
                                <h4 className="text-xs font-bold text-[#0F4C81]">
                                  {t.digitalPrescriptionReady}
                                </h4>
                                <p className="text-[11px] text-brand-text-secondary font-medium">
                                  {t.digitalPrescriptionReadyDesc(generatedPrescription.patientDetails.patientName)}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setIsPrescriptionModalOpen(true)}
                              className="px-4 py-2 bg-[#0F4C81] hover:bg-[#0c3c66] text-white text-xs font-semibold rounded-xl shadow-xs transition-all flex items-center gap-2 cursor-pointer shrink-0"
                              style={{ backgroundColor: '#0f4c81' }}
                            >
                              <Eye className="h-4 w-4" />
                              <span>{t.viewPrescriptionPopup}</span>
                            </button>
                          </div>
                        )}
                      </div>

                    </div>

                  </div>
                )}

                {/* Quick Stats Panel for Doctors */}
                <div className="pt-6 border-t border-brand-border">
                  <h3 className="text-xs font-semibold text-brand-text-secondary uppercase tracking-wider mb-4 text-left">
                    {t.deptSummaryHeader}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-4 border border-brand-border rounded-xl shadow-xs text-left">
                      <span className="text-xs text-brand-text-secondary block">{t.todaysVisitsLabel}</span>
                      <span className="text-xl font-bold text-[#1F2937]">{t.todaysVisitsValue}</span>
                    </div>
                    <div className="bg-white p-4 border border-brand-border rounded-xl shadow-xs text-left">
                      <span className="text-xs text-brand-text-secondary block">{t.consultationsFiledLabel}</span>
                      <span className="text-xl font-bold text-[#1F2937]">{t.consultationsFiledValue}</span>
                    </div>
                    <div className="bg-white p-4 border border-brand-border rounded-xl shadow-xs text-left">
                      <span className="text-xs text-brand-text-secondary block">{t.avgSessionTimeLabel}</span>
                      <span className="text-xl font-bold text-[#1F2937]">{t.avgSessionTimeValue}</span>
                    </div>
                    <div className="bg-white p-4 border border-brand-border rounded-xl shadow-xs text-left">
                      <span className="text-xs text-brand-text-secondary block">{t.pendingLabApprovalsLabel}</span>
                      <span className="text-xl font-bold text-[#1F2937]">{t.pendingLabApprovalsValue}</span>
                    </div>
                  </div>
                </div>

              </div>
            )}

            {/* EMR RECORDS VIEW */}
            {currentPath === '/emr-records' && (
              <div id="emr-records-view" className="space-y-6 max-w-7xl mx-auto w-full animate-fade-in">

                {/* Header Action Row */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    {/* Back Link */}
                    <button
                      id="emr-back-link"
                      onClick={() => navigateTo('/dashboard')}
                      className="inline-flex items-center space-x-1 text-xs font-semibold text-brand-secondary hover:text-[#0F4C81] transition-colors focus:outline-hidden mb-2 cursor-pointer"
                      aria-label="Back to dashboard"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>{t.backToDashboard}</span>
                    </button>

                    <SectionTitle
                      id="emr-title"
                      title={t.emrTitleText}
                      subtitle={t.emrSubtitleText}
                    />
                  </div>

                  {/* Quick Action Buttons */}
                  <div className="flex items-center space-x-2 shrink-0">
                    <SecondaryButton
                      id="emr-quick-new-btn"
                      onClick={() => {
                        navigateTo('/dashboard');
                        setIsConsultationExpanded(true);
                      }}
                      className="px-3 py-2 text-xs"
                    >
                      <Mic className="h-3.5 w-3.5" />
                      <span>{t.newConsultation}</span>
                    </SecondaryButton>
                  </div>
                </div>

                {/* Patient Record Table Component */}
                <PatientTable id="main-patient-records-table" />

                {/* Real-time Database Logs */}
                <DatabaseAuditLogs />

              </div>
            )}

            {/* PATIENT MANAGEMENT ROUTE */}
            {currentPath === '/patients' && (
              <PatientManagement
                onStartConsultation={(patientId) => {
                  setSelectedPatientId(patientId);
                  setIsConsultationExpanded(true);
                  navigateTo('/dashboard');
                }}
              />
            )}

            {/* DIGITAL PRESCRIPTION POPUP MODAL */}
            {isPrescriptionModalOpen && generatedPrescription && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-xs animate-fade-in print:p-0 print:bg-white print:static">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-scale-up print:max-h-none print:shadow-none print:border-0 print:rounded-none">
                  
                  {/* Sticky Modal Header */}
                  <div className="bg-[#0F4C81] text-white px-6 py-4 flex items-center justify-between border-b border-[#0F4C81]/20 shrink-0 print:hidden text-left">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/10 rounded-xl text-amber-300">
                        <Sparkles className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold tracking-tight">
                          {t.digitalClinicalPrescriptionTitle}
                        </h3>
                        <p className="text-[11px] text-blue-100 font-medium">
                          {generatedPrescription.patientDetails.patientName} &bull; {generatedPrescription.patientDetails.patientId} &bull; {generatedPrescription.patientDetails.date}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsPrescriptionModalOpen(false)}
                      className="p-1.5 hover:bg-white/10 rounded-lg transition-colors text-white/80 hover:text-white cursor-pointer"
                      aria-label="Close"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Scrollable Modal Body */}
                  <div className="p-4 sm:p-6 overflow-y-auto flex-1 bg-slate-50">
                    <PrescriptionCardView
                      prescription={generatedPrescription}
                      onSavedToEmr={() => {
                        console.log("Prescription saved to EMR DB from modal.");
                      }}
                    />
                  </div>

                  {/* Sticky Modal Footer */}
                  <div className="bg-white px-6 py-3.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0 print:hidden text-left">
                    <div className="text-xs text-slate-500 font-medium">
                      {t.prescriptionModalFooterHint}
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsPrescriptionModalOpen(false)}
                      className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
                    >
                      {t.closePopup}
                    </button>
                  </div>

                </div>
              </div>
            )}

            {/* PATIENT PORTAL ROUTE VIEWS */}
            {currentPath === '/patient-dashboard' && (
              <PatientDashboardView onNavigate={navigateTo} />
            )}

            {currentPath === '/patient-history' && (
              <PatientHistoryView />
            )}

            {currentPath === '/patient-prescriptions' && (
              <PatientPrescriptionsView />
            )}

            {currentPath === '/patient-appointments' && (
              <PatientAppointmentsView />
            )}

            {currentPath === '/patient-notifications' && (
              <PatientNotificationsView />
            )}

            {currentPath === '/patient-profile' && (
              <PatientProfileView />
            )}

          </main>
        </div>
      </PageContainer>
    );
  }

  return (
    <PageContainer id="clinora-ai-root" className="min-h-screen bg-[#F8FAFC]">

      {/* LANDING PAGE ROUTE (/) */}
      {currentPath === '/' && (
        <div id="landing-page-view" className="relative flex-1 flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 py-12 md:py-20 max-w-5xl mx-auto w-full">

          {/* Elegant Floating Multilingual Language Switcher */}
          <div className="absolute top-4 right-4 md:top-6 md:right-6 z-50">
            <div className="inline-flex items-center p-0.5 bg-white shadow-xs rounded-full border border-brand-border">
              <button
                id="landing-lang-en"
                type="button"
                onClick={() => handleLandingLanguageChange('en')}
                className={`px-3 py-1 text-[11px] md:text-xs font-semibold rounded-full transition-all duration-300 cursor-pointer ${
                  language === 'en'
                    ? 'bg-brand-primary text-white shadow-xs scale-100'
                    : 'text-brand-text-secondary hover:text-brand-primary hover:bg-brand-primary/5'
                }`}
              >
                English
              </button>
              <button
                id="landing-lang-hi"
                type="button"
                onClick={() => handleLandingLanguageChange('hi')}
                className={`px-3 py-1 text-[11px] md:text-xs font-semibold rounded-full transition-all duration-300 cursor-pointer font-sans ${
                  language === 'hi'
                    ? 'bg-brand-primary text-white shadow-xs scale-100'
                    : 'text-brand-text-secondary hover:text-brand-primary hover:bg-brand-primary/5'
                }`}
              >
                हिन्दी
              </button>
              <button
                id="landing-lang-ta"
                type="button"
                onClick={() => handleLandingLanguageChange('ta')}
                className={`px-3 py-1 text-[11px] md:text-xs font-semibold rounded-full transition-all duration-300 cursor-pointer font-sans ${
                  language === 'ta'
                    ? 'bg-brand-primary text-white shadow-xs scale-100'
                    : 'text-brand-text-secondary hover:text-brand-primary hover:bg-brand-primary/5'
                }`}
              >
                தமிழ்
              </button>
            </div>
          </div>

          {/* Buttery-Smooth Cross-Fade Transition Wrapper */}
          <div className={`w-full flex flex-col items-center transition-all duration-300 ease-in-out ${
            landingFadeState === 'fading' ? 'opacity-0 scale-98 translate-y-1' : 'opacity-100 scale-100 translate-y-0'
          }`}>

            {/* Logo Badge */}
            <div className="flex items-center space-x-2 bg-brand-primary/5 px-4 py-2 rounded-full border border-brand-primary/10 mb-8">
              <HeartPulse className="h-5 w-5 text-brand-primary" />
              <span className="text-xs font-semibold text-brand-primary uppercase tracking-wider">
                {t.clinicalPlatform}
              </span>
            </div>

            {/* Title & Tagline */}
            <div className="text-center space-y-4 max-w-3xl mb-12">
              <h1 id="landing-main-title" className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl text-brand-primary tracking-tight leading-none">
                {t.brandName}
              </h1>
              <p id="landing-main-tagline" className="font-display font-medium text-xl sm:text-2xl md:text-3xl text-brand-secondary tracking-normal">
                {t.appDescription}
              </p>
              <p className="text-sm sm:text-base text-brand-text-secondary max-w-lg mx-auto font-sans leading-relaxed">
                {t.landingDescription}
              </p>
            </div>

            {/* Statistics Grid */}
            <div id="landing-stats-grid" className="grid grid-cols-3 gap-4 sm:gap-6 w-full max-w-2xl mb-14">
              <StatCard id="stat-doctors" value="21" label={t.doctors} />
              <StatCard id="stat-hospitals" value="85+" label={t.hospitals} />
              <StatCard id="stat-patients" value="100+" label={t.patients} />
            </div>

            {/* Action Buttons */}
            <div id="landing-buttons-row" className="flex flex-row items-center justify-center space-x-6 w-full max-w-md px-4">
              <PrimaryButton
                id="landing-login-btn"
                onClick={() => {
                  setAuthMode('login');
                  navigateTo('/login');
                }}
                className="w-full py-3.5 rounded-xl shadow-xs text-base"
                aria-label="Navigate to Login Page"
              >
                {t.signIn}
              </PrimaryButton>
              <SecondaryButton
                id="landing-signup-btn"
                onClick={() => {
                  setAuthMode('register');
                  navigateTo('/signup');
                }}
                className="w-full py-3.5 rounded-xl text-base"
                aria-label="Navigate to Patient Registration Page"
              >
                {t.signup}
              </SecondaryButton>
            </div>

            {/* Footer Branding */}
            <div className="mt-20 text-center text-xs text-brand-text-secondary font-medium tracking-wide">
              <p>{t.landingFooter}</p>
            </div>
          </div>
        </div>
      )}

      {/* LOGIN & SIGNUP PAGE ROUTE (/login & /signup) */}
      {(currentPath === '/login' || currentPath === '/signup') && (
        <div id="login-page-view" className="relative flex-1 flex flex-col justify-center items-center px-4 sm:px-6 py-10 md:py-16 animate-fade-in">
          {/* Floating Multilingual Switcher */}
          <div className="absolute top-4 right-4 md:top-6 md:right-6 z-50">
            <div className="inline-flex items-center p-0.5 bg-white shadow-xs rounded-full border border-brand-border">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-[11px] md:text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                  language === 'en'
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-brand-text-secondary hover:text-brand-primary hover:bg-brand-primary/5'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => setLanguage('hi')}
                className={`px-3 py-1 text-[11px] md:text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer font-sans ${
                  language === 'hi'
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-brand-text-secondary hover:text-brand-primary hover:bg-brand-primary/5'
                }`}
              >
                हिन्दी
              </button>
              <button
                type="button"
                onClick={() => setLanguage('ta')}
                className={`px-3 py-1 text-[11px] md:text-xs font-semibold rounded-full transition-all duration-200 cursor-pointer font-sans ${
                  language === 'ta'
                    ? 'bg-brand-primary text-white shadow-xs'
                    : 'text-brand-text-secondary hover:text-brand-primary hover:bg-brand-primary/5'
                }`}
              >
                தமிழ்
              </button>
            </div>
          </div>

          <div className="w-full max-w-md bg-brand-card border border-brand-border rounded-2xl p-6 sm:p-8 shadow-lg text-left">

            {/* Header / Brand */}
            <div className="text-center space-y-1.5 mb-6">
              <button
                id="login-logo-back-btn"
                onClick={() => navigateTo('/')}
                className="inline-flex items-center space-x-2 text-brand-primary group focus:outline-hidden mb-1 font-display"
                aria-label="Back to landing"
              >
                <div className="bg-brand-primary/10 p-2 rounded-lg text-brand-primary">
                  <HeartPulse className="h-5 w-5" />
                </div>
                <span className="font-display font-bold text-xl tracking-tight">{t.brandName}</span>
              </button>
              <h2 className="font-display font-bold text-xl text-brand-text-primary">
                {authMode === 'login' ? t.loginPortalHeader : t.patientPortalRegistrationHeader}
              </h2>
              <p className="text-xs text-brand-text-secondary font-medium">
                {authMode === 'login' ? t.authorizedPersonnelOnly : t.patientPortalRegistrationSubtitle}
              </p>
            </div>

            {/* Mode Switcher Tabs */}
            <div className="grid grid-cols-2 gap-1.5 bg-[#F8FAFC] p-1 rounded-xl border border-brand-border mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setLoginError('');
                  navigateTo('/login');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-[#0F4C81] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F4C81]'
                }`}
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{t.signIn}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAuthMode('register');
                  setRegError('');
                  setRegSuccess('');
                  navigateTo('/signup');
                }}
                className={`py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-[#0F4C81] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#0F4C81]'
                }`}
              >
                <UserPlus className="h-3.5 w-3.5" />
                <span>{t.newPatientSignUpTab}</span>
              </button>
            </div>

            {/* MODE 1: LOGIN FORM */}
            {authMode === 'login' ? (
              <form id="login-auth-form" onSubmit={handleLoginSubmit} className="space-y-4">

                {/* Role Selection Tabs */}
                <div className="space-y-1.5">
                  <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center">
                    {t.loginAsLabel}
                  </label>
                  <div className="grid grid-cols-2 gap-2 bg-[#F8FAFC] p-1 rounded-lg border border-brand-border">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRole('doctor');
                        setLoginName('Harini');
                        setLoginEmail('doctor@clinora.ai');
                        setLoginPassword('123456');
                        setLoginError('');
                      }}
                      className={`py-2 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        selectedRole === 'doctor'
                          ? 'bg-white text-[#0F4C81] border border-brand-border shadow-xs'
                          : 'text-slate-500 hover:text-[#0F4C81]'
                      }`}
                    >
                      <Stethoscope className="h-3.5 w-3.5" />
                      <span>{t.roleDoctor}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedRole('patient');
                        setLoginName('Harini');
                        setLoginEmail('harini@clinora.ai');
                        setLoginPassword('123456');
                        setLoginError('');
                      }}
                      className={`py-2 rounded-md text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                        selectedRole === 'patient'
                          ? 'bg-white text-[#0F4C81] border border-brand-border shadow-xs'
                          : 'text-slate-500 hover:text-[#0F4C81]'
                      }`}
                    >
                      <UserIcon className="h-3.5 w-3.5" />
                      <span>{t.rolePatient}</span>
                    </button>
                  </div>
                </div>

                {selectedRole === 'doctor' ? (
                  <>
                    <InputField
                      id="login-name-input"
                      label={t.fullNameLabel}
                      type="text"
                      value={loginName}
                      onChange={(e) => setLoginName(e.target.value)}
                      placeholder={t.fullNamePlaceholder}
                      required
                      autoComplete="name"
                    />

                    <InputField
                      id="login-email-input"
                      label={t.emailLabel}
                      type="email"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      required
                      autoComplete="email"
                    />
                  </>
                ) : (
                  <>
                    <InputField
                      id="login-patient-id-input"
                      label={t.patientIdentifierLabel}
                      type="text"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      placeholder={t.patientIdentifierPlaceholder}
                      required
                      autoComplete="username"
                    />

                    <InputField
                      id="login-patient-name-input"
                      label={t.fullNameLabel}
                      type="text"
                      value={loginName}
                      onChange={(e) => setLoginName(e.target.value)}
                      placeholder={t.fullNamePlaceholder}
                      required
                      autoComplete="name"
                    />
                  </>
                )}

                <InputField
                  id="login-password-input"
                  label={t.passwordLabel}
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder={t.passwordPlaceholder}
                  required
                  autoComplete="current-password"
                />

                {/* Error Message Display */}
                {loginError && (
                  <div id="login-error-alert" className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2 text-red-700 text-xs font-semibold">
                    <span className="shrink-0">⚠️</span>
                    <span>{loginError === "Invalid Email or Password" ? t.invalidCredentials : loginError}</span>
                  </div>
                )}

                {/* Access Button */}
                <PrimaryButton
                  id="login-submit-btn"
                  type="submit"
                  className="w-full py-3.5 rounded-xl font-bold tracking-wide shadow-md mt-4"
                  aria-label="Authenticate credentials"
                >
                  <ShieldCheck className="h-4 w-4" />
                  <span>{t.accessSystemButton}</span>
                </PrimaryButton>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('register');
                      setRegError('');
                      setRegSuccess('');
                      navigateTo('/signup');
                    }}
                    className="text-xs text-[#0F4C81] hover:underline font-semibold cursor-pointer"
                  >
                    {t.newPatientPrompt}
                  </button>
                </div>
              </form>
            ) : (
              /* MODE 2: PATIENT REGISTRATION / PORTAL ACTIVATION FORM */
              <form id="register-auth-form" onSubmit={handleRegisterSubmit} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#1F2937] uppercase tracking-wider mb-1">
                    {t.regPatientIdLabel}
                  </label>
                  <input
                    id="register-patient-id-input"
                    type="text"
                    value={regPatientId}
                    onChange={(e) => setRegPatientId(e.target.value)}
                    placeholder="e.g. PID-2026-001"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-brand-border focus:border-[#0F4C81] focus:ring-1 focus:ring-[#0F4C81] outline-hidden text-xs bg-[#F8FAFC]"
                  />
                  <span className="text-[10px] text-brand-text-secondary block mt-1">
                    {t.regPatientIdHint}
                  </span>
                </div>

                <InputField
                  id="register-fullname-input"
                  label={t.regPatientFullNameLabel}
                  type="text"
                  value={regFullName}
                  onChange={(e) => setRegFullName(e.target.value)}
                  placeholder="e.g. Harini Al-Mansoor"
                  required
                  autoComplete="name"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InputField
                    id="register-email-input"
                    label={t.emailLabel}
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="e.g. harini@clinora.ai"
                    required
                    autoComplete="email"
                  />

                  <InputField
                    id="register-phone-input"
                    label={t.regPhoneLabel}
                    type="tel"
                    value={regPhone}
                    onChange={(e) => setRegPhone(e.target.value)}
                    placeholder="e.g. +91 98401 23456"
                    required
                    autoComplete="tel"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InputField
                    id="register-password-input"
                    label={t.regCreatePasswordLabel}
                    type="password"
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="••••••"
                    required
                    autoComplete="new-password"
                  />

                  <InputField
                    id="register-confirm-password-input"
                    label={t.regConfirmPasswordLabel}
                    type="password"
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="••••••"
                    required
                    autoComplete="new-password"
                  />
                </div>

                {regError && (
                  <div id="register-error-alert" className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2 text-red-700 text-xs font-semibold">
                    <span className="shrink-0">⚠️</span>
                    <span>{regError}</span>
                  </div>
                )}

                {regSuccess && (
                  <div id="register-success-alert" className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg flex items-start space-x-2 text-emerald-700 text-xs font-semibold">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                    <span>{regSuccess}</span>
                  </div>
                )}

                <PrimaryButton
                  id="register-submit-btn"
                  type="submit"
                  disabled={isRegistering}
                  className="w-full py-3.5 rounded-xl font-bold tracking-wide shadow-md mt-4 cursor-pointer"
                  aria-label="Create patient portal account"
                >
                  {isRegistering ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      <span>{t.regActivatingAccount}</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-4 w-4" />
                      <span>{t.regCreateActivateButton}</span>
                    </>
                  )}
                </PrimaryButton>

                <div className="pt-2 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode('login');
                      setLoginError('');
                      navigateTo('/login');
                    }}
                    className="text-xs text-[#0F4C81] hover:underline font-semibold cursor-pointer"
                  >
                    {t.regExistingAccountPrompt}
                  </button>
                </div>
              </form>
            )}

          </div>

          <button
            id="login-back-to-home-link"
            onClick={() => navigateTo('/')}
            className="mt-6 text-sm text-brand-text-secondary hover:text-brand-primary transition-colors flex items-center space-x-1.5 focus:outline-hidden cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.returnToHomepage}</span>
          </button>
        </div>
      )}

    </PageContainer>
  );
}
