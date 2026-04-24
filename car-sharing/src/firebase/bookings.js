import {
  collection, addDoc, deleteDoc, doc,
  query, onSnapshot, orderBy, Timestamp,
} from 'firebase/firestore';
import { db } from './config';

const COL = 'bookings';

export function subscribeBookings(callback) {
  const q = query(collection(db, COL), orderBy('startTime', 'asc'));
  return onSnapshot(q, (snap) => {
    const items = snap.docs.map((d) => ({
      id: d.id,
      ...d.data(),
      startTime: d.data().startTime?.toDate(),
      endTime: d.data().endTime?.toDate(),
    }));
    callback(items);
  });
}

export async function addBooking({ userName, userCode, userColor, startTime, endTime, reason }) {
  await addDoc(collection(db, COL), {
    userName,
    userCode,
    userColor,
    startTime: Timestamp.fromDate(startTime),
    endTime: Timestamp.fromDate(endTime),
    reason,
    createdAt: Timestamp.now(),
  });
}

export async function deleteBooking(id) {
  await deleteDoc(doc(db, COL, id));
}

export function hasOverlap(bookings, startTime, endTime, excludeId = null) {
  return bookings.some((b) => {
    if (b.id === excludeId) return false;
    return startTime < b.endTime && endTime > b.startTime;
  });
}
