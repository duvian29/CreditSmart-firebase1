import { db } from "../firebase";
import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc 
} from "firebase/firestore";

// se crea los docuementos
export const addCredito = async (data) => {
  try {
    const docRef = await addDoc(collection(db, "creditos"), data);
    return docRef.id;
  } catch (error) {
    console.error("Error agregando crédito:", error);
    throw error;
  }
};


//  se obtienen los documentos
export const getCreditos = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "creditos"));
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error obteniendo créditos:", error);
    throw error;
  }
};


// se actualizan
export const updateCredito = async (id, newData) => {
  try {
    const ref = doc(db, "creditos", id);
    await updateDoc(ref, newData);
    return true;
  } catch (error) {
    console.error("Error actualizando crédito:", error);
    throw error;
  }
};

// se eliminan los documentos
export const deleteCredito = async (id) => {
  try {
    const ref = doc(db, "creditos", id);
    await deleteDoc(ref);
    return true;
  } catch (error) {
    console.error("Error eliminando crédito:", error);
    throw error;
  }
};


// se crea solicitudes
export const addSolicitud = async (data) => {
  try {
    const docRef = await addDoc(collection(db, "solicitudes"), data);
    return docRef.id;
  } catch (error) {
    console.error("Error agregando solicitud:", error);
    throw error;
  }
};

// las solicitudes
export const getSolicitudes = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, "solicitudes"));
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (error) {
    console.error("Error obteniendo solicitudes:", error);
    throw error;
  }
};

// se actualizan
export const updateSolicitud = async (id, newData) => {
  try {
    const ref = doc(db, "solicitudes", id);
    await updateDoc(ref, newData);
    return true;
  } catch (error) {
    console.error("Error actualizando solicitud:", error);
    throw error;
  }
};

// se eliminan solicitudes
export const deleteSolicitud = async (id) => {
  try {
    const ref = doc(db, "solicitudes", id);
    await deleteDoc(ref);
    return true;
  } catch (error) {
    console.error("Error eliminando solicitud:", error);
    throw error;
  }
};

