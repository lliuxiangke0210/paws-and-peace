import { useState, useEffect, type ReactNode, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, Search, PawPrint, User, Bell, ChevronRight, MessageSquare,
  Settings, HelpCircle, LogOut, ArrowLeft, Share2, MapPin, CheckCircle2,
  Home as HomeIcon, Star, Filter, Verified, Send, LogIn, UserPlus, Calendar
} from 'lucide-react';
import { Screen, Pet, Notification, Application } from './constants';
import {
  fetchPets, fetchApplications, fetchNotifications, submitApplication,
  markNotificationRead, login, register,
} from './api';

// --- Shared Components ---

const Layout = ({ children, screen, setScreen }: {
  children: ReactNode; screen: Screen; setScreen: (s: Screen) => void;
}) => {
  const navScreens: Screen[] = ['home', 'discover', 'profile'];
  return (
    <div className="min-h-screen bg-surface flex flex-col max-w-7xl mx-auto relative overflow-hidden">
      {navScreens.includes(screen) && (
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md px-6 py-4 flex justify-between items-center border-b border-surface-container/50 md:hidden">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-primary-container">
              <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" alt="Avatar" className="w-full h-full object-cover" />
            </div>
            <h1 className="text-primary font-display font-bold text-lg">爪子与和平</h1>
          </div>
          <button onClick={() => setScreen('messages')} className="p-2 hover:bg-surface-container rounded-full relative">
            <Bell size={20} className="text-on-surface-variant" />
          </button>
        </header>
      )}
      <main className="flex-1 pb-24 md:pb-0">{children}</main>
      {navScreens.includes(screen) && (
        <nav className="fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-lg border-t border-surface-container/50 px-6 py-3 flex justify-around items-center z-50 rounded-t-2xl shadow-[0_-8px_24px_rgba(141,169,3,0.08)] md:hidden">
          <button onClick={() => setScreen('home')} className={`flex flex-col items-center gap-1 ${screen === 'home' ? 'text-primary' : 'text-on-surface-variant'}`}>
            <HomeIcon size={24} fill={screen === 'home' ? 'currentColor' : 'none'} />
            <span className="text-[10px] font-bold">首页</span>
          </button>
          <button onClick={() => setScreen('discover')} className={`flex items-center justify-center gap-2 px-6 py-1.5 rounded-full ${screen === 'discover' ? 'bg-primary-container text-on-primary-container' : 'text-on-surface-variant'}`}>
            <PawPrint size={24} fill={screen === 'discover' ? 'currentColor' : 'none'} />
            {screen === 'discover' && <span className="text-xs font-bold">发现</span>}
          </button>
          <button onClick={() => setScreen('profile')} className={`flex flex-col items-center gap-1 ${screen === 'profile' ? 'text-primary' : 'text-on-surface-variant'}`}>
            <User size={24} fill={screen === 'profile' ? 'currentColor' : 'none'} />
            <span className="text-[10px] font-bold">我的</span>
          </button>
        </nav>
      )}
    </div>
  );
};

// --- Login Screen ---

const LoginScreen = ({ onLogin }: { onLogin: (u: { id: string; email: string; name: string }) => void }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const res = await login(email, password);
        onLogin({ id: res.user.id, email: res.user.email, name: res.profile.name });
      } else {
        const res = await register(email, password, name);
        onLogin({ id: res.user.id, email: res.user.email, name });
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-ambient">
        <h2 className="text-3xl font-display font-bold mb-2 text-center">爪子与和平</h2>
        <p className="text-sm text-on-surface-variant text-center mb-8">连接每一个渴望温暖的小生命</p>

        <div className="flex mb-8 bg-surface-container rounded-full p-1">
          <button onClick={() => setMode('login')} className={`flex-1 py-2 rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2 ${mode === 'login' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'}`}>
            <LogIn size={16} /> 登录
          </button>
          <button onClick={() => setMode('register')} className={`flex-1 py-2 rounded-full text-sm font-bold transition-all flex items-center justify-center gap-2 ${mode === 'register' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'}`}>
            <UserPlus size={16} /> 注册
          </button>
        </div>

        {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl text-sm mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface-variant">昵称</label>
              <input value={name} onChange={e => setName(e.target.value)} className="w-full bg-surface-container-low border border-surface-container p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="您的昵称" required />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-xs font-bold text-on-surface-variant">邮箱</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-surface-container-low border border-surface-container p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="your@email.com" required />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-on-surface-variant">密码</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full bg-surface-container-low border border-surface-container p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="••••••••" required minLength={6} />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-primary text-white py-3 rounded-full font-bold shadow-lg hover:bg-primary-container transition-all disabled:opacity-50">
            {loading ? '请稍候...' : mode === 'login' ? '登录' : '注册'}
          </button>
        </form>
      </div>
    </div>
  );
};

// --- Home Screen ---

const HomeScreen = ({ onStart }: { onStart: () => void }) => (
  <div className="flex flex-col">
    <section className="relative h-[60vh] flex items-end p-8 overflow-hidden rounded-b-[40px]">
      <img src="https://images.unsplash.com/photo-1541591419107-bb248ff6211f?auto=format&fit=crop&q=80&w=1200" alt="Hero" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
      <div className="relative z-10 max-w-lg">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-white text-5xl font-display font-bold mb-4">欢迎回家。</motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-white/90 text-lg mb-8 leading-relaxed">
          领养不仅是一次交易，更是长久陪伴的开始。在这里，每一个小生命都在等待一个温暖的拥抱。
        </motion.p>
        <motion.button initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2 }} whileTap={{ scale: 0.95 }} onClick={onStart} className="bg-primary hover:bg-primary-container text-on-primary px-8 py-3 rounded-full font-bold flex items-center gap-2 shadow-lg">
          开始探索 <ArrowLeft size={18} className="rotate-180" />
        </motion.button>
      </div>
    </section>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8">
      {['狗狗', '猫咪', '全部分类'].map((label, i) => (
        <motion.button key={label} whileHover={{ y: -5 }} className="bg-white p-6 rounded-2xl flex flex-col items-center gap-3 shadow-ambient hover:shadow-lg transition-all group">
          <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary-container/20 transition-colors">
            {i === 2 ? <Star className="text-primary" /> : <PawPrint className="text-primary" />}
          </div>
          <span className="font-bold text-on-surface">{label}</span>
        </motion.button>
      ))}
      <div className="col-span-2 md:col-span-1 bg-primary-container rounded-2xl p-6 flex flex-col justify-center relative overflow-hidden">
        <div className="relative z-10">
          <h3 className="text-on-primary-container text-4xl font-display font-bold leading-none">1,200+</h3>
          <p className="text-on-primary-container/80 text-xs mt-1">毛孩子找到了家</p>
        </div>
        <Heart className="absolute -right-4 -bottom-4 text-white/10" size={100} fill="currentColor" />
      </div>
    </div>
  </div>
);

// --- Discover Screen ---

const DiscoverScreen = ({ onPetClick }: { onPetClick: (p: Pet) => void }) => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPets().then(setPets).catch(console.error).finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-6">
      <div className="sticky top-0 z-30 bg-surface/80 backdrop-blur-md py-4 -mx-6 px-6 mb-6">
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant" size={20} />
          <input placeholder="搜索品种、性格或关键词" className="w-full bg-white border border-surface-container py-3 pl-12 pr-4 rounded-full shadow-ambient-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
        </div>
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          {['所有', '狗狗', '猫咪'].map((f, i) => (
            <button key={f} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${i === 0 ? 'bg-primary text-white' : 'bg-surface-container text-on-surface-variant hover:bg-outline-variant/20'}`}>{f}</button>
          ))}
          <button className="flex items-center gap-1 px-4 py-2 bg-white border border-outline-variant rounded-full text-sm"><Filter size={16} /> 筛选</button>
        </div>
      </div>
      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
      ) : (
        <div className="columns-2 gap-4 space-y-4">
          {pets.map(pet => (
            <motion.div key={pet.id} layoutId={`pet-card-${pet.id}`} onClick={() => onPetClick(pet)} className="break-inside-avoid bg-white rounded-2xl overflow-hidden shadow-ambient group cursor-pointer border border-surface-container/50">
              <div className="relative overflow-hidden aspect-[3/4]">
                <img src={pet.image} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                {pet.tags[0] && (
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold text-primary flex items-center gap-1"><Heart size={10} fill="currentColor" /> {pet.tags[0]}</div>
                )}
              </div>
              <div className="p-4 bg-white">
                <div className="flex justify-between items-end mb-1">
                  <h3 className="font-bold text-lg">{pet.name}</h3>
                  <span className="text-xs text-on-surface-variant">{pet.age}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-on-surface-variant"><MapPin size={12} /> 距离您 {pet.distance}</div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- Pet Detail ---

const PetDetail = ({ pet, onBack, onApply }: { pet: Pet; onBack: () => void; onApply: () => void }) => (
  <div className="relative min-h-screen bg-surface">
    <div className="h-[50vh] relative">
      <img src={pet.image} alt={pet.name} className="w-full h-full object-cover" />
      <div className="absolute top-0 left-0 w-full p-6 flex justify-between items-center z-10">
        <button onClick={onBack} className="w-10 h-10 glass-panel rounded-full flex items-center justify-center text-on-surface"><ArrowLeft size={20} /></button>
        <div className="flex gap-3">
          <button className="w-10 h-10 glass-panel rounded-full flex items-center justify-center text-on-surface"><Heart size={20} /></button>
          <button className="w-10 h-10 glass-panel rounded-full flex items-center justify-center text-on-surface"><Share2 size={20} /></button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-surface to-transparent" />
    </div>
    <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative -mt-12 mx-6 p-8 bg-white/95 backdrop-blur-md rounded-3xl shadow-ambient border border-white">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-4xl font-display font-bold mb-2">{pet.name}</h1>
          <div className="flex items-center gap-2 text-on-surface-variant text-sm"><MapPin size={16} /> {pet.location} · 距离 {pet.distance}</div>
        </div>
        <div className="flex gap-2">
          {[pet.gender === 'male' ? '男' : '女', pet.age, pet.breed].map(item => (
            <div key={item} className="bg-surface-container px-3 py-2 rounded-xl text-center min-w-[60px]">
              <p className="text-[10px] text-on-surface-variant/70 uppercase">属性</p>
              <p className="text-xs font-bold">{item}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mb-8">
        {pet.tags.map(tag => (
          <span key={tag} className="px-4 py-2 bg-surface-container rounded-full text-xs font-bold text-primary border border-outline-variant">{tag}</span>
        ))}
      </div>
      <section className="mb-8">
        <h2 className="text-xl font-bold mb-4">关于它</h2>
        <p className="text-on-surface-variant leading-loose">{pet.description}</p>
      </section>
      <section>
        <h2 className="text-xl font-bold mb-4">领养要求</h2>
        <div className="grid gap-4">
          <div className="bg-surface-container-low p-4 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary"><HomeIcon size={20} /></div>
            <div className="flex-1"><h3 className="font-bold">带围栏的院子</h3><p className="text-xs text-on-surface-variant">需要一定的活动空间来释放精力。</p></div>
          </div>
          <div className="bg-surface-container-low p-4 rounded-2xl flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary-container flex items-center justify-center text-on-primary"><Calendar size={20} /></div>
            <div className="flex-1"><h3 className="font-bold">时间投入</h3><p className="text-xs text-on-surface-variant">每天至少一次较长的散步。</p></div>
          </div>
        </div>
      </section>
    </motion.div>
    <div className="fixed bottom-0 left-0 w-full p-6 bg-white/80 backdrop-blur-md border-t border-surface-container z-50">
      <button onClick={onApply} className="w-full bg-primary text-on-primary py-4 rounded-full font-display font-bold text-lg shadow-lg hover:bg-primary-container transition-all flex items-center justify-center gap-2">
        <Heart size={20} fill="currentColor" /> 申请领养
      </button>
    </div>
  </div>
);

// --- Adoption Form ---

const AdoptionForm = ({ userId, petId, onBack, onSubmit }: {
  userId: string; petId: string; onBack: () => void; onSubmit: () => void;
}) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [housingType, setHousingType] = useState('');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await submitApplication({
        user_id: userId, pet_id: petId,
        applicant_name: name, phone, address,
        housing_type: housingType, reason,
      });
      onSubmit();
    } catch (err: any) {
      alert('提交失败: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface p-6">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2"><ArrowLeft /></button>
        <h1 className="text-2xl font-display font-bold">领养申请</h1>
      </header>
      <div className="bg-white p-6 rounded-3xl shadow-ambient-sm mb-8 flex justify-between relative overflow-hidden">
        <div className="absolute top-[44px] left-[15%] right-[15%] h-[2px] bg-surface-container" />
        {[1, 2, 3].map(s => (
          <div key={s} className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= s ? 'bg-primary text-white' : 'bg-surface-container text-on-surface-variant'}`}>{s}</div>
            <span className={`text-[10px] font-bold ${step >= s ? 'text-primary' : 'text-on-surface-variant'}`}>
              {s === 1 ? '基本信息' : s === 2 ? '家庭环境' : '领养意向'}
            </span>
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="bg-white p-8 rounded-3xl shadow-ambient space-y-6">
          {step === 1 && (
            <>
              <div className="flex items-center gap-2 text-primary font-bold mb-2"><User size={20} /> 基本信息</div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant">姓名 <span className="text-red-500">*</span></label>
                  <input value={name} onChange={e => setName(e.target.value)} className="w-full bg-surface-container-low border border-surface-container p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="真实姓名" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant">联系方式 <span className="text-red-500">*</span></label>
                  <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-surface-container-low border border-surface-container p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="手机号码" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-on-surface-variant">详细地址 <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant/50" />
                    <input value={address} onChange={e => setAddress(e.target.value)} className="w-full bg-surface-container-low border border-surface-container py-4 pl-12 pr-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="请输入您的详细居住地址" />
                  </div>
                </div>
              </div>
            </>
          )}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-primary font-bold"><HomeIcon size={20} /> 家庭环境</div>
              <div className="space-y-3">
                <p className="text-sm font-bold">住房类型 <span className="text-red-500">*</span></p>
                <div className="grid grid-cols-2 gap-3">
                  {['公寓/楼房', '别墅/平房', '租房', '其他'].map(t => (
                    <button key={t} onClick={() => setHousingType(t)} className={`p-4 border rounded-xl text-xs text-left transition-colors ${housingType === t ? 'border-primary bg-primary-container/10 text-primary' : 'border-surface-container hover:border-primary'}`}>{t}</button>
                  ))}
                </div>
              </div>
            </div>
          )}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-primary font-bold"><Heart size={20} /> 领养意向</div>
              <div className="space-y-3">
                <p className="text-sm font-bold">为什么想领养？ <span className="text-red-500">*</span></p>
                <textarea rows={5} value={reason} onChange={e => setReason(e.target.value)} className="w-full bg-surface-container-low border border-surface-container p-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20" placeholder="请简述您希望领养宠物的原因..." />
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="mt-8 flex gap-4">
        {step > 1 && (
          <button onClick={() => setStep(step - 1)} className="flex-1 bg-surface-container text-on-surface py-4 rounded-full font-bold border border-outline-variant hover:bg-surface-container-low transition-colors">上一步</button>
        )}
        {step < 3 ? (
          <button onClick={() => setStep(step + 1)} className={`bg-primary text-white py-4 rounded-full font-bold shadow-lg hover:bg-primary-container transition-all ${step > 1 ? 'flex-1' : 'w-full'}`}>下一步</button>
        ) : (
          <button onClick={handleSubmit} disabled={submitting} className="flex-1 bg-primary text-white py-4 rounded-full font-bold shadow-lg flex items-center justify-center gap-2 hover:bg-primary-container transition-all disabled:opacity-50">
            {submitting ? '提交中...' : <><Send size={18} /> 提交申请</>}
          </button>
        )}
      </div>
    </div>
  );
};

// --- Profile Screen ---

const ProfileScreen = ({ user, onMessages, onLogout }: {
  user: { id: string; email: string; name: string };
  onMessages: () => void;
  onLogout: () => void;
}) => {
  const [applications, setApplications] = useState<Application[]>([]);

  useEffect(() => {
    fetchApplications(user.id).then(setApplications).catch(console.error);
  }, [user.id]);

  const latestApp = applications[0];

  return (
    <div className="p-8 space-y-8">
      <div className="bg-surface-container-lowest p-8 rounded-[32px] shadow-ambient relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary-container/20 rounded-full blur-3xl" />
        <div className="flex flex-col items-center relative z-10">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden mb-4">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400" alt="Avatar" className="w-full h-full object-cover" />
          </div>
          <div className="flex items-center gap-2 mb-2">
            <h2 className="text-3xl font-display font-bold">{user.name}</h2>
            <div className="bg-primary-container/20 text-primary text-[10px] px-2 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 size={12} /> 已认证
            </div>
          </div>
          <p className="text-xs text-on-surface-variant mb-6">{user.email}</p>
          <button className="bg-surface-container text-primary border border-outline-variant px-8 py-2 rounded-xl text-sm font-bold hover:bg-outline-variant/10 transition-colors">编辑资料</button>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-ambient-sm flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-container/20 rounded-full flex items-center justify-center text-primary"><Heart size={20} fill="currentColor" /></div>
            <span className="font-bold">领养记录</span>
          </div>
          <span className="text-3xl font-display font-bold text-primary">{applications.length}</span>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-ambient-sm flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-surface-container rounded-full flex items-center justify-center text-on-surface-variant"><Star size={20} fill="currentColor" /></div>
            <span className="font-bold">收藏数</span>
          </div>
          <span className="text-3xl font-display font-bold text-on-surface-variant">12</span>
        </div>
      </div>
      <section>
        <h3 className="text-xl font-bold mb-4">我的申请</h3>
        {latestApp ? (
          <div className="bg-white p-6 rounded-3xl shadow-ambient border border-surface-container">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm">
                  <img src={latestApp.pets?.image || 'https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&q=80&w=200'} alt="Pet" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold">申请领养: {latestApp.pets?.name || '宠物'}</p>
                  <p className="text-xs text-on-surface-variant">提交于: {new Date(latestApp.created_at).toLocaleDateString('zh-CN')}</p>
                </div>
              </div>
              <span className="bg-surface-container text-primary px-3 py-1.5 rounded-full text-xs font-bold border border-outline-variant">
                {latestApp.status === 'pending' ? '审核中' : latestApp.status === 'approved' ? '已通过' : latestApp.status === 'reviewing' ? '审核中' : '已拒绝'}
              </span>
            </div>
            <div className="space-y-4">
              <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                <div className={`h-full bg-primary rounded-full ${latestApp.status === 'pending' ? 'w-1/4' : latestApp.status === 'reviewing' ? 'w-1/2' : latestApp.status === 'approved' ? 'w-full' : 'w-1/4'}`} />
              </div>
              <div className="flex justify-between text-[10px] text-on-surface-variant font-bold">
                <span className="text-primary underline">提交申请</span>
                <span className="text-primary underline">资料审核</span>
                <span>家访确认</span>
                <span>完成领养</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white p-8 rounded-3xl shadow-ambient text-center text-on-surface-variant">
            <PawPrint size={40} className="mx-auto mb-3 text-outline-variant" />
            <p>还没有领养申请</p>
          </div>
        )}
      </section>
      <div className="bg-white rounded-3xl shadow-ambient overflow-hidden divide-y divide-surface-container">
        {[
          { icon: <Bell />, label: '消息通知', action: onMessages },
          { icon: <Settings />, label: '账户设置' },
          { icon: <HelpCircle />, label: '帮助与支持' },
          { icon: <LogOut className="text-red-500" />, label: '退出登录', action: onLogout, color: 'text-red-500' },
        ].map((item, idx) => (
          <button key={idx} onClick={item.action} className="w-full p-6 flex items-center justify-between hover:bg-surface-container-low transition-colors group">
            <div className="flex items-center gap-4">
              <div className={`${item.color || 'text-on-surface-variant'} group-hover:text-primary transition-colors`}>{item.icon}</div>
              <span className={`font-bold ${item.color || 'text-on-surface'}`}>{item.label}</span>
            </div>
            {idx < 3 && <ChevronRight size={20} className="text-on-surface-variant/30" />}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- Messages Screen ---

const MessagesScreen = ({ userId, onBack }: { userId: string; onBack: () => void }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNotifications(userId).then(data => { setNotifications(data); setLoading(false); }).catch(() => setLoading(false));
  }, [userId]);

  const handleRead = async (id: string) => {
    await markNotificationRead(id);
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
  };

  return (
    <div className="p-6">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={onBack} className="p-2"><ArrowLeft /></button>
        <h1 className="text-2xl font-display font-bold">消息中心</h1>
      </header>
      <div className="flex gap-2 overflow-x-auto scrollbar-hide mb-8">
        {['全部', '申请进度', '系统通知'].map((f, i) => (
          <button key={f} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${i === 0 ? 'bg-primary text-white shadow-md' : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:bg-surface-container-low'}`}>{f}</button>
        ))}
      </div>
      {loading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>
      ) : notifications.length === 0 ? (
        <div className="text-center py-20 text-on-surface-variant">
          <MessageSquare size={40} className="mx-auto mb-3 text-outline-variant" />
          <p>暂无消息</p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map(notif => (
            <motion.div key={notif.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} onClick={() => handleRead(notif.id)} className={`p-6 rounded-3xl shadow-ambient bg-white border-l-4 ${notif.type === 'application' ? 'border-primary' : 'border-transparent'} relative group hover:-translate-y-1 transition-all cursor-pointer`}>
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 ${notif.type === 'application' ? 'bg-primary-container text-white' : 'bg-surface-container text-on-surface-variant'}`}>
                  {notif.type === 'application' ? <Verified size={20} /> : <MessageSquare size={20} />}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-lg">{notif.title}</h4>
                    <span className="text-[10px] text-on-surface-variant">{new Date(notif.created_at).toLocaleDateString('zh-CN')}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant/80 mb-4">{notif.content}</p>
                  {notif.type === 'application' && (
                    <div className="flex gap-3">
                      <button className="flex-1 bg-primary text-white py-2.5 rounded-lg text-sm font-bold">预约见面</button>
                      <button className="flex-1 border border-outline text-on-surface py-2.5 rounded-lg text-sm font-bold">查看详情</button>
                    </div>
                  )}
                </div>
              </div>
              {!notif.is_read && <div className="absolute top-4 right-4 w-2 h-2 bg-red-500 rounded-full ring-4 ring-red-500/20" />}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [selectedPet, setSelectedPet] = useState<Pet | null>(null);
  const [user, setUser] = useState<{ id: string; email: string; name: string } | null>(null);

  const navigateTo = (s: Screen) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScreen(s);
  };

  const handlePetDetail = (pet: Pet) => {
    setSelectedPet(pet);
    setScreen('detail');
  };

  const handleLogout = () => {
    setUser(null);
    navigateTo('home');
  };

  // If not logged in and trying to access profile/messages/form, redirect to login
  const requireAuth = (target: Screen) => {
    if (!user) {
      navigateTo('login');
    } else {
      navigateTo(target);
    }
  };

  return (
    <Layout screen={screen} setScreen={navigateTo}>
      <AnimatePresence mode="wait">
        {screen === 'login' && (
          <motion.div key="login" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <LoginScreen onLogin={(u) => { setUser(u); navigateTo('home'); }} />
          </motion.div>
        )}

        {screen === 'home' && (
          <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <HomeScreen onStart={() => navigateTo('discover')} />
          </motion.div>
        )}

        {screen === 'discover' && (
          <motion.div key="discover" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <DiscoverScreen onPetClick={handlePetDetail} />
          </motion.div>
        )}

        {screen === 'detail' && selectedPet && (
          <motion.div key="detail" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 100 }} className="fixed inset-0 z-50 overflow-y-auto">
            <PetDetail pet={selectedPet} onBack={() => navigateTo('discover')} onApply={() => requireAuth('form')} />
          </motion.div>
        )}

        {screen === 'form' && user && selectedPet && (
          <motion.div key="form" initial={{ opacity: 0, y: 100 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 100 }} className="fixed inset-0 z-[60] overflow-y-auto">
            <AdoptionForm userId={user.id} petId={selectedPet.id} onBack={() => navigateTo('detail')} onSubmit={() => { navigateTo('profile'); }} />
          </motion.div>
        )}

        {screen === 'profile' && (
          <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {user ? (
              <ProfileScreen user={user} onMessages={() => navigateTo('messages')} onLogout={handleLogout} />
            ) : (
              <div className="p-8 text-center">
                <PawPrint size={48} className="mx-auto mb-4 text-outline-variant" />
                <p className="text-on-surface-variant mb-4">请先登录以查看个人中心</p>
                <button onClick={() => navigateTo('login')} className="bg-primary text-white px-8 py-3 rounded-full font-bold">前往登录</button>
              </div>
            )}
          </motion.div>
        )}

        {screen === 'messages' && user && (
          <motion.div key="messages" initial={{ opacity: 0, x: -100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} className="fixed inset-0 z-[70] bg-surface overflow-y-auto">
            <MessagesScreen userId={user.id} onBack={() => navigateTo('home')} />
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
