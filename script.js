
const { useState, useEffect, useRef } = React;
const { createRoot } = ReactDOM;
const { Settings, LogOut, Upload, Download, Plus, Search, Database, Globe, Users, HardDrive, Activity, Github, FileCode, ShieldCheck, Lock, Unlock, MapPin, CreditCard, X, Save, Trash2, Camera, Eye, AlertTriangle } = lucide;

// --- DATA ---
const TRANSLATIONS = {"fr":{"title":"DEPOT SME AGADIR","subtitle":"Support Technique Agadir","login_prompt":"AUTHENTIFICATION REQUISE","password_placeholder":"Entrez le code d'accès","access_btn":"ACCÉDER AU SYSTÈME","access_denied":"ACCÈS REFUSÉ","total_personnel":"EFFECTIF TOTAL","storage_local":"STOCKAGE LOCAL","storage_drive":"GOOGLE DRIVE","list_workers":"LISTE DES AGENTS","search_placeholder":"RECHERCHE AGENT...","add_worker":"AJOUTER AGENT","import_data":"IMPORTER JSON","export_data":"EXPORTER JSON","settings":"PARAMÈTRES","sec_general":"I. INFORMATIONS GÉNÉRALES","sec_family":"II. FAMILLE","sec_work":"III. INFORMATIONS DE TRAVAIL","sec_docs":"IV. DOCUMENTS JOINTS","full_name":"Nom Complet","photo":"Photo","cin":"C.I.N","phone":"Téléphone","shoe_size":"Pointure (38-46)","clothing_size":"Taille Vêtement","bank_info":"Banque & RIB","bank_name":"Nom de la Banque","rib":"Numéro de Compte (RIB)","marital_status":"État Civil","status_single":"Célibataire","status_married":"Marié(e)","status_divorced":"Divorcé(e)","status_widowed":"Veuf/Veuve","spouse":"Nom de l'épouse","children":"Noms des enfants","work_city":"Ville de travail","mission":"Mission","explosives_card":"Carte Explosifs","issue_date":"Date Délivrance","expiry_date":"Date Expiration","contract_type":"Type Contrat","start_date":"Date Début","end_date":"Date Fin (ou note)","vehicle":"Véhicule de Fonction","car_type":"Type de voiture","plate":"Immatriculation","view_profile":"VOIR PROFIL","edit_profile":"MODIFIER PROFIL","delete":"SUPPRIMER","save":"ENREGISTRER","cancel":"ANNULER","add_doc":"AJOUTER DOCUMENT","doc_name":"Nom du document","upload":"CHARGER","camera":"CAMÉRA","download":"TÉLÉCHARGER","no_docs":"Aucun document joint","confirm_delete":"Confirmer la suppression ?","camera_error":"Erreur caméra","scan_doc":"SCANNER DOCUMENT","checklist":"LISTE DE CONTRÔLE","doc_id":"CIN / Carte d'identité","doc_photo":"Photo d'identité","doc_contract":"Contrat signé","doc_exp":"Permis explosifs","doc_rec":"Casier judiciaire","settings_security":"SÉCURITÉ","change_pass":"Changer Mot de Passe","drive_config":"CONFIGURATION DRIVE","drive_email":"Email Google","drive_client_id":"Client ID","drive_api_key":"API Key","connect_google":"CONNEXION GOOGLE","sync_btn":"SYNCHRONISER","new_password":"Nouveau mot de passe","mode_read":"MODE LECTURE","mode_edit":"MODE ÉDITION"},"ar":{"title":"مستودع SME أكادير","subtitle":"الدعم الفني أكادير","login_prompt":"المصادقة مطلوبة","password_placeholder":"أدخل رمز الدخول","access_btn":"الدخول للنظام","access_denied":"تم رفض الدخول","total_personnel":"إجمالي الموظفين","storage_local":"تخزين محلي","storage_drive":"جوجل درايف","list_workers":"قائمة العملاء","search_placeholder":"بحث عن عميل...","add_worker":"إضافة عميل","import_data":"استيراد JSON","export_data":"تصدير JSON","settings":"إعدادات","sec_general":"1. معلومات عامة","sec_family":"2. العائلة","sec_work":"3. معلومات العمل","sec_docs":"4. الوثائق المرفقة","full_name":"الاسم الكامل","photo":"صورة","cin":"رقم البطاقة الوطنية","phone":"الهاتف","shoe_size":"مقاس الحذاء","clothing_size":"مقاس الملابس","bank_info":"المعلومات البنكية","bank_name":"اسم البنك","rib":"رقم الحساب (RIB)","marital_status":"الوضع العائلي","status_single":"عازب","status_married":"متزوج","status_divorced":"مطلق","status_widowed":"أرمل","spouse":"اسم الزوج(ة)","children":"أسماء الأطفال","work_city":"مدينة العمل","mission":"المهمة","explosives_card":"بطاقة المتفجرات","issue_date":"تاريخ الإصدار","expiry_date":"تاريخ الانتهاء","contract_type":"نوع العقد","start_date":"تاريخ البدء","end_date":"تاريخ الانتهاء (أو ملاحظة)","vehicle":"سيارة العمل","car_type":"نوع السيارة","plate":"لوحة الترقيم","view_profile":"عرض الملف","edit_profile":"تعديل الملف","delete":"حذف","save":"حفظ","cancel":"إلغاء","add_doc":"إضافة وثيقة","doc_name":"اسم الوثيقة","upload":"تحميل","camera":"كاميرا","download":"تحميل","no_docs":"لا توجد وثائق","confirm_delete":"تأكيد الحذف؟","camera_error":"خطأ في الكاميرا","scan_doc":"مسح الوثيقة","checklist":"قائمة التحقق","doc_id":"البطاقة الوطنية","doc_photo":"صورة شخصية","doc_contract":"العقد الموقع","doc_exp":"رخصة المتفجرات","doc_rec":"السجل العدلي","settings_security":"الأمان","change_pass":"تغيير كلمة المرور","drive_config":"إعدادات درايف","drive_email":"بريد جوجل","drive_client_id":"Client ID","drive_api_key":"API Key","connect_google":"ربط حساب جوجل","sync_btn":"مزامنة","new_password":"كلمة مرور جديدة","mode_read":"وضع القراءة","mode_edit":"وضع التعديل"}};
const INITIAL_PASSWORD = "Cadex.2026";
const SHOE_SIZES = ["38", "39", "40", "41", "42", "43", "44", "45", "46"];
const CLOTHING_SIZES = ["S", "M", "L", "XL", "2XL", "3XL", "4XL"];

// --- SERVICES ---
const Storage = {
    load: (k, d) => JSON.parse(localStorage.getItem(k) || JSON.stringify(d)),
    save: (k, v) => localStorage.setItem(k, JSON.stringify(v)),
    export: (data) => {
        const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'sme_backup.json';
        a.click();
    }
};

// --- COMPONENTS ---

const CameraModal = ({ onCapture, onClose }) => {
    const videoRef = useRef(null);
    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } })
            .then(s => { if(videoRef.current) videoRef.current.srcObject = s; });
    }, []);
    const take = () => {
        const cvs = document.createElement('canvas');
        cvs.width = videoRef.current.videoWidth; cvs.height = videoRef.current.videoHeight;
        cvs.getContext('2d').drawImage(videoRef.current, 0, 0);
        onCapture(cvs.toDataURL('image/jpeg')); onClose();
    };
    return (
        <div className="fixed inset-0 z-50 bg-black flex flex-col">
            <div className="p-4 flex justify-between bg-black/80"><span className="text-[#00f0ff]">REC</span><button onClick={onClose}><X color="white"/></button></div>
            <video ref={videoRef} autoPlay playsInline className="flex-1 object-cover" />
            <div className="p-8 flex justify-center"><button onClick={take} className="w-20 h-20 rounded-full border-4 border-[#00f0ff]"></button></div>
        </div>
    );
};

const WorkerProfile = ({ worker, onSave, onDelete, onClose, lang }) => {
    const t = TRANSLATIONS[lang];
    const [data, setData] = useState(worker || { id: crypto.randomUUID(), fullName: '', cinNumber: '', contractType: 'CADEX', attachments: [], hasCar: false, maritalStatus: 'single', shoeSize: '42', clothingSize: 'L' });
    const [editing, setEditing] = useState(!worker);
    const [cam, setCam] = useState(null);

    const update = (k, v) => setData(p => ({ ...p, [k]: v }));
    const Field = ({ l, v, req }) => (
        <div className="mb-4">
            <label className="text-[#00f0ff] text-[10px] uppercase block mb-1">{l} {req && '*'}</label>
            {editing ? 
                <input value={v || ''} onChange={e => update(l === t.clothing_size || l === t.shoe_size ? 'ignored' : e.target.name, e.target.value)} className="w-full bg-[#020617] border border-gray-700 p-2 text-white text-sm focus:border-[#00f0ff] outline-none" /> 
                : <div className="text-white border-l-2 border-gray-700 pl-3">{v || 'N/A'}</div>
            }
        </div>
    );

    // Dynamic Input to handle state keys correctly
    const Inp = ({ k, l, type="text" }) => (
        <div className="mb-4 w-full">
            <label className="text-[#00f0ff] text-[10px] uppercase block mb-1">{l}</label>
            {editing ? <input type={type} value={data[k]||''} onChange={e=>update(k,e.target.value)} className="w-full bg-[#020617] border border-gray-700 p-2 text-white text-sm outline-none focus:border-[#00f0ff]" />
            : <div className="text-white border-l-2 border-gray-700 pl-3">{data[k]||'N/A'}</div>}
        </div>
    );

    const Sel = ({ k, l, opts }) => (
        <div className="mb-4 w-full">
            <label className="text-[#00f0ff] text-[10px] uppercase block mb-1">{l}</label>
            {editing ? <select value={data[k]||''} onChange={e=>update(k,e.target.value)} className="w-full bg-[#020617] border border-gray-700 p-2 text-white text-sm outline-none">
                {opts.map(o => <option key={o} value={o}>{o}</option>)}
            </select>
            : <div className="text-white border-l-2 border-gray-700 pl-3">{data[k]||'N/A'}</div>}
        </div>
    );

    return (
        <div className="fixed inset-0 z-40 bg-black/90 flex items-center justify-center p-0 md:p-4 overflow-hidden">
            {cam && <CameraModal onCapture={img => {
                if(cam === 'photo') update('photoUrl', img);
                else if(cam === 'exp') update('explosivePermitPhotoUrl', img);
                else update('attachments', [...data.attachments, {name: 'Doc', data: img}]);
                setCam(null);
            }} onClose={() => setCam(null)} />}
            
            <div className="w-full max-w-5xl h-full md:h-[90vh] bg-[#020617] border border-gray-800 flex flex-col relative">
                <div className="flex justify-between p-4 border-b border-gray-800 bg-black/50">
                    <h2 className="text-white font-bold flex gap-2"><Database color="#00f0ff"/> {worker ? "DOSSIER PERSONNEL" : "NOUVELLE ENTRÉE"}</h2>
                    <div className="flex gap-2">
                        {worker && <button onClick={()=>setEditing(!editing)} className="p-2 border border-gray-700 text-gray-400">{editing?<Unlock size={16}/>:<Lock size={16}/>}</button>}
                        <button onClick={onClose}><X color="white"/></button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* PHOTO */}
                    <div className="md:col-span-4">
                         <div className="aspect-[3/4] bg-black border border-gray-700 relative flex items-center justify-center">
                            {data.photoUrl ? <img src={data.photoUrl} className="w-full h-full object-cover"/> : <Camera className="text-gray-700 w-12 h-12"/>}
                            {editing && <button onClick={()=>setCam('photo')} className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 flex items-center justify-center text-[#00f0ff]">PHOTO</button>}
                         </div>
                    </div>
                    
                    {/* SECTIONS */}
                    <div className="md:col-span-8 space-y-6 pb-20">
                        {/* I. GENERAL */}
                        <div className="border-b border-gray-800 pb-2"><span className="bg-[#00f0ff] text-black px-1 text-xs font-bold">I</span> <span className="text-[#00f0ff] font-bold">{t.sec_general}</span></div>
                        <div className="grid grid-cols-2 gap-4">
                            <Inp k="fullName" l={t.full_name} />
                            <Inp k="cinNumber" l={t.cin} />
                            <Inp k="phone" l={t.phone} />
                            <Sel k="shoeSize" l={t.shoe_size} opts={SHOE_SIZES} />
                            <Sel k="clothingSize" l={t.clothing_size} opts={CLOTHING_SIZES} />
                            <Inp k="bankName" l={t.bank_name} />
                            <Inp k="rib" l={t.rib} />
                        </div>

                        {/* II. FAMILLE */}
                        <div className="border-b border-gray-800 pb-2"><span className="bg-[#00f0ff] text-black px-1 text-xs font-bold">II</span> <span className="text-[#00f0ff] font-bold">{t.sec_family}</span></div>
                        <div className="grid grid-cols-2 gap-4">
                            <Sel k="maritalStatus" l={t.marital_status} opts={['single','married','divorced','widowed']} />
                            {data.maritalStatus === 'married' && <>
                                <Inp k="spouseName" l={t.spouse} />
                                <Inp k="childrenNames" l={t.children} />
                            </>}
                        </div>

                        {/* III. TRAVAIL */}
                        <div className="border-b border-gray-800 pb-2"><span className="bg-[#00f0ff] text-black px-1 text-xs font-bold">III</span> <span className="text-[#00f0ff] font-bold">{t.sec_work}</span></div>
                        <div className="grid grid-cols-2 gap-4">
                            <Inp k="workCity" l={t.work_city} />
                            <Inp k="mission" l={t.mission} />
                            <Inp k="contractType" l={t.contract_type} />
                            <Inp k="contractStartDate" l={t.start_date} type="date" />
                            <div className="col-span-2 border border-gray-800 p-2 bg-black/20">
                                <div className="text-[#ff003c] text-xs font-bold mb-2">{t.explosives_card}</div>
                                <div className="flex gap-4">
                                    <div className="flex-1 space-y-2">
                                        <Inp k="explosivePermitNumber" l="License No" />
                                        <Inp k="explosivePermitExpiry" l="Expiry" type="date" />
                                    </div>
                                    <div className="w-24 h-24 bg-black border border-gray-700 relative">
                                        {data.explosivePermitPhotoUrl && <img src={data.explosivePermitPhotoUrl} className="w-full h-full object-cover"/>}
                                        {editing && <button onClick={()=>setCam('exp')} className="absolute inset-0 bg-black/50 text-white text-[10px] flex items-center justify-center">UPLOAD</button>}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* IV. DOCUMENTS */}
                        <div className="border-b border-gray-800 pb-2"><span className="bg-[#00f0ff] text-black px-1 text-xs font-bold">IV</span> <span className="text-[#00f0ff] font-bold">{t.sec_docs}</span></div>
                        <div className="grid grid-cols-4 gap-4">
                            {data.attachments?.map((a, i) => (
                                <div key={i} className="aspect-square bg-black border border-gray-700 relative group">
                                    <img src={a.data} className="w-full h-full object-cover opacity-50"/>
                                    {editing && <button onClick={()=>{const n=[...data.attachments];n.splice(i,1);update('attachments',n)}} className="absolute top-0 right-0 bg-red-500 p-1"><X size={12}/></button>}
                                </div>
                            ))}
                            {editing && <button onClick={()=>setCam('doc')} className="aspect-square border border-dashed border-gray-700 flex items-center justify-center text-gray-500 hover:text-[#00f0ff]"><Plus/></button>}
                        </div>
                    </div>
                </div>

                {editing && <div className="p-4 border-t border-gray-800 bg-black/80 flex justify-end gap-4 absolute bottom-0 left-0 right-0">
                    <button onClick={()=>onSave(data)} className="px-6 py-2 bg-[#00f0ff] text-black font-bold uppercase hover:bg-white">{t.save}</button>
                </div>}
            </div>
        </div>
    );
};

// --- APP ROOT ---
const App = () => {
    const [auth, setAuth] = useState(false);
    const [pass, setPass] = useState('');
    const [workers, setWorkers] = useState([]);
    const [target, setTarget] = useState(null);
    const [settings, setSettings] = useState({lang:'fr'});

    useEffect(() => {
        setWorkers(Storage.load('sme_agadir_workers', []));
        setSettings(Storage.load('sme_agadir_settings', {lang:'fr'}));
        
        // REMOVE LOADING SCREEN
        const loader = document.getElementById('loading-screen');
        if(loader) loader.style.display = 'none';
    }, []);

    const saveWorker = (w) => {
        const n = workers.some(x=>x.id===w.id) ? workers.map(x=>x.id===w.id?w:x) : [w,...workers];
        setWorkers(n); Storage.save('sme_agadir_workers', n); setTarget(null);
    };

    if(!auth) return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4">
            <div className="bg-black/80 border border-[#00f0ff]/30 p-8 w-full max-w-md clip-corner relative">
                <div className="flex justify-center mb-6"><ShieldCheck className="text-[#00f0ff]" size={48}/></div>
                <h1 className="text-2xl font-bold text-white text-center mb-6 tracking-widest">SME AGADIR</h1>
                <form onSubmit={e=>{e.preventDefault(); if(pass===INITIAL_PASSWORD) setAuth(true); else alert('REFUSÉ');}}>
                    <input type="password" value={pass} onChange={e=>setPass(e.target.value)} className="w-full bg-[#0a0a0a] border border-gray-700 p-3 text-center text-white mb-4 focus:border-[#00f0ff] outline-none" placeholder="CODE D'ACCÈS" autoFocus/>
                    <button className="w-full bg-[#00f0ff] text-black font-bold py-3 uppercase hover:bg-white transition">ACCÉDER</button>
                </form>
            </div>
        </div>
    );

    const t = TRANSLATIONS[settings.lang];

    return (
        <div className="min-h-screen pb-20" dir={settings.lang==='ar'?'rtl':'ltr'}>
            <header className="sticky top-0 z-30 bg-[#020617]/80 backdrop-blur border-b border-[#00f0ff]/20 p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Activity className="text-[#00f0ff]" />
                    <div><h1 className="font-bold text-white leading-none tracking-widest">{t.title}</h1></div>
                </div>
                <button onClick={()=>setTarget(null)} className="p-2 border border-gray-700 text-gray-400 hover:text-white"><Settings size={20}/></button>
            </header>

            <div className="container mx-auto p-4 space-y-6">
                <div className="flex gap-4 mb-4">
                    <div className="flex-1 bg-black border border-gray-800 p-6 relative overflow-hidden">
                        <div className="text-[#00f0ff] text-xs uppercase tracking-widest mb-1">{t.total_personnel}</div>
                        <div className="text-6xl font-bold text-white">{workers.length.toString().padStart(3,'0')}</div>
                    </div>
                </div>

                <button onClick={()=>setTarget({id:crypto.randomUUID()})} className="w-full bg-[#00f0ff] text-black font-bold py-3 uppercase flex items-center justify-center gap-2"><Plus/> {t.add_worker}</button>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {workers.map(w => (
                        <div key={w.id} onClick={()=>setTarget(w)} className="bg-black/60 border border-gray-800 p-4 flex gap-4 cursor-pointer hover:border-[#00f0ff]/50 transition relative overflow-hidden group">
                            <div className="w-16 h-20 bg-gray-900 border border-gray-700">
                                {w.photoUrl && <img src={w.photoUrl} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0"/>}
                            </div>
                            <div>
                                <h3 className="font-bold text-white group-hover:text-[#00f0ff]">{w.fullName}</h3>
                                <div className="text-xs text-gray-500">{w.cinNumber}</div>
                                <div className="text-xs border border-[#00f0ff] text-[#00f0ff] px-1 inline-block mt-1">{w.contractType}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {target && <WorkerProfile worker={target.id && !workers.find(x=>x.id===target.id) ? null : target} onSave={saveWorker} onDelete={id=>{setWorkers(workers.filter(x=>x.id!==id));setTarget(null)}} onClose={()=>setTarget(null)} lang={settings.lang} />}
        </div>
    );
};

// --- INITIALIZATION ---
const root = createRoot(document.getElementById('root'));
root.render(<App />);

// SAFETY TIMEOUT TO FORCE UI
setTimeout(() => {
    const loader = document.getElementById('loading-screen');
    if(loader) loader.style.display = 'none';
}, 3000);
