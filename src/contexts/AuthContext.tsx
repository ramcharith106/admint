// 🔁 AuthContext.tsx (FULL FILE)

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User as FirebaseUser,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, googleProvider, db } from '../config/firebase';

interface User {
  id: string;
  email: string;
  name: string;
  businessName?: string;
  phone?: string;
  plan: 'free' | 'pro' | 'enterprise';
  avatar?: string;
  createdAt: string;
  lastLogin: string;
  isVerified: boolean;
  provider: 'email' | 'google';
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  signup: (data: SignupData) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (data: Partial<User>) => Promise<{ success: boolean; error?: string }>;
  isAuthenticated: boolean;
  upgradeToPro: () => Promise<void>;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  businessName?: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const createUserProfile = async (firebaseUser: FirebaseUser, additionalData?: any): Promise<User> => {
    const userRef = doc(db, 'users', firebaseUser.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      const userData: User = {
        id: firebaseUser.uid,
        email: firebaseUser.email!,
        name: additionalData?.name || firebaseUser.displayName || 'User',
        businessName: additionalData?.businessName,
        phone: additionalData?.phone || firebaseUser.phoneNumber,
        plan: 'free',
        avatar: firebaseUser.photoURL,
        createdAt: new Date().toISOString(),
        lastLogin: new Date().toISOString(),
        isVerified: firebaseUser.emailVerified,
        provider: additionalData?.provider || (firebaseUser.providerData[0]?.providerId === 'google.com' ? 'google' : 'email')
      };

      await setDoc(userRef, userData);
      localStorage.setItem('user', JSON.stringify(userData)); // ✅ save
      return userData;
    } else {
      const existingData = userSnap.data() as User;
      const updatedData = {
        ...existingData,
        lastLogin: new Date().toISOString(),
        isVerified: firebaseUser.emailVerified,
        avatar: firebaseUser.photoURL || existingData.avatar
      };

      await updateDoc(userRef, {
        lastLogin: updatedData.lastLogin,
        isVerified: updatedData.isVerified,
        avatar: updatedData.avatar
      });

      localStorage.setItem('user', JSON.stringify(updatedData)); // ✅ save
      return updatedData;
    }
  };

  const upgradeToPro = async (): Promise<void> => {
    if (!user) return;

    try {
      const userRef = doc(db, 'users', user.id);
      await updateDoc(userRef, { plan: 'pro' });
      const updatedUser = { ...user, plan: 'pro' };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser)); // ✅ update
    } catch (error) {
      console.error('❌ Failed to upgrade user:', error);
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setIsLoading(true);

      if (firebaseUser) {
        try {
          const userData = await createUserProfile(firebaseUser);
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData)); // ✅ store on auth
        } catch (error) {
          console.error('Error creating user profile:', error);
          setUser(null);
        }
      } else {
        setUser(null);
        localStorage.removeItem('user'); // ✅ clear
      }

      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await createUserProfile(result.user, { provider: 'email' });
      return { success: true };
    } catch (error: any) {
      let errorMessage = 'Login failed. Please try again.';
      switch (error.code) {
        case 'auth/user-not-found':
          errorMessage = 'No account found with this email address.';
          break;
        case 'auth/wrong-password':
          errorMessage = 'Incorrect password. Please try again.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address.';
          break;
        case 'auth/user-disabled':
          errorMessage = 'This account has been disabled.';
          break;
        case 'auth/too-many-requests':
          errorMessage = 'Too many failed attempts. Please try again later.';
          break;
        case 'auth/invalid-credential':
          errorMessage = 'Invalid email or password.';
          break;
      }
      return { success: false, error: errorMessage };
    }
  };

  const loginWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await createUserProfile(result.user, { provider: 'google' });
      return { success: true };
    } catch (error: any) {
      let errorMessage = 'Google login failed. Please try again.';
      switch (error.code) {
        case 'auth/popup-closed-by-user':
          errorMessage = 'Login cancelled. Please try again.';
          break;
        case 'auth/popup-blocked':
          errorMessage = 'Popup blocked. Please allow popups and try again.';
          break;
        case 'auth/account-exists-with-different-credential':
          errorMessage = 'An account already exists with this email using a different sign-in method.';
          break;
      }
      return { success: false, error: errorMessage };
    }
  };

  const signup = async (data: SignupData) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, data.email, data.password);
      await updateProfile(result.user, { displayName: data.name });
      await createUserProfile(result.user, {
        name: data.name,
        businessName: data.businessName,
        phone: data.phone,
        provider: 'email'
      });
      return { success: true };
    } catch (error: any) {
      let errorMessage = 'Signup failed. Please try again.';
      switch (error.code) {
        case 'auth/email-already-in-use':
          errorMessage = 'An account already exists with this email address.';
          break;
        case 'auth/invalid-email':
          errorMessage = 'Invalid email address.';
          break;
        case 'auth/weak-password':
          errorMessage = 'Password should be at least 6 characters.';
          break;
        case 'auth/operation-not-allowed':
          errorMessage = 'Email/password accounts are not enabled.';
          break;
      }
      return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      localStorage.removeItem('user'); // ✅ cleanup
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await sendPasswordResetEmail(auth, email);
      return { success: true };
    } catch (error: any) {
      let errorMessage = 'Failed to send reset email. Please try again.';
      if (error.code === 'auth/user-not-found') errorMessage = 'No account found with this email address.';
      if (error.code === 'auth/invalid-email') errorMessage = 'Invalid email address.';
      return { success: false, error: errorMessage };
    }
  };

  const updateUserProfile = async (data: Partial<User>) => {
    if (!user) return { success: false, error: 'Not authenticated' };
    try {
      const userRef = doc(db, 'users', user.id);
      await updateDoc(userRef, data);
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem('user', JSON.stringify(updated)); // ✅ save updated user
      return { success: true };
    } catch {
      return { success: false, error: 'Failed to update profile' };
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    login,
    loginWithGoogle,
    signup,
    logout,
    resetPassword,
    updateProfile: updateUserProfile,
    isAuthenticated: !!user,
    upgradeToPro
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
