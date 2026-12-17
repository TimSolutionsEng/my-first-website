import { initializeApp } from 'firebase/app'

const firebaseConfig = {
  apiKey: "AIzaSyC5j-qyB7gkOh7R_DxyiNgaX4gO4OqvcOU",
  authDomain: "divine-harvesters-church.firebaseapp.com",
  projectId: "divine-harvesters-church",
  storageBucket: "divine-harvesters-church.firebasestorage.app",
  messagingSenderId: "198455617791",
  appId: "1:198455617791:web:30a247de772641dcf0c4ca"
}

const app = initializeApp(firebaseConfig)
export default app