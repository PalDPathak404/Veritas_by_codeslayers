'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Shield, Lock, Mail } from 'lucide-react';

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        username: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || 'Invalid credentials');
                setIsLoading(false);
                return;
            }

            // Redirect to dashboard
            router.push('/');
            router.refresh();
        } catch (err) {
            setError('An error occurred. Please try again.');
            setIsLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="login-container" style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--spacing-md)',
            background: 'var(--color-bg)',
            backgroundImage: `
                radial-gradient(circle at 100% 0%, hsla(var(--secondary-hsl), 0.15) 0%, transparent 50%),
                radial-gradient(circle at 0% 0%, hsla(var(--primary-hsl), 0.15) 0%, transparent 50%)
            `,
            backgroundAttachment: 'fixed',
        }}>
            <div className="login-card" style={{
                width: '100%',
                maxWidth: '440px',
                background: 'hsla(var(--surface-hsl), 0.6)',
                backdropFilter: 'blur(12px)',
                border: '1px solid var(--color-border)',
                borderRadius: '1.25rem',
                padding: 'var(--spacing-lg)',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            }}>
                {/* Header */}
                <div style={{ marginBottom: 'var(--spacing-lg)', textAlign: 'center' }}>
                    <div style={{ 
                        display: 'flex', 
                        alignItems: 'center', 
                        justifyContent: 'center', 
                        gap: '0.75rem',
                        marginBottom: 'var(--spacing-sm)'
                    }}>
                        <Shield size={32} style={{ color: 'hsl(var(--primary-hsl))' }} />
                        <h1 className="text-4xl font-bold text-gradient">
                            VERITAS
                        </h1>
                    </div>
                    <p className="text-sm text-muted" style={{ marginTop: '0.5rem' }}>
                        Regulatory Intelligence Platform
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ marginBottom: 'var(--spacing-md)' }}>
                    {/* Error Message */}
                    {error && (
                        <div style={{
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            color: '#ef4444',
                            fontSize: '0.875rem',
                            marginBottom: 'var(--spacing-md)',
                            textAlign: 'center',
                        }}>
                            {error}
                        </div>
                    )}

                    {/* Username/Email Field */}
                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                        <label htmlFor="username" className="text-xs text-muted font-bold uppercase" style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                        }}>
                            Email / Username
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Mail size={18} style={{
                                position: 'absolute',
                                left: '1rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: 'var(--color-text-muted)',
                                pointerEvents: 'none',
                            }} />
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 3rem',
                                    background: 'hsla(var(--surface-hsl), 0.5)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: '0.75rem',
                                    color: 'var(--color-text)',
                                    fontSize: '0.95rem',
                                    outline: 'none',
                                    transition: 'all 0.3s ease',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = 'hsl(var(--primary-hsl))';
                                    e.target.style.background = 'hsla(var(--surface-hsl), 0.8)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'var(--color-border)';
                                    e.target.style.background = 'hsla(var(--surface-hsl), 0.5)';
                                }}
                                placeholder="Enter your email or username"
                            />
                        </div>
                    </div>

                    {/* Password Field */}
                    <div style={{ marginBottom: 'var(--spacing-md)' }}>
                        <label htmlFor="password" className="text-xs text-muted font-bold uppercase" style={{
                            display: 'block',
                            marginBottom: '0.5rem',
                        }}>
                            Password
                        </label>
                        <div style={{ position: 'relative' }}>
                            <Lock size={18} style={{
                                position: 'absolute',
                                left: '1rem',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                color: 'var(--color-text-muted)',
                                pointerEvents: 'none',
                            }} />
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                                style={{
                                    width: '100%',
                                    padding: '0.75rem 1rem 0.75rem 3rem',
                                    background: 'hsla(var(--surface-hsl), 0.5)',
                                    border: '1px solid var(--color-border)',
                                    borderRadius: '0.75rem',
                                    color: 'var(--color-text)',
                                    fontSize: '0.95rem',
                                    outline: 'none',
                                    transition: 'all 0.3s ease',
                                }}
                                onFocus={(e) => {
                                    e.target.style.borderColor = 'hsl(var(--primary-hsl))';
                                    e.target.style.background = 'hsla(var(--surface-hsl), 0.8)';
                                }}
                                onBlur={(e) => {
                                    e.target.style.borderColor = 'var(--color-border)';
                                    e.target.style.background = 'hsla(var(--surface-hsl), 0.5)';
                                }}
                                placeholder="Enter your password"
                            />
                        </div>
                    </div>

                    {/* Forgot Password Link */}
                    <div style={{ marginBottom: 'var(--spacing-md)', textAlign: 'right' }}>
                        <a href="#" className="text-xs text-muted" style={{
                            textDecoration: 'none',
                            transition: 'color 0.2s ease',
                        }}
                        onMouseEnter={(e) => e.target.style.color = 'var(--color-text)'}
                        onMouseLeave={(e) => e.target.style.color = 'var(--color-text-muted)'}
                        >
                            Forgot password?
                        </a>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="btn btn-primary"
                        style={{
                            width: '100%',
                            opacity: isLoading ? 0.7 : 1,
                            cursor: isLoading ? 'not-allowed' : 'pointer',
                        }}
                    >
                        {isLoading ? 'Signing in...' : 'Sign in'}
                    </button>
                </form>

                {/* Microcopy */}
                <p className="text-xs text-muted" style={{
                    textAlign: 'center',
                    marginBottom: 'var(--spacing-md)',
                    lineHeight: '1.5',
                }}>
                    Access restricted to authorized regulatory and compliance personnel.
                </p>

                {/* Status Indicator */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.5rem',
                    paddingTop: 'var(--spacing-md)',
                    borderTop: '1px solid var(--color-border)',
                }}>
                    <span style={{
                        width: '6px',
                        height: '6px',
                        background: '#34d399',
                        borderRadius: '50%',
                        boxShadow: '0 0 6px #34d399',
                    }}></span>
                    <span className="text-xs text-muted">System operational</span>
                </div>
            </div>
        </div>
    );
}
