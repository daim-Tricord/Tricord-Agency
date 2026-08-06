import { initializeApp, getApps } from 'firebase/app';
import { 
  getAuth, 
  GoogleAuthProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updatePassword,
  deleteUser,
  signOut as firebaseSignOut, 
  onAuthStateChanged, 
  User 
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc,
  getDocs,
  collection,
  deleteDoc,
  getDocFromServer,
  query,
  orderBy
} from 'firebase/firestore';
import firebaseConfigJson from '../../firebase-applet-config.json';

// Construct config prioritizing VITE_FIREBASE_ env vars if defined, falling back to firebase-applet-config.json
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || firebaseConfigJson.apiKey,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || firebaseConfigJson.authDomain,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || firebaseConfigJson.projectId,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || firebaseConfigJson.storageBucket,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || firebaseConfigJson.messagingSenderId,
  appId: import.meta.env.VITE_FIREBASE_APP_ID || firebaseConfigJson.appId,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || (firebaseConfigJson as any).measurementId,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, (firebaseConfigJson as any).firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Connection Test
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error("Please check your Firebase configuration.");
    }
  }
}
testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function ensureUserDocInFirestore(currentUser: User) {
  if (!currentUser) return;
  try {
    const userRef = doc(db, 'users', currentUser.uid);
    await setDoc(userRef, {
      uid: currentUser.uid,
      email: currentUser.email || '',
      displayName: currentUser.displayName || currentUser.email?.split('@')[0] || 'User',
      photoURL: currentUser.photoURL || '',
      lastLoginAt: new Date().toISOString(),
      role: 'admin'
    }, { merge: true });
  } catch (err) {
    console.error('Failed to sync user document in Firestore:', err);
  }
}

// Auth Helper Functions
export async function loginWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    if (result.user) {
      await ensureUserDocInFirestore(result.user);
    }
    return result.user;
  } catch (error) {
    console.error('Error signing in with Google:', error);
    throw error;
  }
}

export async function loginWithEmail(emailOrName: string, pass: string) {
  return loginWithUsernameOrName(emailOrName, pass);
}

export async function loginWithUsernameOrName(identifier: string, pass: string) {
  const input = identifier.trim();
  let targetEmail = input;

  // If input doesn't contain '@', look up user in Firestore by displayName or username
  if (!input.includes('@')) {
    try {
      const usersSnap = await getDocs(collection(db, 'users'));
      const found = usersSnap.docs.find(docSnap => {
        const d = docSnap.data();
        const dName = (d.displayName || '').toLowerCase();
        const uName = (d.username || '').toLowerCase();
        const search = input.toLowerCase();
        return dName === search || uName === search;
      });

      if (found && found.data().email) {
        targetEmail = found.data().email;
      } else {
        const cleanHandle = input.toLowerCase().replace(/[^a-z0-9]/g, '');
        targetEmail = `${cleanHandle}@tricord.local`;
      }
    } catch (err) {
      console.warn('Error querying user doc by name, falling back to handle:', err);
      const cleanHandle = input.toLowerCase().replace(/[^a-z0-9]/g, '');
      targetEmail = `${cleanHandle}@tricord.local`;
    }
  }

  try {
    const result = await signInWithEmailAndPassword(auth, targetEmail, pass);
    if (result.user) {
      await ensureUserDocInFirestore(result.user);
    }
    return result.user;
  } catch (error) {
    console.error('Error signing in with username/password:', error);
    throw error;
  }
}

export async function registerWithEmail(email: string, pass: string) {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, pass);
    if (result.user) {
      await ensureUserDocInFirestore(result.user);
    }
    return result.user;
  } catch (error) {
    console.error('Error registering with email:', error);
    throw error;
  }
}

export async function registerWithName(name: string, pass: string) {
  return createCustomUserByAdmin({
    name,
    pass,
    role: 'admin'
  });
}

export async function logoutUser() {
  try {
    await firebaseSignOut(auth);
  } catch (error) {
    console.error('Error logging out:', error);
    throw error;
  }
}

// User Management Services
export interface UserDoc {
  uid: string;
  email: string;
  displayName: string;
  username?: string;
  role: 'admin' | 'user' | string;
  photoURL?: string;
  createdAt?: string;
  lastLoginAt?: string;
  createdByAdmin?: boolean;
  tempPass?: string;
  title?: string;
  bio?: string;
}

export async function fetchFirestoreUsers(): Promise<UserDoc[]> {
  const path = 'users';
  try {
    const snap = await getDocs(collection(db, 'users'));
    return snap.docs.map(docSnap => ({
      uid: docSnap.id,
      ...docSnap.data()
    })) as UserDoc[];
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
    return [];
  }
}

export async function createCustomUserByAdmin(data: {
  name: string;
  pass: string;
  role: 'admin' | 'user' | string;
}) {
  try {
    const name = data.name.trim();
    if (!name) throw new Error('Name / Username is required');

    const cleanHandle = name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const authEmail = `${cleanHandle || 'user'}@tricord.local`;

    const secondaryAppName = 'AdminUserCreationInstance';
    let secondaryApp = getApps().find(a => a.name === secondaryAppName);
    if (!secondaryApp) {
      secondaryApp = initializeApp(firebaseConfig, secondaryAppName);
    }
    const secondaryAuth = getAuth(secondaryApp);

    // Register user in Firebase Auth using secondary instance to preserve current admin login session
    let newUid: string;
    try {
      const credential = await createUserWithEmailAndPassword(secondaryAuth, authEmail, data.pass);
      newUid = credential.user.uid;
      await firebaseSignOut(secondaryAuth);
    } catch (err: any) {
      if (err?.code === 'auth/email-already-in-use') {
        // The email still exists in Firebase Authentication. Try signing in to reclaim the account.
        try {
          const cred = await signInWithEmailAndPassword(secondaryAuth, authEmail, data.pass);
          newUid = cred.user.uid;
          await firebaseSignOut(secondaryAuth);
        } catch (signInErr: any) {
          throw new Error(
            `An account for '${authEmail}' already exists in Firebase Authentication. If you previously deleted it, please use the same password or remove the account from your Firebase Console under Authentication > Users.`
          );
        }
      } else {
        throw err;
      }
    }

    // Save user document in Firestore
    const userDocRef = doc(db, 'users', newUid);
    const userDocData: UserDoc = {
      uid: newUid,
      email: authEmail,
      username: name,
      displayName: name,
      role: data.role || 'admin',
      createdAt: new Date().toISOString(),
      createdByAdmin: true,
      tempPass: data.pass
    };
    await setDoc(userDocRef, userDocData, { merge: true });

    return userDocData;
  } catch (error) {
    console.error('Error creating custom user by admin:', error);
    throw error;
  }
}

export async function updateFirestoreUser(uid: string, updates: Partial<UserDoc>) {
  const path = `users/${uid}`;
  try {
    const userRef = doc(db, 'users', uid);
    await setDoc(userRef, updates, { merge: true });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function updateTeamMemberDetailsAndAuth(
  uid: string,
  updates: {
    displayName?: string;
    username?: string;
    email?: string;
    role?: string;
    photoURL?: string;
    title?: string;
    bio?: string;
    newPassword?: string;
    currentTempPass?: string;
  }
) {
  // 1. If a new password is provided, try updating Firebase Auth password
  if (updates.newPassword && updates.newPassword.trim().length >= 6) {
    const newPass = updates.newPassword.trim();

    if (auth.currentUser && auth.currentUser.uid === uid) {
      try {
        await updatePassword(auth.currentUser, newPass);
      } catch (authErr) {
        console.warn('Could not update current user password in Auth directly:', authErr);
      }
    } else {
      try {
        const secondaryAppName = 'AdminUserCreationInstance';
        let secondaryApp = getApps().find(a => a.name === secondaryAppName);
        if (!secondaryApp) {
          secondaryApp = initializeApp(firebaseConfig, secondaryAppName);
        }
        const secondaryAuth = getAuth(secondaryApp);

        const userEmail = updates.email || `${uid}@tricord.local`;
        const oldPass = updates.currentTempPass;

        if (userEmail && oldPass) {
          try {
            const cred = await signInWithEmailAndPassword(secondaryAuth, userEmail, oldPass);
            if (cred.user) {
              await updatePassword(cred.user, newPass);
              await firebaseSignOut(secondaryAuth);
            }
          } catch (passErr) {
            console.warn('Notice updating password in secondary auth:', passErr);
          }
        }
      } catch (err) {
        console.warn('Notice while updating team member password in Auth:', err);
      }
    }
  }

  // 2. Prepare Firestore update payload
  const firestoreUpdates: Partial<UserDoc> = {};
  if (updates.displayName !== undefined) firestoreUpdates.displayName = updates.displayName;
  if (updates.username !== undefined) firestoreUpdates.username = updates.username;
  if (updates.email !== undefined) firestoreUpdates.email = updates.email;
  if (updates.role !== undefined) firestoreUpdates.role = updates.role;
  if (updates.photoURL !== undefined) firestoreUpdates.photoURL = updates.photoURL;
  if (updates.title !== undefined) firestoreUpdates.title = updates.title;
  if (updates.bio !== undefined) firestoreUpdates.bio = updates.bio;
  if (updates.newPassword && updates.newPassword.trim().length >= 6) {
    firestoreUpdates.tempPass = updates.newPassword.trim();
  }

  await updateFirestoreUser(uid, firestoreUpdates);
}

export async function deleteFirestoreUserDoc(uid: string, userEmail?: string, pass?: string) {
  // 1. Try to delete the user account from Firebase Authentication panel using secondary auth instance
  try {
    const secondaryAppName = 'AdminUserCreationInstance';
    let secondaryApp = getApps().find(a => a.name === secondaryAppName);
    if (!secondaryApp) {
      secondaryApp = initializeApp(firebaseConfig, secondaryAppName);
    }
    const secondaryAuth = getAuth(secondaryApp);

    if (secondaryAuth.currentUser && secondaryAuth.currentUser.uid === uid) {
      await deleteUser(secondaryAuth.currentUser);
      await firebaseSignOut(secondaryAuth);
    } else if (userEmail && pass) {
      try {
        const cred = await signInWithEmailAndPassword(secondaryAuth, userEmail, pass);
        if (cred.user) {
          await deleteUser(cred.user);
          await firebaseSignOut(secondaryAuth);
        }
      } catch (authErr) {
        console.warn('Could not authenticate to delete user from Auth:', authErr);
      }
    }
  } catch (e) {
    console.warn('Notice while deleting from Auth:', e);
  }

  // 2. Delete the user document from Firestore database
  const path = `users/${uid}`;
  try {
    await deleteDoc(doc(db, 'users', uid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Inquiries & Newsletter Services
export async function saveInquiry(data: {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
}) {
  const inquiryId = `inq_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const path = `inquiries/${inquiryId}`;
  try {
    const docRef = doc(db, 'inquiries', inquiryId);
    await setDoc(docRef, {
      fullName: data.fullName,
      email: data.email,
      phone: data.phone || '',
      company: data.company || '',
      message: data.message,
      createdAt: new Date().toISOString()
    });
    return inquiryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function saveNewsletterSubscription(email: string) {
  const subId = `sub_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const path = `newsletter_subscriptions/${subId}`;
  try {
    const docRef = doc(db, 'newsletter_subscriptions', subId);
    await setDoc(docRef, {
      email,
      subscribedAt: new Date().toISOString(),
      active: true
    });
    return subId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Post Document Schema & Firestore Operations
export interface GalleryImage {
  url: string;
  caption?: string;
  alt?: string;
}

export interface ButtonItem {
  id: string;
  label: string;
  link: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
}

export interface PostBlock {
  id: string;
  type: 'paragraph' | 'heading' | 'callout' | 'button' | 'image' | 'gallery' | 'quote' | 'faq';
  content?: string;
  headingLevel?: number;
  align?: 'left' | 'center' | 'right' | 'justify';
  calloutVariant?: 'info' | 'warning' | 'success';
  calloutTitle?: string;
  // Multi-Button & Alignment Widget Fields
  buttons?: ButtonItem[];
  buttonAlign?: 'left' | 'center' | 'right';
  buttonOrientation?: 'horizontal' | 'vertical';
  // Button 1 (Legacy single button fallback)
  buttonLabel?: string;
  buttonLink?: string;
  buttonVariant?: 'primary' | 'secondary' | 'outline' | 'white';
  // Button 2 (Legacy dual button fallback)
  button2Label?: string;
  button2Link?: string;
  button2Variant?: 'primary' | 'secondary' | 'outline' | 'white';
  // Single image
  imageUrl?: string;
  imageCaption?: string;
  imageAlt?: string;
  // Paragraph embedded image
  paragraphImage?: string;
  paragraphImageAlt?: string;
  paragraphImageCaption?: string;
  paragraphImageAlign?: 'left' | 'center' | 'middle' | 'right';
  paragraphImageSize?: 'small' | 'medium' | 'large' | 'full';
  imageWidthPercent?: number;
  // Multiple pictures section (Gallery)
  galleryImages?: GalleryImage[];
  quoteAuthor?: string;
  // FAQ Widget Block fields
  faqTitle?: string;
  faqSubtitle?: string;
  faqItems?: FaqItem[];
}

export interface FirestorePostData {
  id: string;
  slug: string;
  title: string;
  titleAlign?: 'left' | 'center' | 'right';
  contentWidthPercent?: number;
  category: string;
  date: string;
  badge?: string;
  authorLabel?: string;
  authorImage?: string;
  summary: string;
  coverImage: string;
  coverImageAlt?: string;
  // Custom HTML Post Flags & Content
  isCustomHtml?: boolean;
  customHtmlContent?: string;
  // SEO Metadata Features
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  articleTags?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: string;
  robots?: string;
  canonicalUrl?: string;
  schemaType?: string;
  blocks?: PostBlock[];
  content?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Media Assets Management (Tab 4: Add Images)
export interface MediaAsset {
  id: string;
  name: string;
  url: string;
  size: string;
  type: string;
  createdAt: string;
}

export async function fetchMediaAssets(): Promise<MediaAsset[]> {
  const path = 'media_assets';
  try {
    const colRef = collection(db, 'media_assets');
    const q = query(colRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const assets: MediaAsset[] = [];
    snapshot.forEach((doc) => {
      assets.push({ id: doc.id, ...doc.data() } as MediaAsset);
    });
    return assets;
  } catch (error) {
    try {
      const colRef = collection(db, 'media_assets');
      const snapshot = await getDocs(colRef);
      const assets: MediaAsset[] = [];
      snapshot.forEach((doc) => {
        assets.push({ id: doc.id, ...doc.data() } as MediaAsset);
      });
      return assets;
    } catch (innerErr) {
      handleFirestoreError(innerErr, OperationType.LIST, path);
      return [];
    }
  }
}

/**
 * Recursively removes all undefined values from an object or array.
 * Required because Firestore setDoc throws an error if any field is undefined.
 */
export function sanitizeFirestoreData<T>(obj: T): T {
  if (obj === null || obj === undefined) {
    return obj;
  }
  if (Array.isArray(obj)) {
    return obj.map((item) => sanitizeFirestoreData(item)).filter((item) => item !== undefined) as unknown as T;
  }
  if (typeof obj === 'object' && !(obj instanceof Date)) {
    const cleaned: Record<string, any> = {};
    for (const [key, value] of Object.entries(obj)) {
      if (value !== undefined) {
        cleaned[key] = sanitizeFirestoreData(value);
      }
    }
    return cleaned as T;
  }
  return obj;
}

export async function saveMediaAsset(asset: MediaAsset) {
  const assetId = asset.id || `img_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  const path = `media_assets/${assetId}`;
  try {
    const docRef = doc(db, 'media_assets', assetId);
    const payload = sanitizeFirestoreData({
      ...asset,
      id: assetId,
      createdAt: asset.createdAt || new Date().toISOString(),
    });
    await setDoc(docRef, payload, { merge: true });
    return assetId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteMediaAsset(assetId: string) {
  const path = `media_assets/${assetId}`;
  try {
    const docRef = doc(db, 'media_assets', assetId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function saveFirestorePost(postData: FirestorePostData) {
  const postId = postData.id || postData.slug || `post_${Date.now()}`;
  const path = `posts/${postId}`;
  try {
    const docRef = doc(db, 'posts', postId);
    const rawPayload = {
      ...postData,
      id: postId,
      updatedAt: new Date().toISOString(),
      createdAt: postData.createdAt || new Date().toISOString(),
    };
    const payload = sanitizeFirestoreData(rawPayload);
    await setDoc(docRef, payload, { merge: true });
    return postId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchFirestorePosts(): Promise<FirestorePostData[]> {
  const path = 'posts';
  try {
    const colRef = collection(db, 'posts');
    const q = query(colRef, orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const posts: FirestorePostData[] = [];
    snapshot.forEach((doc) => {
      posts.push(doc.data() as FirestorePostData);
    });
    return posts;
  } catch (error) {
    // Fallback if index fails or simple query
    try {
      const colRef = collection(db, 'posts');
      const snapshot = await getDocs(colRef);
      const posts: FirestorePostData[] = [];
      snapshot.forEach((doc) => {
        posts.push(doc.data() as FirestorePostData);
      });
      return posts;
    } catch (innerErr) {
      handleFirestoreError(innerErr, OperationType.LIST, path);
    }
  }
}

export async function fetchFirestorePostBySlug(slug: string): Promise<FirestorePostData | null> {
  const path = `posts/${slug}`;
  try {
    // Direct doc lookup by slug/id
    const docRef = doc(db, 'posts', slug);
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      return snapshot.data() as FirestorePostData;
    }
    
    // Otherwise scan list
    const allPosts = await fetchFirestorePosts();
    const found = allPosts.find((p) => p.slug === slug || p.id === slug);
    return found || null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function deleteFirestorePost(postId: string) {
  const path = `posts/${postId}`;
  try {
    const docRef = doc(db, 'posts', postId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Category Management Operations
export interface CategoryItem {
  id: string;
  name: string;
  createdAt?: string;
}

export const DEFAULT_CATEGORIES: string[] = [
  "Technology",
  "Compassionate Support",
  "Electrical & Engineering",
  "Business Leadership",
  "Financial Stewardship",
  "Company News"
];

export async function fetchFirestoreCategories(): Promise<string[]> {
  const path = 'categories';
  try {
    const colRef = collection(db, 'categories');
    const snapshot = await getDocs(colRef);
    if (snapshot.empty) {
      return DEFAULT_CATEGORIES;
    }
    const catList: string[] = [];
    snapshot.forEach((doc) => {
      const data = doc.data() as CategoryItem;
      if (data.name) catList.push(data.name);
    });
    // Merge defaults with custom, removing duplicates
    const combined = Array.from(new Set([...DEFAULT_CATEGORIES, ...catList]));
    return combined;
  } catch (error) {
    console.warn("Could not fetch categories from Firestore, using default fallback list.", error);
    return DEFAULT_CATEGORIES;
  }
}

export async function saveFirestoreCategory(categoryName: string) {
  const cleanName = categoryName.trim();
  if (!cleanName) return;
  const catId = `cat_${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
  const path = `categories/${catId}`;
  try {
    const docRef = doc(db, 'categories', catId);
    await setDoc(docRef, {
      id: catId,
      name: cleanName,
      createdAt: new Date().toISOString()
    }, { merge: true });
    return catId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteFirestoreCategory(categoryName: string) {
  const cleanName = categoryName.trim();
  const catId = `cat_${cleanName.toLowerCase().replace(/[^a-z0-9]/g, '_')}`;
  const path = `categories/${catId}`;
  try {
    const docRef = doc(db, 'categories', catId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// FAQ Document Schema & Firestore Operations
export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
  order?: number;
  createdAt?: string;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "What is Tricord and what services do your companies provide?",
    answer: "Tricord is a multi-disciplinary family of companies providing high-quality digital solutions, electrical contracting, compassionate home care, business administrative support, and financial stewardship services.",
    category: "General",
    order: 1
  },
  {
    id: "faq-2",
    question: "How do I request a custom proposal or quote?",
    answer: "You can reach out through our Contact page or submit a contact inquiry on any of our business portal pages. Our team typically responds within 1 business day with a detailed strategy or estimate.",
    category: "Services",
    order: 2
  },
  {
    id: "faq-3",
    question: "Where are your articles and insights published?",
    answer: "All articles, industry analysis, and company updates are published live in our Insights portal. Each article includes detailed guidance, technical recommendations, and actionable business strategies.",
    category: "Insights & Media",
    order: 3
  },
  {
    id: "faq-4",
    question: "Are your blog posts and articles optimized for search engines (SEO)?",
    answer: "Yes! Every article published on Tricord includes custom meta titles, descriptions, keyword tags, canonical URLs, and structured OpenGraph JSON-LD data to ensure maximum search visibility and performance.",
    category: "Insights & Media",
    order: 4
  }
];

export async function fetchFirestoreFaqs(): Promise<FaqItem[]> {
  const path = 'faqs';
  try {
    const colRef = collection(db, 'faqs');
    const snapshot = await getDocs(colRef);
    if (snapshot.empty) {
      return DEFAULT_FAQS;
    }
    const faqs: FaqItem[] = [];
    snapshot.forEach((doc) => {
      faqs.push(doc.data() as FaqItem);
    });
    return faqs.sort((a, b) => (a.order || 99) - (b.order || 99));
  } catch (error) {
    console.warn("Could not fetch FAQs from Firestore, using default FAQs fallback list.", error);
    return DEFAULT_FAQS;
  }
}

export async function saveFirestoreFaq(faq: FaqItem) {
  const faqId = faq.id || `faq_${Date.now()}`;
  const path = `faqs/${faqId}`;
  try {
    const docRef = doc(db, 'faqs', faqId);
    const payload = sanitizeFirestoreData({
      ...faq,
      id: faqId,
      createdAt: faq.createdAt || new Date().toISOString()
    });
    await setDoc(docRef, payload, { merge: true });
    return faqId;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function deleteFirestoreFaq(faqId: string) {
  const path = `faqs/${faqId}`;
  try {
    const docRef = doc(db, 'faqs', faqId);
    await deleteDoc(docRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export function compressImage(file: File, maxWidth = 1400, quality = 0.85): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          return resolve(event.target?.result as string);
        }
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

export { onAuthStateChanged, type User };
