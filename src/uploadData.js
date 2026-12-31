import { collection, addDoc, doc, setDoc } from "firebase/firestore";
import { db } from "./firebase";
import {
  loansData,
  cardsData,
  depositsData,
  newsData,
  ecoCardsData,
  evocaBestCards,
  accountServiceData,
  transfersServiceData
} from "./data";

export async function uploadAllToFirebase() {
  try {
    for (const item of loansData) await addDoc(collection(db, "loans"), item);
    for (const item of cardsData) await addDoc(collection(db, "cards"), item);
    for (const item of depositsData) await addDoc(collection(db, "deposits"), item);
    for (const item of newsData) await addDoc(collection(db, "news"), item);
    for (const item of ecoCardsData) await addDoc(collection(db, "ecoCards"), item);
    for (const item of evocaBestCards) await addDoc(collection(db, "bestCards"), item);

    await setDoc(doc(db, "services", "accounts"), accountServiceData);
    await setDoc(doc(db, "services", "transfers"), transfersServiceData);

    alert("Բոլոր տվյալները հաջողությամբ գցվեցին Firebase-ի մեջ։");
  } catch (err) {
    console.error(err);
    alert("Սխալ՝ տվյալները գցելիս։ Նայիր Console-ը։");
  }
}
