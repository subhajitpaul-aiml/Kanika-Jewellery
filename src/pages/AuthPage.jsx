import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShieldCheck, ArrowRight, KeyRound } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { loginUser, showToast } = useStore();

  const isSignup = location.pathname.includes('signup');
  const [step, setStep] = useState('identifier'); // identifier | otp
  const [identifier, setIdentifier] = useState('');
  const [fullName, setFullName] = useState('');
  const [otp, setOtp] = useState(['', '', '', '', '', '']);

  const handleSendOtp = (e) => {
    e.preventDefault();
    if (!identifier.trim()) return;
    setStep('otp');
    showToast('Simulated OTP sent: 123456');
  };

  const handleOtpChange = (idx, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[idx] = val;
    setOtp(next);
    if (val && idx < 5) {
      const nextInput = document.getElementById(`otp-${idx + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleVerifyOtp = (e) => {
    e.preventDefault();
    const code = otp.join('');
    if (code.length < 4) {
      showToast('Enter the 6-digit OTP (e.g., 123456)', 'info');
      return;
    }
    const isEmail = identifier.includes('@');
    loginUser({
      name: fullName.trim() || 'Ananya Sharma',
      email: isEmail ? identifier : 'ananya.sharma@example.in',
      phone: !isEmail ? identifier : '+91 98204 51234',
      memberSince: 'Nov 2024',
      tier: 'Kanika Privé Gold',
    });
    navigate('/account');
  };

  return (
    <div className="bg-[#FDFBF7] min-h-[80vh] py-12 px-4 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white rounded-3xl border border-[#E9DFD1] overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-xl">
        {/* Left Editorial Side */}
        <div className="md:col-span-5 relative min-h-[240px] bg-[#231917] text-white flex flex-col justify-end p-8">
          <img
            src="/images/hero-bridal.jpg"
            alt="Kanika Privé"
            className="absolute inset-0 w-full h-full object-cover opacity-55"
          />
          <div className="relative z-10 space-y-2">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF63] font-semibold">
              Kanika Privé Membership
            </p>
            <h2 className="font-serif text-3xl font-semibold leading-tight">
              Your Personal Vault of Timeless Treasures
            </h2>
            <p className="text-xs text-[#E5D9CC] leading-relaxed">
              Manage orders, synced wishlists, appointment bookings, and priority gold rate alerts.
            </p>
          </div>
        </div>

        {/* Right Form Side */}
        <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-center">
          <div className="flex items-center gap-4 mb-6 border-b border-[#EFE6D8] pb-3 text-sm font-semibold">
            <Link
              to="/login"
              className={!isSignup ? 'text-[#832729] border-b-2 border-[#832729] pb-3 -mb-[13px]' : 'text-[#7B6E66]'}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className={isSignup ? 'text-[#832729] border-b-2 border-[#832729] pb-3 -mb-[13px]' : 'text-[#7B6E66]'}
            >
              Create Account
            </Link>
          </div>

          {step === 'identifier' ? (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">
                  {isSignup ? 'Join Kanika Privé' : 'Welcome Back'}
                </h1>
                <p className="text-sm text-[#6E635D] mt-1">
                  Enter your mobile number or email to receive a one-time verification code.
                </p>
              </div>

              {isSignup && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B4F49] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ananya Sharma"
                    className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm focus:outline-none focus:border-[#832729]"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#5B4F49] mb-1.5">
                  Mobile Number or Email
                </label>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="+91 98204 51234 or ananya@example.in"
                  className="w-full h-11 px-4 rounded-xl bg-[#FAF6F0] border border-[#DFD3C3] text-sm focus:outline-none focus:border-[#832729]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                Request OTP <ArrowRight className="w-4 h-4" />
              </button>

              <p className="text-[11px] text-[#7B6E66] flex items-center gap-1.5 pt-2">
                <ShieldCheck className="w-4 h-4 text-[#B68938] shrink-0" />
                Prototype Notice: Simulated authentication — no real SMS or password stored.
              </p>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#832729] mb-2">
                  <KeyRound className="w-4 h-4" /> OTP Verification
                </div>
                <h1 className="font-serif text-3xl font-semibold text-[#2B2420]">Verify Your Identity</h1>
                <p className="text-sm text-[#6E635D] mt-1">
                  Enter the 6-digit OTP sent to <strong className="text-[#2B2420]">{identifier}</strong>. (Demo code:{' '}
                  <button
                    type="button"
                    onClick={() => setOtp(['1', '2', '3', '4', '5', '6'])}
                    className="text-[#832729] font-semibold underline"
                  >
                    123456
                  </button>
                  )
                </p>
              </div>

              <div className="flex gap-2.5 justify-between max-w-xs">
                {otp.map((digit, i) => (
                  <input
                    key={i}
                    id={`otp-${i}`}
                    type="text"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(i, e.target.value)}
                    className="w-11 h-12 text-center text-lg font-bold rounded-xl bg-[#FAF6F0] border border-[#D7C3A8] focus:outline-none focus:border-[#832729]"
                  />
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 h-12 rounded-full bg-[#832729] hover:bg-[#631B1D] text-white text-sm font-semibold transition-colors"
                >
                  Verify & Continue
                </button>
                <button
                  type="button"
                  onClick={() => setStep('identifier')}
                  className="px-5 h-12 rounded-full border border-[#D7C3A8] text-xs font-semibold text-[#2B2420]"
                >
                  Back
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
