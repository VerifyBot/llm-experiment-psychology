import { db, auth } from '../firebaseConfig';
import { collection, addDoc, updateDoc, doc, setDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { UserState, ConditionGroup, AIFamiliarity, ArticleData } from '../types';
import { ARTICLES } from '../constants';

const COLLECTION_NAME = 'experiments';
const EVENTS_COLLECTION = 'events';

export const initializeParticipant = async (
  manualCondition?: ConditionGroup,
  manualFamiliarity?: AIFamiliarity
): Promise<UserState> => {
  // 1. Authenticate anonymously
  const userCred = await signInAnonymously(auth);
  const uid = userCred.user.uid;

  // 2. Randomization Logic
  const conditions: ConditionGroup[] = ['no_ai', 'automated_ai', 'tradeoff_ai'];
  const familiarities: AIFamiliarity[] = ['familiar', 'unfamiliar'];

  // Pick random article
  const randomArticle = ARTICLES[Math.floor(Math.random() * ARTICLES.length)];

  const selectedCondition = manualCondition || conditions[Math.floor(Math.random() * conditions.length)];
  const selectedFamiliarity = manualFamiliarity || familiarities[Math.floor(Math.random() * familiarities.length)];

  // 3. Create initial state object (but DON'T save to DB yet, as requested)
  const newUser: UserState = {
    uid: uid,
    conditionGroup: selectedCondition,
    aiFamiliarity: selectedFamiliarity,
    articleId: randomArticle.id,
    phase: 'WELCOME',
    startTime: Date.now(),
    tabStats: {
        article: { count: 0, totalTime: 0 },
        ai: { count: 0, totalTime: 0 },
        editor: { count: 0, totalTime: 0 }
    }
  };

  return newUser;
};

// Only call this when they actually click "Start"
export const startSessionInDb = async (userState: UserState) => {
    try {
        const userRef = doc(db, COLLECTION_NAME, userState.uid);
        await setDoc(userRef, {
            ...userState,
            startedAt: serverTimestamp(),
            status: 'in_progress'
        });
        console.log("Session started in DB:", userState.uid);
    } catch (e) {
        console.error("Error starting session:", e);
    }
};

export const updateParticipantPhase = async (uid: string, data: Partial<UserState>) => {
  try {
    const userRef = doc(db, COLLECTION_NAME, uid);
    await updateDoc(userRef, {
        ...data,
        lastUpdated: serverTimestamp()
    });
  } catch (e) {
    console.error("Error updating participant:", e);
  }
};

export const logExperimentEvent = async (uid: string, eventName: string, data: Record<string, any>) => {
    try {
        const eventsRef = collection(db, COLLECTION_NAME, uid, EVENTS_COLLECTION);
        await addDoc(eventsRef, {
            event: eventName,
            ...data,
            timestamp: serverTimestamp(),
            clientTime: Date.now()
        });
    } catch (e) {
        console.error("Error logging event:", e);
    }
};

export const fetchAllResults = async () => {
    const snapshot = await getDocs(collection(db, COLLECTION_NAME));
    return snapshot.docs.map(d => d.data());
};