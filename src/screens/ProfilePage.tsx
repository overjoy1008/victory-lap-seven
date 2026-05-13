import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Camera, Shield, User } from 'lucide-react';
import { BackToDashboardLink } from '../components/ui/BackToDashboardLink';
import { Button } from '../components/ui/Button';
import { cn } from '../lib/utils';
import { useAuth } from '../lib/auth/AuthContext';
import { getFirebaseStorage, getFirebaseAuth } from '../lib/firebase/client';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';

const RANK_DATA = [
  { name: 'BRONZE', color: '#FF7F50', threshold: '0 - 1,000 EXP' },
  { name: 'SILVER', color: '#C0C0C0', threshold: '1,001 - 3,000 EXP' },
  { name: 'GOLD', color: '#FFD700', threshold: '3,001 - 7,000 EXP' },
  { name: 'PLATINUM', color: '#E0B0FF', threshold: '7,001 - 15,000 EXP' },
  { name: 'DIAMOND', color: '#87CEEB', threshold: '15,001 - 30,000 EXP' },
  { name: 'LEGEND', color: '#FF4D4D', threshold: '30,001+ EXP' },
];

const COURSE_HISTORY = [
  { name: 'LINEAR ALGEBRA II', grade: 'A+', semester: '2025 Winter' },
  { name: 'GPU ARCHITECTURE', grade: 'A', semester: '2026 Spring' },
  { name: 'CLASSICAL MECHANICS', grade: 'B+', semester: '2025 Summer' },
  { name: 'DATA STRUCTURES', grade: 'A+', semester: '2025 Spring' },
  { name: 'ALGORITHM DESIGN', grade: 'A', semester: '2025 Fall' },
];

export const ProfilePage = () => {
  const { logout, profile, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = React.useState(profile?.fullName || 'Runner');
  const [profileImage, setProfileImage] = React.useState(profile?.photoURL || '');
  const [uploadStatus, setUploadStatus] = React.useState('');
  const [isUploading, setIsUploading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const currentRank = (profile?.tier || 'Bronze').toUpperCase();

  React.useEffect(() => {
    setName(profile?.fullName || 'Runner');
    setProfileImage(profile?.photoURL || '');
  }, [profile?.fullName, profile?.photoURL]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (!file || !profile) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      setUploadStatus('Please choose an image file.');
      e.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadStatus('Profile image must be 5 MB or smaller.');
      e.target.value = '';
      return;
    }

    setIsUploading(true);
    setUploadStatus('Uploading image...');

    try {
      const auth = getFirebaseAuth();
      const currentUser = auth.currentUser;

      if (!currentUser) {
        throw new Error('Login required.');
      }

      const storage = getFirebaseStorage();
      const imageRef = ref(storage, `users/${profile.uid}/profile-image`);

      await uploadBytes(imageRef, file, {
        contentType: file.type,
        cacheControl: 'no-store',
      });

      const photoURL = await getDownloadURL(imageRef);
      const idToken = await currentUser.getIdToken();
      const response = await fetch('/api/auth/profile-photo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${idToken}`,
        },
        body: JSON.stringify({ photoURL }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(data?.message || 'Failed to update profile image.');
      }

      setProfileImage(photoURL);
      updateProfile({ photoURL });
      setUploadStatus('Profile image updated.');
    } catch (error) {
      setUploadStatus(error instanceof Error ? error.message : 'Failed to upload profile image.');
    } finally {
      setIsUploading(false);
      e.target.value = '';
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="min-h-screen bg-vls-black text-vls-white font-sans selection:bg-vls-red selection:text-white p-6 sm:p-12">
      <div className="film-grain" />

      <div className="flex flex-col items-center gap-16">
        <nav className="flex w-full max-w-7xl justify-between items-center">
          <BackToDashboardLink />
          <Button
            type="button"
            size="sm"
            onClick={handleLogout}
            className="px-4 py-2.5 text-[11px]"
          >
            Log Out
          </Button>
        </nav>

        <main className="flex w-full max-w-5xl flex-col gap-20">
        {/* Personal Info Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          <div className="flex flex-col gap-6">
            <h3 className="font-mono text-sm text-vls-white/70 tracking-[0.3em] uppercase">Personal Identity</h3>
            <div className="flex justify-center md:justify-start">
              <div className="relative group w-40 h-40">
                <div className="w-full h-full bg-vls-gray border border-vls-white/10 overflow-hidden flex items-center justify-center">
                  {profileImage ? (
                    <img src={profileImage} alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  ) : (
                    <User size={48} className="text-vls-white/20 group-hover:text-vls-red transition-colors" />
                  )}
                </div>
                <button
                  type="button"
                  disabled={isUploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-vls-red/60 opacity-0 transition-opacity group-hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-100"
                >
                  <Camera size={24} className="text-white" />
                  <span className="font-mono text-[8px] text-white/90 uppercase tracking-widest">
                    {isUploading ? 'Uploading...' : 'Update Image'}
                  </span>
                </button>
                <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
              </div>
            </div>
            {uploadStatus && (
              <p className={cn(
                'font-mono text-[11px]',
                uploadStatus === 'Profile image updated.' ? 'text-vls-white/60' : 'text-vls-red',
              )}>
                {uploadStatus}
              </p>
            )}
          </div>

          <div className="md:col-span-2 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <label className="font-mono text-xs text-vls-white/70 uppercase tracking-widest">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-vls-gray border border-vls-white/10 p-4 font-display text-2xl tracking-tighter text-vls-white focus:border-vls-red outline-none transition-colors"
              />
            </div>
            <div className="flex flex-col gap-4 md:hidden">
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs text-vls-white/70 uppercase tracking-widest">Current Rank</label>
                <div className="w-full bg-vls-gray border border-vls-white/10 p-4 font-display text-2xl tracking-tighter text-[#FF7F50]">
                  {currentRank}
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="font-mono text-xs text-vls-white/70 uppercase tracking-widest">Current GPA</label>
                <div className="w-full bg-vls-gray border border-vls-white/10 p-4 font-display text-2xl tracking-tighter text-vls-white">
                  4.1 / 4.5
                </div>
              </div>
            </div>
            <div className="hidden grid-cols-2 gap-6 md:grid">
              <div className="flex flex-col gap-4">
                <label className="font-mono text-xs text-vls-white/70 uppercase tracking-widest">Current Rank</label>
                <div className="w-full bg-vls-gray border border-vls-white/10 p-4 font-display text-2xl tracking-tighter text-[#FF7F50]">
                  {currentRank}
                </div>
              </div>
              <div className="flex flex-col gap-4">
                <label className="font-mono text-xs text-vls-white/70 uppercase tracking-widest">Current GPA</label>
                <div className="w-full bg-vls-gray border border-vls-white/10 p-4 font-display text-2xl tracking-tighter text-vls-white">
                  4.1 / 4.5
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Rank Progression Section */}
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-vls-red" />
            <h3 className="font-display text-sm tracking-widest text-vls-white/60 uppercase">RANK PROGRESSION</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {RANK_DATA.map((rank, i) => (
              <div
                key={i}
                className="bg-vls-gray border border-vls-white/5 p-4 group hover:border-vls-white/20 transition-colors flex items-center gap-4 sm:block"
                style={rank.name === currentRank ? { backgroundColor: rank.color } : undefined}
              >
                <div
                  className="w-8 h-8 flex items-center justify-center"
                  style={{ color: rank.name === currentRank ? '#FFFFFF' : rank.color }}
                >
                  <Shield size={24} />
                </div>
                <div className="flex flex-1 items-center justify-between sm:flex sm:flex-col sm:items-start sm:gap-1">
                  <div
                    className="font-display text-xs tracking-tight"
                    style={{ color: rank.name === currentRank ? '#FFFFFF' : rank.color }}
                  >
                    {rank.name}
                  </div>
                  <div
                    className="font-mono text-[10px] uppercase tracking-tighter"
                    style={{ color: rank.name === currentRank ? 'rgba(255, 255, 255, 0.8)' : 'rgba(255, 255, 255, 0.8)' }}
                  >
                    {rank.threshold}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* GPA Details Section */}
        <section className="flex flex-col gap-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-4 bg-vls-red" />
            <h3 className="font-display text-sm tracking-widest text-vls-white/60 uppercase">ACADEMIC RECORD (GPA)</h3>
          </div>
          <div className="bg-vls-gray border border-vls-white/10 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-vls-white/10 bg-vls-white/5 font-mono text-xs text-vls-white/50 uppercase tracking-widest">
                  <th className="p-6">Course Name</th>
                  <th className="p-6">Semester</th>
                  <th className="p-6 text-right">Grade</th>
                </tr>
              </thead>
              <tbody className="font-kr text-sm">
                {COURSE_HISTORY.map((course, i) => (
                  <tr key={i} className="border-b border-vls-white/5 hover:bg-vls-white/5 transition-colors group">
                    <td className="p-6 font-display text-vls-white tracking-tight group-hover:text-vls-red transition-colors">{course.name}</td>
                    <td className="p-6 text-vls-white/50 font-mono text-sm">{course.semester}</td>
                    <td className="p-6 text-right">
                      <span className={cn(
                        "font-display text-lg tracking-tighter px-3 py-1",
                        course.grade.startsWith('A') ? "text-vls-red" : "text-vls-white/60"
                      )}>
                        {course.grade}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        </main>
      </div>
    </div>
  );
};
