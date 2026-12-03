import {initializeApp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,signOut,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js';
import {getFirestore,doc,getDocFromServer,runTransaction,onSnapshot,serverTimestamp} from 'https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js';
const app=initializeApp({apiKey:'AIzaSyBiuZFCGHDMKCLhpHSLBtWscHvDgfe6k00',authDomain:'relevamiento-docente.firebaseapp.com',projectId:'relevamiento-docente',storageBucket:'relevamiento-docente.firebasestorage.app',messagingSenderId:'603282976767',appId:'1:603282976767:web:7eafb4a57829816cb641ca'});
const auth=getAuth(app), store=getFirestore(app), ref=doc(store,'relevamiento','base');
const email='facultad@derecho.uncu.edu.ar';
export function authorized(u){return !!u&&u.email===email&&u.emailVerified;}
export function watchAuth(cb){return onAuthStateChanged(auth,cb);}
export function login(){const p=new GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});return signInWithPopup(auth,p);}
export function logout(){return signOut(auth);}
function unpack(s){return s.exists()?{revision:s.data().revision,data:JSON.parse(s.data().payload)}:{revision:0,data:null};}
export async function read(){return unpack(await getDocFromServer(ref));}
export function watch(cb,err){return onSnapshot(ref,{includeMetadataChanges:true},s=>{if(!s.metadata.fromCache&&!s.metadata.hasPendingWrites)cb(unpack(s));},err);}
export async function write(data,expected){const u=auth.currentUser;if(!authorized(u))throw Error('Cuenta no autorizada');const payload=JSON.stringify(data);if(new TextEncoder().encode(payload).length>850000)throw Error('La base supera el límite de tamaño de esta versión. Exportá un respaldo.');return runTransaction(store,async tx=>{const s=await tx.get(ref);const current=s.exists()?s.data().revision:0;if(current!==expected)throw Error('Otra sesión modificó la base. Se actualizará la vista; repetí tu cambio.');tx.set(ref,{payload,revision:expected+1,updatedAt:serverTimestamp(),updatedBy:u.email});return expected+1;});}
