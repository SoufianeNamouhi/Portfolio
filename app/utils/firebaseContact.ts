import { getApps, initializeApp } from 'firebase/app'
import type { FirebaseOptions } from 'firebase/app'
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore/lite'

interface ContactRequest {
  name: string
  email: string
  subject: string
  message: string
  company: string
  locale: 'en' | 'fr'
}

export async function submitFirebaseContact(request: ContactRequest) {
  if (request.company.trim()) return

  const appName = 'portfolio-contact'
  let app = getApps().find((entry) => entry.name === appName)

  if (!app) {
    const response = await fetch('/__/firebase/init.json')
    if (!response.ok) throw new Error('Firebase Hosting configuration is unavailable.')

    const config: FirebaseOptions = await response.json()
    if (config.projectId !== 'portfolio-namouhi-soufiane' || !config.apiKey || !config.appId) {
      throw new Error('Firebase Hosting returned unexpected contact configuration.')
    }

    app = initializeApp(config, appName)
  }

  await addDoc(collection(getFirestore(app), 'contactRequests'), {
    name: request.name.trim(),
    email: request.email.trim(),
    subject: request.subject.trim(),
    message: request.message.trim(),
    status: 'new',
    locale: request.locale,
    page: window.location.pathname,
    createdAt: serverTimestamp(),
  })
}
