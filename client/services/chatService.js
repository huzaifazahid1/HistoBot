// import {
//   collection,
//   addDoc,
//   updateDoc,
//   doc,
//   query,
//   where,
//   orderBy,
//   getDocs,
//   serverTimestamp,
//   deleteDoc,
// } from 'firebase/firestore';
// import { db } from '../firebase/config';

// export const createNewChat = async (userId) => {
//   try {
//     const chatRef = await addDoc(collection(db, 'chats'), {
//       userId,
//       title: 'New Chat',
//       createdAt: serverTimestamp(),
//       updatedAt: serverTimestamp(),
//       messages: [],
//     });
//     return chatRef.id;
//   } catch (error) {
//     console.error('Error creating new chat:', error);
//     throw error;
//   }
// };

// export const getUserChats = async (userId) => {
//   try {
//     const chatsQuery = query(
//       collection(db, 'chats'),
//       where('userId', '==', userId),
//       orderBy('updatedAt', 'desc')
//     );
//     const querySnapshot = await getDocs(chatsQuery);
//     return querySnapshot.docs.map(doc => ({
//       id: doc.id,
//       ...doc.data(),
//     }));
//   } catch (error) {
//     console.error('Error getting user chats:', error);
//     throw error;
//   }
// };

// export const addMessageToChat = async (chatId, message) => {
//   try {
//     const chatRef = doc(db, 'chats', chatId);
//     await updateDoc(chatRef, {
//       messages: [...message],
//       updatedAt: serverTimestamp(),
//     });
//   } catch (error) {
//     console.error('Error adding message to chat:', error);
//     throw error;
//   }
// };

// export const updateChatTitle = async (chatId, title) => {
//   try {
//     const chatRef = doc(db, 'chats', chatId);
//     await updateDoc(chatRef, {
//       title,
//       updatedAt: serverTimestamp(),
//     });
//   } catch (error) {
//     console.error('Error updating chat title:', error);
//     throw error;
//   }
// };

// export const generateChatTitle = async (messages) => {
//   try {
//     // Get the first few messages to generate a title
//     const context = messages.slice(0, 3).map(msg => msg.content).join(' ');
    
//     // Use Pollinations API to generate a title
//     const response = await fetch(`https://text.pollinations.ai/${encodeURIComponent(
//       `Generate a short, concise title (3-5 words) for this chat based on: ${context}`
//     )}`);
    
//     if (!response.ok) {
//       throw new Error('Failed to generate title');
//     }
    
//     const title = await response.text();
//     return title.trim();
//   } catch (error) {
//     console.error('Error generating chat title:', error);
//     return 'New Chat';
//   }
// };

// export const deleteChat = async (chatId) => {
//   try {
//     const chatRef = doc(db, 'chats', chatId);
//     await deleteDoc(chatRef);
//   } catch (error) {
//     console.error('Error deleting chat:', error);
//     throw error;
//   }
// }; 









import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { db } from "../firebase/config";

const CHATS = "chats";

export async function listChats(userId) {
  const q = query(
    collection(db, CHATS),
    where("userId", "==", userId),
    orderBy("updatedAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

export async function createChat(userId, firstMessages = []) {
  const ref = await addDoc(collection(db, CHATS), {
    userId,
    title: "New chat",
    messages: firstMessages,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function saveMessages(chatId, messages) {
  await updateDoc(doc(db, CHATS, chatId), {
    messages,
    updatedAt: serverTimestamp(),
  });
}

export async function setTitle(chatId, title) {
  await updateDoc(doc(db, CHATS, chatId), { title });
}

export async function removeChat(chatId) {
  await deleteDoc(doc(db, CHATS, chatId));
}

/** Generate a 4-7 word title from the first exchange via Pollinations (free). */
export async function suggestTitle(messages) {
  const sample = messages
    .slice(0, 4)
    .map((m) => `${m.role}: ${stripMd(m.content).slice(0, 240)}`)
    .join("\n");
  try {
    const base = process.env.NEXT_PUBLIC_FLASK_URL || "http://localhost:5000";
    const res = await fetch(`${base}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        stream: true,
        tier: "lite",
        messages: [
          {
            role: "user",
            content:
              "Reply with a 3-6 word title in Title Case (no quotes, no period) that names the topic of this chat. Title only.\n\n" +
              sample,
          },
        ],
      }),
    });
    const data = await res.json();
    const t = data?.message?.trim();
    return t?.replace(/^["'`]|["'`.]$/g, "").slice(0, 60) || "New chat";
  } catch {
    return "New chat";
  }
}

function stripMd(s = "") {
  return s
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/[#*_`>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function chatTimestamp(value) {
  if (!value) return null;
  if (value instanceof Timestamp) return value.toDate();
  if (value?.toDate) return value.toDate();
  return new Date(value);
}