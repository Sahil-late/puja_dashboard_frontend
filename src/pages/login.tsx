import { useState, useEffect } from 'react'
import ToastAlert from '../utils/toastAlert'
import type { FormEvent } from 'react';
import { ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router-dom';


import {
    ArrowRight,
    Eye,
    EyeOff,
    Flower2,
    LockKeyhole,
    Mail,
    ShieldCheck,
    Sparkles,
} from 'lucide-react'
import { FetchData } from '../utils/fetchData';

function Login() {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)
    const [message, setMessage] = useState('')
    const [form, setForm] = useState({ email: '', password: '' })

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        try {
            const res = await fetch(`${import.meta.env.VITE_BACKEND_URI}/admin/login`, {
                method: 'POST',
                credentials:'include',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(form)
            });

            const { msg,location } = await res.json()
            if (res.ok) {
                   ToastAlert({ msg, type: 'success',autoClose:1000,theme:'dark' })
                   setTimeout(()=>{
                    navigate(location)
                   },1500)
                   return
                }
            return ToastAlert({ msg, type: 'warning' })
        } catch (error: any) {
            ToastAlert({ msg: error?.message, type: 'error' });
        }
    };
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: value
        }));
    };

    useEffect(() => {        
        const me = async () => {
            try {
                const res = await FetchData('auth/me',{
                    method:'get',
                    headers:{
                        'Content-Type':'application/json'
                    }
                })    
                            
                const { msg, location} = await res.json()                
                if (res.ok) {
                   ToastAlert({ msg, type: 'success',autoClose:1000,theme:'dark' })
                   setTimeout(()=>{
                    navigate(location)
                   },1500)
                   return
                }
                return ToastAlert({ msg, type: 'warning' })
            } catch (error: any) {
                ToastAlert({ msg: error?.message, type: 'error' });
            }
        }
        me()
    }, [])


    return (
        <main className="relative flex h-dvh items-center justify-center overflow-hidden bg-[#1c1506] px-3 py-3 text-[#30251d] sm:px-8">
            <div aria-hidden="true" className="pointer-events-none absolute -left-24 -top-28 h-80 w-80 rounded-full bg-amber-200/30 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-36 -right-20 h-96 w-96 rounded-full bg-orange-200/30 blur-3xl" />

            <div className="relative grid w-full max-w-5xl overflow-hidden rounded-4xl bg-[rgba(38,35,35,0.4)] shadow-[0_28px_90px_-38px_rgba(74,45,24,0.35)] md:min-h-[640px] md:grid-cols-2">
                <section className="flex flex-col justify-center px-6 py-10 sm:px-12 sm:py-14 lg:px-16">
                    <div className="mb-9 flex items-center gap-3">
                        <img className="h-12 w-12 object-contain invert" src="/logo_icon.png" alt="Puja Dashboard admin portal" />
                        <div>
                            <p className="text-sm font-bold tracking-wide text-[#ac9080]">PUJA DASHBOARD</p>
                            <p className="mt-0.5 text-xs text-amber-600">Administrator portal</p>
                        </div>
                    </div>

                    <div className="mb-8">
                        <p className="mb-3 inline-flex items-center gap-2 rounded-full text-gray-700 px-3 py-1.5 text-xs font-semibold bg-red-200">
                            <Sparkles size={14} aria-hidden="true" />
                            Administrator access
                        </p>
                        <h1 className="text-3xl font-semibold tracking-tight text-stone-200 sm:text-4xl">
                            Admin sign in
                        </h1>
                        <p className="mt-3 text-sm leading-6 text-yellow-600">
                            Sign in with your administrator credentials to manage temple bookings and operations.
                        </p>
                    </div>

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor="email" className="mb-2 block text-sm font-medium text-yellow-500">
                                Email address
                            </label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} aria-hidden="true" />
                                <input
                                    autoComplete="email"
                                    className="w-full rounded-xl border border-stone-200 bg-stone-50 py-3.5 pl-15 pr-4 text-sm outline-none transition placeholder:text-stone-400 focus:border-amber-700 focus:bg-white focus:ring-4 focus:ring-amber-700/10"
                                    id="email"
                                    name="email"
                                    placeholder="you@temple.org"
                                    required
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => handleChange(e)}
                                />
                            </div>
                        </div>

                        <div>
                            <div className="mb-2 flex items-center justify-between">
                                <label htmlFor="password" className="block text-sm font-medium text-red-200">
                                    Password
                                </label>
                                <button
                                    className="text-xs font-semibold text-amber-800 transition hover:text-amber-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
                                    onClick={() => setMessage('Password recovery is not connected yet. Please contact your administrator.')}
                                    type="button"
                                >
                                    Forgot password?
                                </button>
                            </div>
                            <div className="relative">
                                <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} aria-hidden="true" />
                                <input
                                    autoComplete="current-password"
                                    className="w-full rounded-xl border border-stone-200 bg-stone-50 py-3.5 pl-15 pr-12 text-sm outline-none transition placeholder:text-stone-400 focus:border-amber-700 focus:bg-white focus:ring-4 focus:ring-amber-700/10"
                                    id="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    required
                                    type={showPassword ? 'text' : 'password'}
                                    value={form.password}
                                    onChange={(e) => handleChange(e)}
                                />
                                <button
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                    aria-pressed={showPassword}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-stone-400 transition hover:text-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
                                    onClick={() => setShowPassword((visible) => !visible)}
                                    type="button"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <label className="flex w-fit cursor-pointer items-center gap-2.5 text-sm text-stone-100">
                            <input
                                className="h-4 w-4 rounded border-stone-800 accent-amber-400 focus:ring-amber-100"
                                name="remember"
                                type="checkbox"
                            />
                            Remember me
                        </label>

                        <button
                            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#754624] px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber-950/10 transition hover:bg-[#60391e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
                            type="submit"
                        >
                            Sign in
                            <ArrowRight className="transition-transform group-hover:translate-x-1" size={17} aria-hidden="true" />
                        </button>
                        {message && (
                            <p className="rounded-lg bg-amber-50 px-3 py-2.5 text-sm text-amber-900" role="status">
                                {message}
                            </p>
                        )}
                    </form>

                    <div className="mt-8 flex items-center justify-center gap-2 border-t border-stone-100 pt-5 text-xs text-yellow-400">
                        <ShieldCheck size={15} className="text-amber-600" aria-hidden="true" />
                        Secure access for temple administrators
                    </div>
                </section>

                <aside className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#48291e] via-[#704326] to-[#a56a2e] p-10 text-white md:flex lg:p-14">
                    <div aria-hidden="true" className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10" />
                    <div aria-hidden="true" className="absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />
                    <div aria-hidden="true" className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full border border-white/10" />

                    <div className="relative flex items-center gap-2 text-sm font-medium text-amber-100/90">
                        <Flower2 size={19} aria-hidden="true" />
                        Devotion, thoughtfully organized
                    </div>

                    <div className="relative py-12">
                        <div className="mb-7 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-amber-100 shadow-inner">
                            <Flower2 size={34} strokeWidth={1.5} aria-hidden="true" />
                        </div>
                        <h2 className="max-w-sm text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">
                            Make space for what matters.
                        </h2>
                        <p className="mt-5 max-w-sm text-sm leading-7 text-orange-50/75">
                            A calmer way to coordinate puja bookings, support devotees, and care for your community.
                        </p>
                    </div>

                    <p className="relative text-xs text-orange-100/60">A little more ease in every day of service.</p>
                </aside>
            </div>
            <ToastContainer />
        </main>
    )
}

export default Login
