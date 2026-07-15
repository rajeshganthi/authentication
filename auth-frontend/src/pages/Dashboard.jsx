import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import api from '../services/api';
import { FiLogOut, FiUser, FiMail, FiShield, FiClock } from 'react-icons/fi';

const Dashboard = () => {
  const { user, logout, persistenceType } = useContext(AuthContext);
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState(null);
  const [loadingProfile, setLoadingProfile] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get('/api/users/profile');
        setProfileData(response.data);
      } catch (error) {
        console.error('Failed to load user profile:', error);
        addToast('Failed to fetch profile details from backend API', 'error');
      } finally {
        setLoadingProfile(false);
      }
    };

    fetchProfile();
  }, [addToast]);

  const handleLogoutClick = () => {
    logout();
    addToast('Logged out successfully', 'info');
    navigate('/login');
  };

  const displayUser = profileData || user;

  return (
    <div className="min-h-screen bg-slate-950 text-white relative overflow-hidden flex flex-col justify-between">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-violet-600/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-indigo-600/5 blur-[120px] pointer-events-none"></div>

      {/* Navigation Header */}
      <header className="border-b border-slate-900 bg-slate-950/70 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center font-bold text-white shadow-lg shadow-violet-500/25">
              A
            </div>
            <span className="font-extrabold text-xl bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
              AuthApp
            </span>
          </div>

          <button
            onClick={handleLogoutClick}
            className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700 font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer text-sm"
          >
            <FiLogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow max-w-4xl w-full mx-auto px-4 py-12 relative z-10">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent animate-fade-in">
            Welcome back, {displayUser?.fullName}!
          </h1>
          <p className="text-slate-400 mt-2 text-sm sm:text-base">
            You have successfully authenticated using JWT tokens and Spring Security.
          </p>
        </div>

        {/* Dashboard Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* User Profile Card */}
          <div className="md:col-span-2 glass rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold border-b border-slate-800/80 pb-4 mb-6 flex items-center gap-2 text-slate-200">
                <FiUser className="text-violet-500 w-5 h-5" />
                Profile Identity
              </h3>

              {loadingProfile ? (
                <div className="space-y-4 animate-pulse py-4">
                  <div className="h-4 bg-slate-800 rounded w-1/3"></div>
                  <div className="h-4 bg-slate-800 rounded w-2/3"></div>
                  <div className="h-4 bg-slate-800 rounded w-1/2"></div>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Name field */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-905 pb-4">
                    <span className="text-slate-400 text-sm font-medium">Full Name</span>
                    <span className="text-white font-semibold text-base mt-1 sm:mt-0">{displayUser?.fullName}</span>
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-905 pb-4">
                    <span className="text-slate-400 text-sm font-medium flex items-center gap-1.5">
                      <FiMail className="w-4 h-4 text-slate-500" />
                      Email Address
                    </span>
                    <span className="text-white font-semibold text-base mt-1 sm:mt-0 break-all">{displayUser?.email}</span>
                  </div>

                  {/* Role field */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-2">
                    <span className="text-slate-400 text-sm font-medium flex items-center gap-1.5">
                      <FiShield className="w-4 h-4 text-slate-500" />
                      Assigned Role
                    </span>
                    <span className="mt-1.5 sm:mt-0 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-violet-500/10 border border-violet-500/30 text-violet-400">
                      {displayUser?.role}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 pt-4 border-t border-slate-900/80 flex items-center gap-2 text-xs text-slate-500">
              <FiClock className="w-3.5 h-3.5" />
              <span>Token Persistence mode: </span>
              <span className="font-semibold text-slate-400 uppercase">{persistenceType} Storage</span>
            </div>
          </div>

          {/* Security Status Card */}
          <div className="glass rounded-2xl p-6 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold border-b border-slate-800/80 pb-4 mb-6 flex items-center gap-2 text-slate-200">
                <FiShield className="text-emerald-500 w-5 h-5" />
                Security Credentials
              </h3>

              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-900">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    JWT Session Active
                  </div>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                    A valid, digitally-signed JWT is currently stored in your client's web storage and attached to Axios request headers.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-slate-900">
                  <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1 flex items-center gap-1.5">
                    <FiShield className="w-4 h-4 text-indigo-400" />
                    Role-Based Access
                  </div>
                  <p className="text-slate-400 text-xs mt-2 leading-relaxed">
                    Your account holds user-level permissions to read profile configurations.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 text-center">
              <span className="inline-block text-[10px] uppercase font-bold text-slate-600 tracking-widest">
                Protected Session
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-6 bg-slate-950/20 text-center text-slate-600 text-xs relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 AuthApp Authentication System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Dashboard;
