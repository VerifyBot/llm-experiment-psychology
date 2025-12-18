import { db, auth } from '../firebaseConfig';
import { collection, addDoc, updateDoc, doc, setDoc, serverTimestamp, getDocs } from 'firebase/firestore';
import { signInAnonymously } from 'firebase/auth';
import { UserState, ConditionGroup, AIFamiliarity, ArticleData } from '../types';
import { ARTICLES } from '../constants';

const COLLECTION_NAME = 'experiments';
const EVENTS_COLLECTION = 'events';

export const initializeParticipant = async (
  manualCondition?: ConditionGroup,
  manualFamiliarity?: AIFamiliarity,
  prolificData?: {
    prolificPID?: string;
    studyID?: string;
    sessionID?: string;
    experimentMode?: string;
    personaType?: string;
  }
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
    articleContent: randomArticle.content, // Store full content for analysis
    phase: 'WELCOME',
    startTime: Date.now(),
    tabStats: {
      article: { count: 0, totalTime: 0 },
      ai: { count: 0, totalTime: 0 },
      editor: { count: 0, totalTime: 0 }
    },
    // Add Prolific data if provided
    ...(prolificData && {
      prolificPID: prolificData.prolificPID,
      studyID: prolificData.studyID,
      sessionID: prolificData.sessionID,
      experimentMode: prolificData.experimentMode,
      personaType: prolificData.personaType,
    })
  };

  return newUser;
};

// Only call this when they actually click "Start" - creates DB entry
export const startSessionInDb = async (userState: UserState) => {
  try {
    const userRef = doc(db, COLLECTION_NAME, userState.uid);
    await setDoc(userRef, {
      ...userState,
      startedAt: serverTimestamp(),
      status: 'in_progress',
      createdAt: serverTimestamp()
    });
    console.log("Session started in DB:", userState.uid);

    // Log initial event with Prolific data
    await logExperimentEvent(userState.uid, 'Session_Started', {
      condition: userState.conditionGroup,
      familiarity: userState.aiFamiliarity,
      articleId: userState.articleId,
      ...(userState.prolificPID && { prolificPID: userState.prolificPID }),
      ...(userState.studyID && { studyID: userState.studyID }),
      ...(userState.sessionID && { sessionID: userState.sessionID }),
      ...(userState.experimentMode && { experimentMode: userState.experimentMode }),
      ...(userState.personaType && { personaType: userState.personaType }),
    });
  } catch (e) {
    console.error("Error starting session:", e);
  }
};

export const updateParticipantPhase = async (uid: string, data: Partial<UserState>) => {
  try {
    const userRef = doc(db, COLLECTION_NAME, uid);
    const updateData: any = {
      ...data,
      lastUpdated: serverTimestamp()
    };

    // Mark as completed when phase is COMPLETE
    if (data.phase === 'COMPLETE') {
      updateData.status = 'completed';
      updateData.completedAt = serverTimestamp();
    }

    await updateDoc(userRef, updateData);

    // Log phase change event
    if (data.phase) {
      await logExperimentEvent(uid, 'Phase_Changed', {
        newPhase: data.phase,
        timestamp: Date.now()
      });
    }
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

export const updateAIUsageStatus = async (uid: string, status: 'clicked' | 'hesitated' | 'untouched') => {
  try {
    const userRef = doc(db, COLLECTION_NAME, uid);
    await updateDoc(userRef, {
      aiUsageStatus: status,
      lastAIStatusUpdate: serverTimestamp()
    });
  } catch (e) {
    console.error("Error updating AI usage status:", e);
  }
};

export const logAIGeneration = async (uid: string, generationData: any) => {
  try {
    // 1. Log as a standard event
    await logExperimentEvent(uid, 'AI_Generation_Detailed', generationData);

    // 2. Add to user's generations array for easy access
    const userRef = doc(db, COLLECTION_NAME, uid);
    // We can't use arrayUnion with serverTimestamp inside object easily without cloud functions
    // So we'll fetch, append, and update. Or just rely on the events subcollection.
    // Let's rely on the events subcollection for the heavy data, but maybe keep a count in the main doc.
    // But user requested "log how many times they regenerated".
    // We can increment a counter.

    // Actually, let's try to add to a subcollection "generations" specifically if we want structure, 
    // but the user requirement "i also need the returned response as part of it" implies storing the text.
    // Storing large text arrays in main doc might hit limits.
    // Let's store it in a separate subcollection 'generations' AND the events collection.

    const genRef = collection(db, COLLECTION_NAME, uid, 'generations');
    await addDoc(genRef, {
      ...generationData,
      createdAt: serverTimestamp()
    });

  } catch (e) {
    console.error("Error logging AI generation:", e);
  }
};

export const fetchAllResults = async () => {
  const snapshot = await getDocs(collection(db, COLLECTION_NAME));
  // Filter to only show completed sessions
  return snapshot.docs
    .map(d => d.data())
    .filter((data: any) => data.status === 'completed' || data.phase === 'COMPLETE');
};