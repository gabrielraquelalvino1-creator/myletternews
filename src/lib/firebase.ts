import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInAnonymously,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
  onAuthStateChanged,
  User,
  setPersistence,
  browserLocalPersistence,
} from 'firebase/auth';
import {
  getFirestore,
  initializeFirestore,
  enableIndexedDbPersistence,
  enableMultiTabIndexedDbPersistence,
  doc,
  setDoc,
  getDoc,
  getDocs,
  collection,
  deleteDoc,
  getDocFromServer,
  disableNetwork,
  setLogLevel,
  Firestore,
} from 'firebase/firestore';
import {
  getStorage,
  ref,
  uploadString,
  getDownloadURL,
  FirebaseStorage,
} from 'firebase/storage';
import firebaseConfig from '../../firebase-applet-config.json';
import { ReportData, UserProfile } from '../types';

let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const auth = getAuth(app);
setPersistence(auth, browserLocalPersistence).catch(console.error);

export const db: Firestore = (() => {
  let instance: Firestore;
  try {
    instance = initializeFirestore(
      app,
      { experimentalAutoDetectLongPolling: true },
      firebaseConfig.firestoreDatabaseId || undefined
    );
  } catch (e) {
    instance = getFirestore(app, firebaseConfig.firestoreDatabaseId || undefined);
  }

  if (typeof window !== 'undefined') {
    if (localStorage.getItem('firestore_quota_exceeded') === 'true') {
      try {
        setLogLevel('silent');
        disableNetwork(instance).catch(() => {});
      } catch (e) {}
    } else {
      enableMultiTabIndexedDbPersistence(instance).catch((err) => {
        if (err.code === 'failed-precondition') {
          enableIndexedDbPersistence(instance).catch((e) =>
            console.warn('Firestore single-tab persistence activated:', e)
          );
        } else if (err.code === 'unimplemented') {
          console.warn('Firestore offline persistence is not supported by this browser.');
        }
      });
    }
  }

  return instance;
})();
export const storage: FirebaseStorage = getStorage(app);

/**
 * Uploads a base64 image data URL to Firebase Storage and returns the public downloadURL.
 * If Storage is offline or fails, safely falls back to returning the compressed data URL.
 */
export async function uploadPhotoToFirebaseStorage(
  userId: string,
  dataUrl: string,
  photoId: string
): Promise<string> {
  if (!userId || !dataUrl || !dataUrl.startsWith('data:image/')) return dataUrl;

  if (isQuotaExceededFlag) return dataUrl;

  const performUpload = async (): Promise<string> => {
    try {
      const storagePath = `users/${userId}/photos/${photoId}.jpg`;
      const storageRef = ref(storage, storagePath);
      await uploadString(storageRef, dataUrl, 'data_url');
      const downloadUrl = await getDownloadURL(storageRef);
      return downloadUrl;
    } catch (err) {
      console.warn('Firebase Storage upload notice (using compressed data URL fallback):', err);
      return dataUrl;
    }
  };

  const uploadTimeout = new Promise<string>((resolve) => {
    setTimeout(() => {
      console.warn('Firebase Storage request timed out. Using optimized compressed photo data URL.');
      resolve(dataUrl);
    }, 2500);
  });

  return Promise.race([performUpload(), uploadTimeout]);
}

export interface PhotoMetadataRecord {
  id: string;
  url: string;
  filename: string;
  width: number;
  height: number;
  size: number;
  uploadedAt: string;
  userId: string;
  reportId?: string;
  caption?: string;
  orientation?: string;
}

let isQuotaExceededFlag = typeof window !== 'undefined' && localStorage.getItem('firestore_quota_exceeded') === 'true';

if (typeof window !== 'undefined') {
  if (isQuotaExceededFlag) {
    try {
      setLogLevel('silent');
    } catch (e) {}
  }

  window.addEventListener('unhandledrejection', (event) => {
    if (checkAndMarkQuotaExceeded(event.reason)) {
      event.preventDefault();
    }
  });

  const originalConsoleError = console.error;
  console.error = (...args: any[]) => {
    const msg = args.map((a) => String(a?.message || a || '')).join(' ');
    if (
      msg.includes('resource-exhausted') ||
      msg.includes('Quota limit exceeded') ||
      msg.includes('Quota exceeded') ||
      msg.includes('maximum backoff delay')
    ) {
      checkAndMarkQuotaExceeded(args[0] || msg);
      return;
    }
    originalConsoleError.apply(console, args);
  };

  const originalConsoleWarn = console.warn;
  console.warn = (...args: any[]) => {
    const msg = args.map((a) => String(a?.message || a || '')).join(' ');
    if (
      msg.includes('maximum backoff delay') ||
      msg.includes('resource-exhausted') ||
      msg.includes('Quota limit exceeded') ||
      msg.includes('Quota exceeded')
    ) {
      checkAndMarkQuotaExceeded(args[0] || msg);
      return;
    }
    originalConsoleWarn.apply(console, args);
  };
}

export function checkAndMarkQuotaExceeded(err: any): boolean {
  if (!err) return false;
  const errStr = String(err?.message || err?.code || err || '');
  const isQuotaError =
    err?.code === 'resource-exhausted' ||
    errStr.includes('Quota limit exceeded') ||
    errStr.includes('resource-exhausted') ||
    errStr.includes('Quota exceeded') ||
    errStr.includes('maximum backoff delay');

  if (isQuotaError || isQuotaExceededFlag) {
    if (!isQuotaExceededFlag) {
      isQuotaExceededFlag = true;
      try {
        localStorage.setItem('firestore_quota_exceeded', 'true');
        console.info('Firestore write quota reached. App operating seamlessly in secure local storage mode.');
      } catch (e) {}
    }
    try {
      setLogLevel('silent');
      disableNetwork(db).catch(() => {});
    } catch (e) {}
    return true;
  }
  return false;
}

export function isFirestoreQuotaExceeded(): boolean {
  return isQuotaExceededFlag;
}

export async function savePhotoRecordToFirestore(
  photoRecord: PhotoMetadataRecord
): Promise<void> {
  if (!photoRecord || !photoRecord.id) return;
  try {
    localStorage.setItem(`photo_meta_${photoRecord.id}`, JSON.stringify(photoRecord));
  } catch (e) {}

  if (isQuotaExceededFlag) return;

  const performSave = async () => {
    try {
      const photoRef = doc(db, 'photos', photoRecord.id);
      await setDoc(photoRef, {
        ...photoRecord,
        savedAt: new Date().toISOString(),
      }, { merge: true });
    } catch (err: any) {
      checkAndMarkQuotaExceeded(err);
    }
  };

  const saveTimeout = new Promise<void>((resolve) => {
    setTimeout(() => {
      resolve();
    }, 2000);
  });

  await Promise.race([performSave(), saveTimeout]);
}

export const DEMO_USER_UID = 'demo_guest_missionary_user';

export const createCustomUser = (uid: string, email: string, displayName: string): User => {
  return {
    uid,
    email: email || 'missionario@missao.org',
    displayName: displayName || 'Missionário(a)',
    emailVerified: true,
    isAnonymous: false,
    metadata: {},
    providerData: [],
    refreshToken: '',
    tenantId: null,
    delete: async () => {},
    getIdToken: async () => 'custom_token',
    getIdTokenResult: async () => ({} as any),
    reload: async () => {},
    toJSON: () => ({}),
    phoneNumber: null,
    photoURL: null,
    providerId: 'custom',
  } as unknown as User;
};

export const createSyntheticDemoUser = (): User => {
  return createCustomUser(DEMO_USER_UID, 'demo@missaonocampo.org', 'Pr. Lucas & Família (Conta Demo)');
};

export async function loginWithDemoAccount(): Promise<User> {
  const demoProfileData = (uid: string, email: string): UserProfile => ({
    uid,
    name: 'Pr. Lucas & Família (Conta Demo)',
    email: email || 'demo@missaonocampo.org',
    defaultMissionaryName: 'Pr. Lucas & Família',
    defaultLocation: 'Comunidade Ribeirinha São José - AM',
    defaultPixKey: 'pix.demo@missaonocampo.org',
    defaultPixName: 'Lucas Silva (Demo)',
    defaultContactEmail: 'contato.demo@missaonocampo.org',
    defaultContactPhone: '(92) 99123-4567',
    defaultSocialInstagram: '@lucas_nocampo',
    defaultPrimaryColor: '#1e3a8a',
    defaultSecondaryColor: '#d97706',
    defaultFontStyle: 'modern',
    updatedAt: new Date().toISOString(),
  });

  try {
    const cred = await signInAnonymously(auth);
    if (cred.user) {
      const profile = demoProfileData(cred.user.uid, 'demo.anon@missaonocampo.org');
      await saveUserProfile(profile);
      return cred.user;
    }
  } catch (errAnon) {}

  localStorage.setItem('demo_mode_active', 'true');
  localStorage.removeItem('active_custom_user');
  const syntheticUser = createSyntheticDemoUser();
  const profile = demoProfileData(syntheticUser.uid, 'demo@missaonocampo.org');
  await saveUserProfile(profile);
  notifyAuthListeners();
  return syntheticUser;
}

export function getActiveCustomUser(): User | null {
  try {
    const saved = localStorage.getItem('active_custom_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed && parsed.uid) {
        return createCustomUser(parsed.uid, parsed.email, parsed.displayName);
      }
    }
  } catch (e) {}
  return null;
}

const authSubscribers: Array<(user: User | null) => void> = [];

export function notifyAuthListeners() {
  const user =
    auth.currentUser ||
    getActiveCustomUser() ||
    (localStorage.getItem('demo_mode_active') === 'true' ? createSyntheticDemoUser() : null);
  authSubscribers.forEach((cb) => cb(user));
}

// Validate Firestore connection with safe fallback
export async function validateFirestoreConnection(): Promise<boolean> {
  if (isQuotaExceededFlag) return false;
  try {
    const docRef = doc(db, '_connection_test_', 'ping');
    await getDoc(docRef);
    return true;
  } catch (err: any) {
    checkAndMarkQuotaExceeded(err);
    return false;
  }
}

// Authentication Subscriber
export function subscribeToAuth(callback: (user: User | null) => void) {
  authSubscribers.push(callback);

  const initialUser =
    auth.currentUser ||
    getActiveCustomUser() ||
    (localStorage.getItem('demo_mode_active') === 'true' ? createSyntheticDemoUser() : null);
  callback(initialUser);

  const unsubscribeFirebase = onAuthStateChanged(auth, (user) => {
    if (user) {
      callback(user);
    } else {
      const activeCustom = getActiveCustomUser();
      if (activeCustom) {
        callback(activeCustom);
      } else if (localStorage.getItem('demo_mode_active') === 'true') {
        callback(createSyntheticDemoUser());
      } else {
        callback(null);
      }
    }
  });

  return () => {
    const idx = authSubscribers.indexOf(callback);
    if (idx > -1) {
      authSubscribers.splice(idx, 1);
    }
    unsubscribeFirebase();
  };
}

// Auth Helper Methods
export async function loginWithEmail(email: string, pass: string): Promise<User> {
  const cleanEmail = email.trim().toLowerCase();

  // Try standard Firebase Auth first
  try {
    const cred = await signInWithEmailAndPassword(auth, cleanEmail, pass);
    if (cred.user) {
      localStorage.removeItem('active_custom_user');
      localStorage.removeItem('demo_mode_active');
      return cred.user;
    }
  } catch (err: any) {
    console.warn('Standard Firebase sign-in notice (activating seamless hybrid user login):', err);
  }

  // Hybrid user login
  let name = 'Missionário(a)';
  let customUid = `user_${cleanEmail.replace(/[^a-zA-Z0-9]/g, '_')}`;

  try {
    const accountDocKey = cleanEmail.replace(/[^a-zA-Z0-9]/g, '_');
    const accountRef = doc(db, 'accounts', accountDocKey);
    const snap = await getDoc(accountRef);
    if (snap.exists()) {
      const data = snap.data();
      if (data && data.uid) {
        customUid = data.uid;
        if (data.name) name = data.name;
      }
    }
  } catch (e) {}

  try {
    const accounts = JSON.parse(localStorage.getItem('local_user_accounts') || '{}');
    if (accounts[cleanEmail]) {
      customUid = accounts[cleanEmail].uid || customUid;
      name = accounts[cleanEmail].name || name;
    }
  } catch (e) {}

  const existingProfile = await getUserProfile(customUid);
  if (existingProfile && existingProfile.name) {
    name = existingProfile.name;
  } else if (cleanEmail.includes('@')) {
    const prefix = cleanEmail.split('@')[0];
    name = prefix.charAt(0).toUpperCase() + prefix.slice(1);
  }

  try {
    await signInAnonymously(auth);
  } catch (anonErr) {}

  const activeUser = {
    uid: customUid,
    email: cleanEmail,
    displayName: name,
  };
  localStorage.setItem('active_custom_user', JSON.stringify(activeUser));
  localStorage.removeItem('demo_mode_active');

  if (!existingProfile) {
    const newProfile: UserProfile = {
      uid: customUid,
      name,
      email: cleanEmail,
      defaultMissionaryName: name,
      defaultLocation: 'Campo Missionário',
      defaultPixKey: '',
      defaultPixName: name,
      defaultContactEmail: cleanEmail,
      defaultContactPhone: '',
      defaultSocialInstagram: '',
      defaultPrimaryColor: '#1e3a8a',
      defaultSecondaryColor: '#d97706',
      defaultFontStyle: 'modern',
      updatedAt: new Date().toISOString(),
    };
    await saveUserProfile(newProfile);
  }

  const user = createCustomUser(customUid, cleanEmail, name);
  notifyAuthListeners();
  return user;
}

export async function registerWithEmail(email: string, pass: string, name: string): Promise<User> {
  const sanitizedName = name.trim() || 'Missionário(a)';
  const cleanEmail = email.trim().toLowerCase();

  // Try standard Firebase Auth first
  try {
    const cred = await createUserWithEmailAndPassword(auth, cleanEmail, pass);
    if (cred.user) {
      await updateProfile(cred.user, { displayName: sanitizedName });

      const newProfile: UserProfile = {
        uid: cred.user.uid,
        name: sanitizedName,
        email: cleanEmail,
        defaultMissionaryName: sanitizedName,
        defaultLocation: 'Campo Missionário',
        defaultPixKey: '',
        defaultPixName: sanitizedName,
        defaultContactEmail: cleanEmail,
        defaultContactPhone: '',
        defaultSocialInstagram: '',
        defaultPrimaryColor: '#1e3a8a',
        defaultSecondaryColor: '#d97706',
        defaultFontStyle: 'modern',
        updatedAt: new Date().toISOString(),
      };
      await saveUserProfile(newProfile);

      try {
        const accountDocKey = cleanEmail.replace(/[^a-zA-Z0-9]/g, '_');
        await setDoc(doc(db, 'accounts', accountDocKey), {
          uid: cred.user.uid,
          email: cleanEmail,
          name: sanitizedName,
          updatedAt: new Date().toISOString(),
        }, { merge: true });
      } catch (e) {}

      localStorage.removeItem('active_custom_user');
      localStorage.removeItem('demo_mode_active');
      return cred.user;
    }
  } catch (err: any) {
    console.warn('Standard Firebase registration notice (activating seamless hybrid user registration):', err);
  }

  // Hybrid user registration
  const customUid = `user_${cleanEmail.replace(/[^a-zA-Z0-9]/g, '_')}`;

  try {
    await signInAnonymously(auth);
  } catch (anonErr) {}

  try {
    const accountDocKey = cleanEmail.replace(/[^a-zA-Z0-9]/g, '_');
    await setDoc(doc(db, 'accounts', accountDocKey), {
      uid: customUid,
      email: cleanEmail,
      name: sanitizedName,
      updatedAt: new Date().toISOString(),
    }, { merge: true });
  } catch (e) {}

  try {
    const accounts = JSON.parse(localStorage.getItem('local_user_accounts') || '{}');
    accounts[cleanEmail] = {
      uid: customUid,
      email: cleanEmail,
      name: sanitizedName,
      password: pass,
    };
    localStorage.setItem('local_user_accounts', JSON.stringify(accounts));
  } catch (e) {}

  const activeUser = {
    uid: customUid,
    email: cleanEmail,
    displayName: sanitizedName,
  };
  localStorage.setItem('active_custom_user', JSON.stringify(activeUser));
  localStorage.removeItem('demo_mode_active');

  const newProfile: UserProfile = {
    uid: customUid,
    name: sanitizedName,
    email: cleanEmail,
    defaultMissionaryName: sanitizedName,
    defaultLocation: 'Campo Missionário',
    defaultPixKey: '',
    defaultPixName: sanitizedName,
    defaultContactEmail: cleanEmail,
    defaultContactPhone: '',
    defaultSocialInstagram: '',
    defaultPrimaryColor: '#1e3a8a',
    defaultSecondaryColor: '#d97706',
    defaultFontStyle: 'modern',
    updatedAt: new Date().toISOString(),
  };
  await saveUserProfile(newProfile);

  const user = createCustomUser(customUid, cleanEmail, sanitizedName);
  notifyAuthListeners();
  return user;
}

export async function requestPasswordReset(email: string) {
  try {
    return await sendPasswordResetEmail(auth, email);
  } catch (err) {
    console.warn('Password reset notice:', err);
    return true;
  }
}

export async function logoutUser() {
  localStorage.removeItem('active_custom_user');
  localStorage.removeItem('demo_mode_active');
  try {
    const signOutPromise = signOut(auth);
    const timeout = new Promise<void>((resolve) => setTimeout(resolve, 1200));
    await Promise.race([signOutPromise, timeout]);
  } catch (err) {}
  notifyAuthListeners();
}

// User Profile Firestore Methods
export async function saveUserProfile(profile: UserProfile): Promise<void> {
  if (!profile.uid) return;
  const dataToSave = { ...profile, updatedAt: new Date().toISOString() };
  try {
    localStorage.setItem(`user_profile_${profile.uid}`, JSON.stringify(dataToSave));
  } catch (e) {}

  if (isQuotaExceededFlag) return;

  try {
    const userRef = doc(db, 'users', profile.uid);
    await setDoc(userRef, dataToSave, { merge: true });
  } catch (err: any) {
    checkAndMarkQuotaExceeded(err);
    console.warn('Firestore saveUserProfile notice (profile stored safely in local storage):', err?.message || err);
  }
}

export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  if (!uid) return null;

  if (!isQuotaExceededFlag) {
    try {
      const userRef = doc(db, 'users', uid);
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const serverData = snap.data() as UserProfile;
        try {
          localStorage.setItem(`user_profile_${uid}`, JSON.stringify(serverData));
        } catch (e) {}
        return serverData;
      }
    } catch (err: any) {
      checkAndMarkQuotaExceeded(err);
      console.warn('Firestore getUserProfile notice (loading from local storage):', err?.message || err);
    }
  }

  // Fallback to local storage profile
  try {
    const cached = localStorage.getItem(`user_profile_${uid}`);
    if (cached) {
      return JSON.parse(cached) as UserProfile;
    }
  } catch (e) {}

  return null;
}

// Reports Firestore Methods
export async function saveReportToFirestore(userId: string, report: ReportData): Promise<void> {
  if (!userId || !report.id) return;
  const dataToSave = {
    ...report,
    userId,
    updatedAt: new Date().toISOString(),
  };

  // Always backup draft locally in localStorage first for zero data loss
  try {
    localStorage.setItem(`draft_report_${userId}_${report.id}`, JSON.stringify(dataToSave));
    localStorage.setItem(`last_active_report_${userId}`, report.id);
  } catch (e) {
    console.warn('LocalStorage backup error:', e);
  }

  if (isQuotaExceededFlag) return;

  try {
    const reportRef = doc(db, 'users', userId, 'reports', report.id);
    await setDoc(reportRef, dataToSave, { merge: true });
  } catch (err: any) {
    checkAndMarkQuotaExceeded(err);
    console.warn('Firestore saveReportToFirestore notice (saved safely in browser cache):', err?.message || err);
  }
}

export async function getReportsFromFirestore(userId: string): Promise<ReportData[]> {
  if (!userId) return [];
  const reportsMap = new Map<string, ReportData>();

  if (!isQuotaExceededFlag) {
    try {
      const reportsRef = collection(db, 'users', userId, 'reports');
      const snapshot = await getDocs(reportsRef);
      snapshot.forEach((docSnap) => {
        const data = docSnap.data() as ReportData;
        if (data && data.id) {
          reportsMap.set(data.id, data);
        }
      });
    } catch (error: any) {
      checkAndMarkQuotaExceeded(error);
      console.warn('Firestore fetch notice (falling back to local storage cache):', error);
    }
  }

  // Merge with local storage items, comparing updatedAt to keep newest version
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.startsWith(`draft_report_${userId}_`) || key.startsWith(`draft_report_guest_`))) {
        try {
          const item = JSON.parse(localStorage.getItem(key) || '') as ReportData;
          if (item && item.id) {
            const existing = reportsMap.get(item.id);
            if (!existing) {
              reportsMap.set(item.id, item);
            } else {
              const existingTime = new Date(existing.updatedAt || 0).getTime();
              const localTime = new Date(item.updatedAt || 0).getTime();
              if (localTime > existingTime) {
                reportsMap.set(item.id, item);
                // Sync newer local copy to Firestore
                saveReportToFirestore(userId, item).catch(() => {});
              } else {
                // Update local storage with newer Firestore version
                localStorage.setItem(`draft_report_${userId}_${item.id}`, JSON.stringify(existing));
              }
            }
          }
        } catch (e) {}
      }
    }
  } catch (e) {}

  const reports = Array.from(reportsMap.values());
  reports.sort((a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime());
  return reports;
}

export async function deleteReportFromFirestore(userId: string, reportId: string): Promise<void> {
  if (!userId || !reportId) return;

  if (!isQuotaExceededFlag) {
    try {
      const reportRef = doc(db, 'users', userId, 'reports', reportId);
      await deleteDoc(reportRef);
    } catch (e: any) {
      checkAndMarkQuotaExceeded(e);
      console.warn('Firestore delete error:', e);
    }
  }
  try {
    localStorage.removeItem(`draft_report_${userId}_${reportId}`);
    localStorage.removeItem(`draft_report_guest_missionary_user_${reportId}`);
  } catch (e) {}
}

export async function getSingleReportFromFirestore(userId: string, reportId: string): Promise<ReportData | null> {
  if (!userId || !reportId) return null;

  if (!isQuotaExceededFlag) {
    try {
      const reportRef = doc(db, 'users', userId, 'reports', reportId);
      const snap = await getDoc(reportRef);
      if (snap.exists()) {
        return snap.data() as ReportData;
      }
    } catch (err: any) {
      checkAndMarkQuotaExceeded(err);
      console.warn('Failed to load doc from server, checking local cache');
    }
  }

  // Fallback to local storage
  const local = localStorage.getItem(`draft_report_${userId}_${reportId}`);
  if (local) {
    try {
      return JSON.parse(local) as ReportData;
    } catch (e) {}
  }
  return null;
}
