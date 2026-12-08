export const friendlyError = (err: any): string => {
  switch (err?.code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found': return 'Wrong email or password'
    case 'auth/email-already-in-use': return 'This email is already registered'
    case 'auth/weak-password': return 'Password must be at least 6 characters'
    case 'auth/invalid-email': return 'Please enter a valid email'
    case 'auth/network-request-failed': return 'No internet connection'
    case 'auth/too-many-requests': return 'Too many attempts. Please wait and try again'
    case 'permission-denied': return 'Not allowed. Check your Firestore rules'
    default: return err?.message ?? 'Something went wrong'
  }
}
