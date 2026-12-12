import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import TestLoginForm from './TestLoginForm'

// Email/password sign-in for automated test browsers, which can't complete the Google popup.
// Off unless NEXT_PUBLIC_ENABLE_TEST_LOGIN=true; otherwise this route is a plain 404.
export const metadata: Metadata = {
    title: 'Test sign-in',
    robots: { index: false, follow: false },
}

export default function TestLoginPage() {
    if (process.env.NEXT_PUBLIC_ENABLE_TEST_LOGIN !== 'true') notFound();
    return <TestLoginForm />
}
