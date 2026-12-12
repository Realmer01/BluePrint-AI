"use client"
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { auth } from '@/configs/firebaseConfig'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const errorMessage = (code?: string) => {
    if (code === 'auth/invalid-credential') return 'Wrong email or password.';
    if (code === 'auth/too-many-requests') return 'Too many attempts. Wait a few minutes and try again.';
    if (code === 'auth/invalid-email') return 'That email address is not valid.';
    if (code === 'auth/operation-not-allowed') return 'Email/password sign-in is not enabled in Firebase.';
    return `Sign-in failed${code ? ` (${code})` : ''}.`;
}

function TestLoginForm() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Already signed in: go straight to the dashboard
    useEffect(() => {
        auth.authStateReady().then(() => {
            if (auth.currentUser) router.replace('/dashboard');
        })
    }, [])

    const onSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        setError('');
        setLoading(true);
        try {
            // Default local persistence, so the session survives reloads like a Google sign-in.
            // The dashboard creates the user's database row on first visit, same as for Google.
            await signInWithEmailAndPassword(auth, email.trim(), password);
            router.replace('/dashboard');
        } catch (e: any) {
            // Only the error code is logged, never the password
            console.warn('Test sign-in failed:', e?.code);
            const message = errorMessage(e?.code);
            setError(message);
            toast.error(message);
            setLoading(false);
        }
    }

    return (
        <div className='min-h-screen flex items-center justify-center bg-gray-50 px-4'>
            <form onSubmit={onSubmit} className='w-full max-w-sm bg-white border rounded-xl p-8 shadow-sm'>
                <h1 className='text-2xl font-bold'>Test sign-in</h1>
                <p className='text-sm text-gray-500 mt-1'>For automated testing only</p>

                <div className='mt-6 space-y-4'>
                    <div className='space-y-1.5'>
                        <label htmlFor='email' className='text-sm font-medium'>Email</label>
                        <Input id='email' name='email' type='email' placeholder='Email' autoComplete='username'
                            required value={email} onChange={(e) => setEmail(e.target.value)} />
                    </div>
                    <div className='space-y-1.5'>
                        <label htmlFor='password' className='text-sm font-medium'>Password</label>
                        <Input id='password' name='password' type='password' placeholder='Password' autoComplete='current-password'
                            required value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                </div>

                {error && <p role='alert' className='mt-4 text-sm text-red-600'>{error}</p>}

                <Button type='submit' className='w-full mt-6' disabled={loading}>
                    {loading && <Loader2 className='animate-spin' />}
                    Sign in
                </Button>
            </form>
        </div>
    )
}

export default TestLoginForm
