
import { initializeApp } from "firebase/app";
import {createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut} from 'firebase/auth';
import {addDoc, collection, getFirestore} from 'firebase/firestore';
import { toast } from "react-toastify";

const firebaseConfig = {
  apiKey: "AIzaSyA9bs3BG0D2JcmFFWW-oEai6du4KqGMK4c",
  authDomain: "netflix-clone-aacb6.firebaseapp.com",
  projectId: "netflix-clone-aacb6",
  storageBucket: "netflix-clone-aacb6.firebasestorage.app",
  messagingSenderId: "375586891287",
  appId: "1:375586891287:web:da57885ae9b6a959c75e52"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore();

const signup = async(name , email , password) => {
    try{
        const response = await createUserWithEmailAndPassword(auth , email , password);
        const user = response.user;
        await addDoc(collection(db , "user"), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        })
    } catch(error) {
        console.log(error);
        toast.error(error.code.split("/")[1].split("-").join(" "));
    }
}

const login = async(email , password) => {
    try{
        await signInWithEmailAndPassword(auth , email , password);
    } catch(err) {
        console.log(err);
        toast.error(err.code.split("/")[1].split("-").join(" "));
    }
}

const logout = async() => {
    signOut(auth);
}

export {auth , db , login , signup , logout};