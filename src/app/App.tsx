import { useState, useEffect } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from "recharts";
import { supabase } from "../../utils/supabase/client";
import {
  Home,
  UserPlus,
  FileText,
  Database,
  BarChart3,
  Settings,
  Bell,
  LogOut,
  Menu,
  X,
  MapPin,
  User,
  Lock,
  Eye,
  EyeOff,
  Clock,
  Send,
  Users,
  TrendingUp,
  Search,
  Calendar,
  ChevronRight,
  Check,
  AlertCircle,
  FileCheck,
  UserCheck,
  Accessibility,
  Baby,
  Heart,
  GraduationCap,
  ShieldCheck,
  Download,
  Plus,
  Inbox,
  Globe,
  ArrowLeft,
  CheckCircle2,
  MoreHorizontal
} from "lucide-react";

type Page = "login" | "dashboard" | "registration" | "applications" | "residents" | "reports" | "settings" | "online-inbox" | "apply-online" | "apply-success";
type Sector = "senior" | "pwd" | "solo-parent" | "women" | "youth" | "eccd" | "";

interface Resident {
  id: string;
  firstName: string;
  middleName: string;
  lastName: string;
  suffix: string;
  birthdate: string;
  sex: string;
  civilStatus: string;
  mobile: string;
  houseNo: string;
  street: string;
  purok: string;
  barangay: string;
  sector: Sector;
  sectorLabel: string;
  pwdIdNo: string;
  seniorIdNo: string;
  soloParentIdNo: string;
  registeredAt: string;
}

interface Application {
  id: string;
  applicantName: string;
  sector: Sector;
  sectorLabel: string;
  assistance: string;
  amount: number;
  status: "pending" | "validated" | "forwarded" | "incomplete";
  date: string;
}

interface OnlineApplication {
  id: string;
  applicantName: string;
  firstName: string;
  lastName: string;
  birthdate: string;
  sex: string;
  civilStatus: string;
  sector: Sector;
  sectorLabel: string;
  assistance: string;
  amount: number;
  barangay: string;
  mobile: string;
  status: "new" | "reviewing" | "accepted" | "rejected" | "validated" | "forwarded";
  submittedAt: string;
  purpose: string;
  validationNotes: string;
  residentVerified: boolean;
  residentId?: string;
  attachments: { name: string; type: string; size: string; fileUrl?: string; filePath?: string }[];
}

const BARANGAYS = [
  "Boca Chica",
  "Bolod",
  "Busing",
  "Cueva",
  "Dangcalan",
  "Halabangbaybay",
  "Iniwaran",
  "Ki-Buaya",
  "Ki-Romero",
  "Laurente",
  "Mabini",
  "Mabuhay",
  "Malaking Ilog",
  "Mapanique",
  "Nazareno",
  "Pinamasingan",
  "Quintina",
  "San Jose",
  "San Pedro",
  "San Rafael",
  "Santa Cruz",
  "Terraplin"
];

const SECTORS = [
  { id: "senior", label: "Senior Citizen", icon: UserCheck, color: "bg-blue-100 text-blue-700" },
  { id: "pwd", label: "PWD", icon: Accessibility, color: "bg-purple-100 text-purple-700" },
  { id: "solo-parent", label: "Solo Parent", icon: Heart, color: "bg-pink-100 text-pink-700" },
  { id: "women", label: "Women", icon: Heart, color: "bg-rose-100 text-rose-700" },
  { id: "youth", label: "Youth", icon: GraduationCap, color: "bg-green-100 text-green-700" },
  { id: "eccd", label: "ECCD", icon: Baby, color: "bg-orange-100 text-orange-700" }
];

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("login");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [loggedInBarangay, setLoggedInBarangay] = useState("");
  const [loggedInUser, setLoggedInUser] = useState("");

  // Online application form state
  const [onlineForm, setOnlineForm] = useState({
    firstName: "", lastName: "", birthdate: "", sex: "", mobile: "",
    civilStatus: "Single", barangay: "", sector: "" as Sector,
    assistance: "", amount: "", purpose: ""
  });

  const [loading, setLoading] = useState(false);
  const [applications, setApplications] = useState<Application[]>([]);

  const [onlineApplications, setOnlineApplications] = useState<OnlineApplication[]>([]);

  const [selectedOnlineApp, setSelectedOnlineApp] = useState<OnlineApplication | null>(null);
  const [validationNotes, setValidationNotes] = useState("");
  const [viewingAttachment, setViewingAttachment] = useState<{ name: string; type: string; size: string; fileUrl?: string } | null>(null);
  const [walkinAssistance, setWalkinAssistance] = useState("");
  const [onlineFiles, setOnlineFiles] = useState<File[]>([]);
  const [walkinFiles, setWalkinFiles] = useState<Record<string, File>>({});
  const [walkinSector, setWalkinSector] = useState<Sector>("");
  const [walkinForm, setWalkinForm] = useState({
    firstName: "", middleName: "", lastName: "", suffix: "",
    birthdate: "", sex: "", civilStatus: "", mobile: "",
    houseNo: "", street: "", purok: "", barangay: "", amount: "", purpose: ""
  });
  const [walkinSuccess, setWalkinSuccess] = useState(false);
  const [appSearch, setAppSearch] = useState("");
  const [appSector, setAppSector] = useState("");
  const [appSource, setAppSource] = useState("");
  const [inboxSearch, setInboxSearch] = useState("");
  const [inboxStatus, setInboxStatus] = useState("");
  const [residentSearch, setResidentSearch] = useState("");
  const [residents, setResidents] = useState<Resident[]>([]);
  const [verifyingAppId, setVerifyingAppId] = useState<string | null>(null);

  // ── Settings state ─────────────────────────────────────────────────────────
  const [changePwForm, setChangePwForm] = useState({ currentPw: "", newPw: "", confirmPw: "" });
  const [changePwLoading, setChangePwLoading] = useState(false);
  const [changePwMsg, setChangePwMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [profileName, setProfileName] = useState("");
  const [profileSaving, setProfileSaving] = useState(false);
  const [profileMsg, setProfileMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [notifSettings, setNotifSettings] = useState({
    newApps: true, statusUpdates: true, sectorFeedback: true, systemUpdates: false
  });
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);

  // ── Supabase loaders ───────────────────────────────────────────────────────
  const loadApplications = async (barangay: string) => {
    const { data } = await supabase
      .from("walk_in_applications")
      .select("*")
      .eq("barangay", barangay)
      .order("created_at", { ascending: false });
    if (data && data.length > 0) {
      setApplications(data.map(r => ({
        id: r.id,
        applicantName: r.applicant_name,
        sector: r.sector as Sector,
        sectorLabel: r.sector_label,
        assistance: r.assistance,
        amount: r.amount,
        status: r.status,
        date: r.date,
      })));
    }
  };

  const loadOnlineApplications = async (barangay: string) => {
    const { data } = await supabase
      .from("online_applications")
      .select("*, online_attachments(*)")
      .eq("barangay", barangay)
      .order("submitted_at", { ascending: false });
    if (data && data.length > 0) {
      setOnlineApplications(data.map(r => ({
        id: r.id,
        firstName: r.first_name,
        lastName: r.last_name,
        applicantName: r.applicant_name,
        birthdate: r.birthdate ?? "",
        sex: r.sex ?? "",
        civilStatus: r.civil_status ?? "",
        sector: r.sector as Sector,
        sectorLabel: r.sector_label,
        assistance: r.assistance,
        amount: r.amount,
        barangay: r.barangay,
        mobile: r.mobile ?? "",
        status: r.status,
        submittedAt: new Date(r.submitted_at).toLocaleDateString("fil-PH", {
          year: "numeric", month: "long", day: "numeric",
          hour: "2-digit", minute: "2-digit"
        }),
        purpose: r.purpose ?? "",
        validationNotes: r.validation_notes ?? "",
        residentVerified: r.resident_verified ?? false,
        residentId: r.resident_id ?? undefined,
        attachments: (r.online_attachments ?? []).map((a: { name: string; type: string; size: string; file_url?: string; file_path?: string }) => ({
          name: a.name, type: a.type, size: a.size,
          fileUrl: a.file_url ?? undefined,
          filePath: a.file_path ?? undefined,
        })),
      })));
    } else if (data) {
      setOnlineApplications([]);
    }
  };

  const handleOnlineSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const id = `ONLINE-${Date.now()}`;
    const newApp: OnlineApplication = {
      id,
      firstName: onlineForm.firstName,
      lastName: onlineForm.lastName,
      applicantName: `${onlineForm.firstName} ${onlineForm.lastName}`,
      birthdate: onlineForm.birthdate,
      sex: onlineForm.sex,
      civilStatus: onlineForm.civilStatus,
      sector: onlineForm.sector,
      sectorLabel: SECTORS.find(s => s.id === onlineForm.sector)?.label || "",
      assistance: onlineForm.assistance,
      amount: Number(onlineForm.amount),
      barangay: onlineForm.barangay,
      mobile: onlineForm.mobile,
      status: "new",
      submittedAt: "Ngayon",
      purpose: onlineForm.purpose,
      validationNotes: "",
      residentVerified: false,
      attachments: [],
    };
    await supabase.from("online_applications").insert({
      id,
      first_name: onlineForm.firstName,
      last_name: onlineForm.lastName,
      applicant_name: newApp.applicantName,
      birthdate: onlineForm.birthdate || null,
      sex: onlineForm.sex,
      civil_status: onlineForm.civilStatus,
      sector: onlineForm.sector,
      sector_label: newApp.sectorLabel,
      assistance: onlineForm.assistance,
      amount: newApp.amount,
      barangay: onlineForm.barangay,
      mobile: onlineForm.mobile,
      purpose: onlineForm.purpose,
      status: "new",
      validation_notes: "",
    });
    // Upload files to Supabase Storage
    const uploadedAttachments: OnlineApplication["attachments"] = [];
    for (const file of onlineFiles) {
      const filePath = `online/${id}/${Date.now()}_${file.name.replace(/\s+/g, "_")}`;
      const { error: upErr } = await supabase.storage.from("attachments").upload(filePath, file);
      if (!upErr) {
        const { data: urlData } = supabase.storage.from("attachments").getPublicUrl(filePath);
        const fileUrl = urlData.publicUrl;
        await supabase.from("online_attachments").insert({
          application_id: id, name: file.name, type: file.type,
          size: `${(file.size / 1024).toFixed(0)} KB`, file_url: fileUrl, file_path: filePath,
        });
        uploadedAttachments.push({ name: file.name, type: file.type, size: `${(file.size / 1024).toFixed(0)} KB`, fileUrl, filePath });
      }
    }
    setOnlineApplications(prev => [{ ...newApp, attachments: uploadedAttachments }, ...prev]);
    setOnlineFiles([]);
    setLoading(false);
    setCurrentPage("apply-success");
  };

  // ── Walk-in submit ─────────────────────────────────────────────────────────
  const handleWalkinSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkinSector || !walkinAssistance || !walkinForm.firstName || !walkinForm.lastName) return;
    setLoading(true);
    const id = `APP-${loggedInBarangay.slice(0, 2).toUpperCase()}-${Date.now()}`;
    const dateStr = new Date().toLocaleDateString("fil-PH", { year: "numeric", month: "long", day: "numeric" });
    const sectorLabel = SECTORS.find(s => s.id === walkinSector)?.label ?? "";
    const newApp: Application = {
      id, applicantName: `${walkinForm.firstName} ${walkinForm.lastName}`,
      sector: walkinSector, sectorLabel, assistance: walkinAssistance,
      amount: Number(walkinForm.amount) || 0, status: "forwarded", date: dateStr,
    };
    await supabase.from("walk_in_applications").insert({
      id, applicant_name: newApp.applicantName, first_name: walkinForm.firstName,
      middle_name: walkinForm.middleName, last_name: walkinForm.lastName,
      suffix: walkinForm.suffix, birthdate: walkinForm.birthdate || null,
      sex: walkinForm.sex, civil_status: walkinForm.civilStatus, mobile: walkinForm.mobile,
      house_no: walkinForm.houseNo, street: walkinForm.street, purok: walkinForm.purok,
      barangay: walkinForm.barangay || loggedInBarangay, sector: walkinSector,
      sector_label: sectorLabel, assistance: walkinAssistance, amount: newApp.amount,
      purpose: walkinForm.purpose, status: "forwarded", submitted_by: loggedInUser, date: dateStr,
    });
    // Upload walk-in documents to Supabase Storage
    for (const [docId, file] of Object.entries(walkinFiles)) {
      const filePath = `walkin/${id}/${docId}_${file.name.replace(/\s+/g, "_")}`;
      await supabase.storage.from("attachments").upload(filePath, file);
    }
    setApplications(prev => [newApp, ...prev]);
    setWalkinForm({ firstName: "", middleName: "", lastName: "", suffix: "", birthdate: "", sex: "", civilStatus: "", mobile: "", houseNo: "", street: "", purok: "", barangay: "", amount: "", purpose: "" });
    setWalkinSector("");
    setWalkinAssistance("");
    setWalkinFiles({});
    setWalkinSuccess(true);
    setLoading(false);
    setTimeout(() => setWalkinSuccess(false), 5000);
  };

  const handleAcceptOnline = async (id: string) => {
    await supabase.from("online_applications").update({ status: "accepted" }).eq("id", id);
    setOnlineApplications(prev => prev.map(a => a.id === id ? { ...a, status: "accepted" } : a));
    setSelectedOnlineApp(prev => prev?.id === id ? { ...prev, status: "accepted" } : prev);
  };
  const handleRejectOnline = async (id: string) => {
    await supabase.from("online_applications").update({ status: "rejected" }).eq("id", id);
    setOnlineApplications(prev => prev.map(a => a.id === id ? { ...a, status: "rejected" } : a));
    setSelectedOnlineApp(prev => prev?.id === id ? { ...prev, status: "rejected" } : prev);
  };
  const handleValidateOnline = async (id: string, notes: string) => {
    await supabase.from("online_applications").update({ status: "validated", validation_notes: notes }).eq("id", id);
    setOnlineApplications(prev => prev.map(a => a.id === id ? { ...a, status: "validated", validationNotes: notes } : a));
    setSelectedOnlineApp(prev => prev?.id === id ? { ...prev, status: "validated", validationNotes: notes } : prev);
    setValidationNotes("");
  };
  const handleForwardOnline = async (id: string) => {
    await supabase.from("online_applications").update({ status: "forwarded" }).eq("id", id);
    setOnlineApplications(prev => prev.map(a => a.id === id ? { ...a, status: "forwarded" } : a));
    setSelectedOnlineApp(prev => prev?.id === id ? { ...prev, status: "forwarded" } : prev);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setChangePwMsg(null);
    if (changePwForm.newPw !== changePwForm.confirmPw) {
      setChangePwMsg({ type: "error", text: "Hindi tugma ang bagong password at confirmation." });
      return;
    }
    if (changePwForm.newPw.length < 6) {
      setChangePwMsg({ type: "error", text: "Ang password ay dapat hindi bababa sa 6 na character." });
      return;
    }
    setChangePwLoading(true);
    const { data } = await supabase
      .from("barangay_accounts")
      .select("id")
      .eq("username", username)
      .eq("password", changePwForm.currentPw)
      .single();
    if (!data) {
      setChangePwMsg({ type: "error", text: "Mali ang kasalukuyang password." });
      setChangePwLoading(false);
      return;
    }
    await supabase
      .from("barangay_accounts")
      .update({ password: changePwForm.newPw })
      .eq("id", data.id);
    setChangePwMsg({ type: "success", text: "Matagumpay na nabago ang password!" });
    setChangePwForm({ currentPw: "", newPw: "", confirmPw: "" });
    setChangePwLoading(false);
  };

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileMsg(null);
    if (!profileName.trim()) {
      setProfileMsg({ type: "error", text: "Hindi maaaring blangko ang pangalan." });
      return;
    }
    setProfileSaving(true);
    await supabase
      .from("barangay_accounts")
      .update({ full_name: profileName.trim() })
      .eq("username", username);
    setLoggedInUser(profileName.trim());
    setProfileMsg({ type: "success", text: "Na-update na ang profile!" });
    setProfileSaving(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (!username) { setLoginError("Ilagay ang username"); return; }
    if (!password) { setLoginError("Ilagay ang password"); return; }
    setLoading(true);
    const { data, error } = await supabase
      .from("barangay_accounts")
      .select("*")
      .eq("username", username.trim())
      .eq("password", password)
      .single();
    setLoading(false);
    if (error || !data) {
      setLoginError("Mali ang username o password. Subukan ulit.");
      return;
    }
    setLoggedInBarangay(data.barangay);
    setLoggedInUser(data.full_name || data.username);
    setProfileName(data.full_name || data.username);
    await loadApplications(data.barangay);
    await loadOnlineApplications(data.barangay);
    await loadResidents(data.barangay);
    setCurrentPage("dashboard");
  };

  const loadResidents = async (barangay: string) => {
    const { data } = await supabase
      .from("residents")
      .select("*")
      .eq("barangay", barangay)
      .eq("is_active", true)
      .order("last_name", { ascending: true });
    if (data) {
      setResidents(data.map(r => ({
        id: r.id,
        firstName: r.first_name,
        middleName: r.middle_name ?? "",
        lastName: r.last_name,
        suffix: r.suffix ?? "",
        birthdate: r.birthdate ?? "",
        sex: r.sex ?? "",
        civilStatus: r.civil_status ?? "",
        mobile: r.mobile ?? "",
        houseNo: r.house_no ?? "",
        street: r.street ?? "",
        purok: r.purok ?? "",
        barangay: r.barangay,
        sector: (r.sector ?? "") as Sector,
        sectorLabel: r.sector_label ?? "",
        pwdIdNo: r.pwd_id_no ?? "",
        seniorIdNo: r.senior_id_no ?? "",
        soloParentIdNo: r.solo_parent_id_no ?? "",
        registeredAt: r.registered_at ?? "",
      })));
    }
  };

  const handleVerifyResident = async (appId: string, firstName: string, lastName: string) => {
    setVerifyingAppId(appId);
    const { data } = await supabase
      .from("residents")
      .select("id")
      .ilike("first_name", `%${firstName}%`)
      .ilike("last_name", `%${lastName}%`)
      .limit(1);
    const found = data && data.length > 0;
    const residentId = found ? data[0].id : null;
    await supabase.from("online_applications")
      .update({ resident_verified: found, resident_id: residentId })
      .eq("id", appId);
    setOnlineApplications(prev => prev.map(a =>
      a.id === appId ? { ...a, residentVerified: found, residentId: residentId ?? undefined } : a
    ));
    setSelectedOnlineApp(prev =>
      prev?.id === appId ? { ...prev, residentVerified: found, residentId: residentId ?? undefined } : prev
    );
    setVerifyingAppId(null);
  };

  const handleLogout = () => {
    setCurrentPage("login");
    setUsername("");
    setPassword("");
    setLoggedInBarangay("");
    setLoggedInUser("");
    setApplications([]);
    setOnlineApplications([]);
    setResidents([]);
    setSelectedOnlineApp(null);
  };

  const getStatusBadge = (status: Application["status"]) => {
    const styles = {
      pending: "bg-orange-100 text-orange-700 border-orange-200",
      validated: "bg-blue-100 text-blue-700 border-blue-200",
      forwarded: "bg-green-100 text-green-700 border-green-200",
      incomplete: "bg-red-100 text-red-700 border-red-200"
    };
    const labels = {
      pending: "Pending",
      validated: "Validated",
      forwarded: "Forwarded",
      incomplete: "Incomplete"
    };
    return (
      <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
        {labels[status]}
      </span>
    );
  };

  if (currentPage === "login") {
    return (
      <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 opacity-5 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSI1MCIgY3k9IjUwIiByPSI0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMUU0MEFGIiBzdHJva2Utd2lkdGg9IjIiLz48L3N2Zz4=')]" />
        
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 relative z-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
              <ShieldCheck className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Barangay E-Ayuda System</h1>
            <p className="text-sm text-gray-600">Mabilis na Tulong, Mula sa Barangay</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Username <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Ilagay ang iyong username"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ilagay ang iyong password"
                  className="w-full pl-10 pr-12 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {loginError && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{loginError}</span>
              </div>
            )}

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors shadow-lg shadow-blue-600/30 min-h-[48px]"
            >
              {loading ? "Sinusuri..." : "Mag-login"}
            </button>
          </form>


          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500 mb-2">
              May problema sa pag-login? Kontakin ang IT Support
            </p>
            <p className="text-xs text-gray-400">© 2026 San Pascual, Masbate • v1.0.0</p>
          </div>
        </div>
      </div>
    );
  }

  // ── Public: Resident Online Application Form ─────────────────────────────
  if (currentPage === "apply-online") {
    const setField = (k: keyof typeof onlineForm, v: string) =>
      setOnlineForm(prev => ({ ...prev, [k]: v }));

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-green-600 to-green-700 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
              <Globe className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">Online Application for Assistance</h1>
            <p className="text-gray-600 text-sm">San Pascual, Masbate — Barangay E-Ayuda System</p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 lg:p-8">
            <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 mb-6 text-sm text-blue-800">
              Punan ang lahat ng patlang na may <span className="text-red-500 font-bold">*</span>. Ang inyong aplikasyon ay ipapadala sa inyong barangay para sa pagsusuri.
            </div>

            <form onSubmit={handleOnlineSubmit} className="space-y-6">
              {/* Personal Info */}
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Impormasyon ng Aplikante</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pangalan (First Name) <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={onlineForm.firstName}
                      onChange={e => setField("firstName", e.target.value)}
                      placeholder="Juan"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Apelyido (Last Name) <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={onlineForm.lastName}
                      onChange={e => setField("lastName", e.target.value)}
                      placeholder="Dela Cruz"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Petsa ng Kapanganakan <span className="text-red-500">*</span></label>
                    <input
                      type="date"
                      required
                      value={onlineForm.birthdate}
                      onChange={e => setField("birthdate", e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Kasarian <span className="text-red-500">*</span></label>
                    <select
                      required
                      value={onlineForm.sex}
                      onChange={e => setField("sex", e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="">Pumili...</option>
                      <option value="Male">Lalaki (Male)</option>
                      <option value="Female">Babae (Female)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Mobile Number <span className="text-red-500">*</span></label>
                    <input
                      type="tel"
                      required
                      value={onlineForm.mobile}
                      onChange={e => setField("mobile", e.target.value)}
                      placeholder="0917-XXX-XXXX"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Barangay <span className="text-red-500">*</span></label>
                    <select
                      required
                      value={onlineForm.barangay}
                      onChange={e => setField("barangay", e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="">Pumili ng barangay...</option>
                      {BARANGAYS.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Assistance Details */}
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">Detalye ng Tulong na Hinihiling</h3>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-3">Sektor <span className="text-red-500">*</span></label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {SECTORS.map(sector => {
                      const Icon = sector.icon;
                      const selected = onlineForm.sector === sector.id;
                      return (
                        <button
                          key={sector.id}
                          type="button"
                          onClick={() => setField("sector", sector.id)}
                          className={`flex items-center gap-3 p-3 border-2 rounded-xl transition-all min-h-[56px] ${
                            selected ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-green-400"
                          }`}
                        >
                          <div className={`p-1.5 rounded-lg ${sector.color}`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-sm font-medium text-gray-900 text-left">{sector.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Uri ng Tulong <span className="text-red-500">*</span></label>
                    <select
                      required
                      value={onlineForm.assistance}
                      onChange={e => setField("assistance", e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    >
                      <option value="">Pumili...</option>
                      <option>Medical Assistance</option>
                      <option>Burial Assistance</option>
                      <option>Emergency Aid</option>
                      <option>Social Pension</option>
                      <option>Educational Assistance</option>
                      <option>Livelihood Programs</option>
                      <option>Assistive Devices</option>
                      <option>Scholarship Grant</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Halagang Hinihiling <span className="text-red-500">*</span></label>
                    <input
                      type="number"
                      required
                      min={1}
                      value={onlineForm.amount}
                      onChange={e => setField("amount", e.target.value)}
                      placeholder="₱ 0.00"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Dahilan / Layunin <span className="text-red-500">*</span></label>
                  <textarea
                    required
                    rows={4}
                    value={onlineForm.purpose}
                    onChange={e => setField("purpose", e.target.value)}
                    placeholder="Ipaliwanag ang dahilan ng inyong aplikasyon..."
                    maxLength={500}
                    className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                  />
                  <p className="text-xs text-gray-500 mt-1">{onlineForm.purpose.length}/500 characters</p>
                </div>
              </div>

              {/* Document Upload */}
              <div>
                <h3 className="text-base font-semibold text-gray-900 mb-1 pb-2 border-b border-gray-200">Mga Dokumento (Optional)</h3>
                <p className="text-sm text-gray-500 mb-3">Mag-upload ng inyong mga supporting documents. PDF, JPG, o PNG — hanggang 5MB bawat isa.</p>
                <label className="flex items-center gap-4 p-4 border-2 border-dashed border-gray-300 rounded-xl hover:border-green-400 hover:bg-green-50 transition-colors cursor-pointer group mb-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-green-200 transition-colors">
                    <Plus className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-700 group-hover:text-green-700">Pumili ng mga dokumento</p>
                    <p className="text-xs text-gray-400">Pwedeng pumili ng maraming files nang sabay</p>
                  </div>
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png"
                    multiple
                    className="hidden"
                    onChange={e => {
                      const files = Array.from(e.target.files ?? []);
                      setOnlineFiles(prev => [...prev, ...files].slice(0, 10));
                    }}
                  />
                  <span className="shrink-0 px-4 py-2 bg-white border border-gray-300 group-hover:border-green-400 text-gray-600 group-hover:text-green-700 text-xs font-medium rounded-lg transition-colors">Browse</span>
                </label>
                {onlineFiles.length > 0 && (
                  <div className="space-y-2">
                    {onlineFiles.map((file, idx) => (
                      <div key={idx} className="flex items-center gap-3 px-4 py-2.5 bg-green-50 border border-green-200 rounded-lg">
                        <Check className="w-4 h-4 text-green-600 shrink-0" />
                        <span className="text-sm text-gray-800 flex-1 truncate">{file.name}</span>
                        <span className="text-xs text-gray-500 shrink-0">{(file.size / 1024).toFixed(0)} KB</span>
                        <button type="button" onClick={() => setOnlineFiles(prev => prev.filter((_, i) => i !== idx))} className="text-gray-400 hover:text-red-500 transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setCurrentPage("login")}
                  className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors min-h-[48px]"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Bumalik
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-6 py-3 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white font-semibold rounded-lg shadow-lg shadow-green-600/30 transition-all min-h-[48px]"
                >
                  {loading ? "Isinusumite..." : "Isumite ang Aplikasyon"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // ── Public: Success Page ──────────────────────────────────────────────────
  if (currentPage === "apply-success") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-14 h-14 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Matagumpay na Naisumite!</h1>
          <p className="text-gray-600 mb-2">
            Ang inyong aplikasyon ay natanggap na ng inyong barangay.
          </p>
          <p className="text-gray-500 text-sm mb-8">
            Makikipag-ugnayan ang inyong barangay kapag may update na sa inyong aplikasyon. Mangyaring hintayin ang kanilang tawag o mensahe.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-xl px-5 py-4 mb-6 text-left">
            <p className="text-sm font-semibold text-green-800 mb-1">Reference Number</p>
            <p className="text-xl font-mono font-bold text-green-700">
              ONLINE-2026-{String(onlineApplications.length).padStart(4, "0")}
            </p>
            <p className="text-xs text-green-600 mt-1">I-save ang reference number na ito para sa inyong rekord.</p>
          </div>
          <button
            onClick={() => {
              setOnlineForm({ firstName: "", lastName: "", birthdate: "", sex: "", mobile: "", civilStatus: "Single", barangay: "", sector: "" as Sector, assistance: "", amount: "", purpose: "" });
              setCurrentPage("login");
            }}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors min-h-[48px]"
          >
            Bumalik sa Pangunahing Pahina
          </button>
        </div>
      </div>
    );
  }

  // Main Application Layout
  const NavItem = ({ icon: Icon, label, page, active }: { icon: any; label: string; page: Page; active: boolean }) => (
    <button
      onClick={() => {
        setCurrentPage(page);
        setSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
        active 
          ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30" 
          : "text-gray-700 hover:bg-gray-100"
      }`}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <span className="font-medium">{label}</span>
    </button>
  );

  const StatCard = ({ icon: Icon, label, value, trend, color }: any) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      <div className="mb-1">
        <div className="text-3xl font-bold text-gray-900">{value}</div>
      </div>
      <div className="text-sm text-gray-600 mb-2">{label}</div>
      {trend && (
        <div className="flex items-center gap-1 text-xs text-green-600">
          <TrendingUp className="w-3 h-3" />
          <span>{trend}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transform transition-transform duration-200 ease-in-out
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="h-full flex flex-col">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="font-bold text-gray-900">E-Ayuda</div>
                <div className="text-xs text-gray-500">San Pascual</div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            <NavItem icon={Home} label="Dashboard" page="dashboard" active={currentPage === "dashboard"} />
            <NavItem icon={UserPlus} label="Walk-in Registration" page="registration" active={currentPage === "registration"} />
            <NavItem icon={FileText} label="Successful Applications" page="applications" active={currentPage === "applications"} />
            {/* Online Applications inbox with unread badge */}
            <button
              onClick={() => { setCurrentPage("online-inbox"); setSidebarOpen(false); }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                currentPage === "online-inbox"
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Inbox className="w-5 h-5 flex-shrink-0" />
              <span className="font-medium flex-1 text-left">Online Applications</span>
              {onlineApplications.filter(a => a.status === "new").length > 0 && (
                <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                  currentPage === "online-inbox" ? "bg-white text-blue-600" : "bg-green-500 text-white"
                }`}>
                  {onlineApplications.filter(a => a.status === "new").length}
                </span>
              )}
            </button>
            <NavItem icon={Database} label="Residents Database" page="residents" active={currentPage === "residents"} />
            <NavItem icon={BarChart3} label="Reports" page="reports" active={currentPage === "reports"} />
            <NavItem icon={Settings} label="Settings" page="settings" active={currentPage === "settings"} />
          </nav>

          {/* User Info */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-gray-900 truncate">{loggedInUser}</div>
                <div className="text-xs text-gray-500">BSWDO</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <div>
                <h2 className="text-xl font-bold text-gray-900">
                  {currentPage === "dashboard" && "Dashboard"}
                  {currentPage === "registration" && "Walk-in Registration"}
                  {currentPage === "applications" && "Matagumpay na Aplikasyon"}
                  {currentPage === "online-inbox" && "Online Applications Inbox"}
                  {currentPage === "residents" && "Database ng mga Residente"}
                  {currentPage === "reports" && "Mga Ulat at Statistics"}
                  {currentPage === "settings" && "Mga Setting"}
                </h2>
                <div className="flex items-center gap-2 text-sm text-gray-500 mt-0.5">
                  <MapPin className="w-4 h-4" />
                  <span>Barangay {loggedInBarangay}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-sm text-gray-600">
                Mayo 20, 2026
              </div>
              <button className="relative p-2 hover:bg-gray-100 rounded-lg">
                <Bell className="w-5 h-5 text-gray-600" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
              </button>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          {currentPage === "dashboard" && (
            <div className="space-y-6">
              {/* Welcome Section */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
                <h1 className="text-2xl font-bold mb-2">Magandang araw, {loggedInUser}!</h1>
                <p className="text-blue-100">Barangay {loggedInBarangay} • {new Date().toLocaleDateString("fil-PH", { year: "numeric", month: "long", day: "numeric" })}</p>
              </div>

              {/* Statistics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  icon={FileText}
                  label="Kabuuang Aplikasyon"
                  value={String(applications.length + onlineApplications.length)}
                  trend="Lahat ng aplikasyon"
                  color="bg-blue-100 text-blue-600"
                />
                <StatCard
                  icon={Clock}
                  label="Pending Validation"
                  value={String(onlineApplications.filter(a => a.status === "new" || a.status === "accepted").length)}
                  trend="Kailangan aksyunan"
                  color="bg-orange-100 text-orange-600"
                />
                <StatCard
                  icon={Send}
                  label="Forwarded"
                  value={String(applications.filter(a => a.status === "forwarded").length + onlineApplications.filter(a => a.status === "forwarded").length)}
                  trend="Na-forward na"
                  color="bg-green-100 text-green-600"
                />
                <StatCard
                  icon={Users}
                  label="Registered Residents"
                  value={residents.length.toLocaleString()}
                  trend="Sa barangay"
                  color="bg-purple-100 text-purple-600"
                />
              </div>

              {/* Quick Actions */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Mabilis na Aksyon</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <button
                    onClick={() => setCurrentPage("registration")}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-xl shadow-lg shadow-blue-600/30 transition-all hover:scale-105 min-h-[48px]"
                  >
                    <Plus className="w-6 h-6 mx-auto mb-2" />
                    <span className="font-medium">Mag-register ng Walk-in</span>
                  </button>
                  <button onClick={() => setCurrentPage("online-inbox")} className="bg-white hover:bg-gray-50 border-2 border-gray-200 text-gray-700 p-4 rounded-xl transition-all hover:scale-105 min-h-[48px]">
                    <Clock className="w-6 h-6 mx-auto mb-2" />
                    <span className="font-medium">Tingnan ang Pending</span>
                  </button>
                  <button onClick={() => setCurrentPage("applications")} className="bg-white hover:bg-gray-50 border-2 border-gray-200 text-gray-700 p-4 rounded-xl transition-all hover:scale-105 min-h-[48px]">
                    <Send className="w-6 h-6 mx-auto mb-2" />
                    <span className="font-medium">I-forward sa Sector</span>
                  </button>
                  <button onClick={() => setCurrentPage("reports")} className="bg-white hover:bg-gray-50 border-2 border-gray-200 text-gray-700 p-4 rounded-xl transition-all hover:scale-105 min-h-[48px]">
                    <Download className="w-6 h-6 mx-auto mb-2" />
                    <span className="font-medium">Mag-print ng Report</span>
                  </button>
                </div>
              </div>

              {/* Recent Applications */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Mga Kamakailang Aplikasyon</h3>
                  <button 
                    onClick={() => setCurrentPage("applications")}
                    className="text-sm text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
                  >
                    View All
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Application ID</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Applicant</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Sector</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Amount</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {applications.slice(0, 5).map((app) => (
                          <tr key={app.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 text-sm font-medium text-blue-600">{app.id}</td>
                            <td className="px-6 py-4">
                              <div className="text-sm font-medium text-gray-900">{app.applicantName}</div>
                              <div className="text-xs text-gray-500">{app.assistance}</div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                SECTORS.find(s => s.id === app.sector)?.color || "bg-gray-100 text-gray-700"
                              }`}>
                                {app.sectorLabel}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm font-semibold text-gray-900">₱{app.amount.toLocaleString()}</td>
                            <td className="px-6 py-4">{getStatusBadge(app.status)}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{app.date}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentPage === "registration" && (
            <div className="max-w-5xl mx-auto">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 lg:p-8">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Walk-in Application Registration</h2>
                  <p className="text-gray-600">Mag-register ng bagong aplikasyon mula sa walk-in na residente</p>
                </div>

                {walkinSuccess && (
                  <div className="mb-6 flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-green-800">
                    <Check className="w-5 h-5 text-green-600 shrink-0" />
                    <div>
                      <p className="font-semibold text-sm">Matagumpay na na-forward sa MSWDO!</p>
                      <p className="text-xs text-green-700 mt-0.5">Ang aplikasyon ay nai-save na sa database at naka-forward na sa MSWDO para sa proseso.</p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleWalkinSubmit} className="space-y-8">
                  {/* Section 1: Applicant Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                      Impormasyon ng Aplikante
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={walkinForm.firstName}
                          onChange={e => setWalkinForm(prev => ({ ...prev, firstName: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Pangalan"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Middle Name
                        </label>
                        <input
                          type="text"
                          value={walkinForm.middleName}
                          onChange={e => setWalkinForm(prev => ({ ...prev, middleName: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Gitnang pangalan"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={walkinForm.lastName}
                          onChange={e => setWalkinForm(prev => ({ ...prev, lastName: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Apelyido"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Suffix
                        </label>
                        <select
                          value={walkinForm.suffix}
                          onChange={e => setWalkinForm(prev => ({ ...prev, suffix: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Wala</option>
                          <option>Jr.</option>
                          <option>Sr.</option>
                          <option>II</option>
                          <option>III</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Birthdate <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="date"
                          required
                          value={walkinForm.birthdate}
                          onChange={e => setWalkinForm(prev => ({ ...prev, birthdate: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Sex <span className="text-red-500">*</span>
                        </label>
                        <div className="flex gap-6 pt-2">
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="walkin-sex"
                              value="Male"
                              checked={walkinForm.sex === "Male"}
                              onChange={e => setWalkinForm(prev => ({ ...prev, sex: e.target.value }))}
                              className="w-4 h-4 text-blue-600"
                            />
                            <span className="text-sm">Male</span>
                          </label>
                          <label className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="walkin-sex"
                              value="Female"
                              checked={walkinForm.sex === "Female"}
                              onChange={e => setWalkinForm(prev => ({ ...prev, sex: e.target.value }))}
                              className="w-4 h-4 text-blue-600"
                            />
                            <span className="text-sm">Female</span>
                          </label>
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Civil Status <span className="text-red-500">*</span>
                        </label>
                        <select
                          required
                          value={walkinForm.civilStatus}
                          onChange={e => setWalkinForm(prev => ({ ...prev, civilStatus: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Pumili...</option>
                          <option>Single</option>
                          <option>Married</option>
                          <option>Widowed</option>
                          <option>Separated</option>
                          <option>Annulled</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          required
                          value={walkinForm.mobile}
                          onChange={e => setWalkinForm(prev => ({ ...prev, mobile: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="0917-XXX-XXXX"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Complete Address */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                      Kumpletong Address
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          House / Lot No. <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={walkinForm.houseNo}
                          onChange={e => setWalkinForm(prev => ({ ...prev, houseNo: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Blk 1 Lot 2 / House No. 123"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Street / Road
                        </label>
                        <input
                          type="text"
                          value={walkinForm.street}
                          onChange={e => setWalkinForm(prev => ({ ...prev, street: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Pangalan ng kalye"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Purok / Sitio
                        </label>
                        <input
                          type="text"
                          value={walkinForm.purok}
                          onChange={e => setWalkinForm(prev => ({ ...prev, purok: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="hal. Purok 3, Sitio Malaya"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Barangay <span className="text-red-500">*</span>
                        </label>
                        <select
                          required
                          value={walkinForm.barangay || loggedInBarangay}
                          onChange={e => setWalkinForm(prev => ({ ...prev, barangay: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Pumili ng barangay...</option>
                          {BARANGAYS.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Municipality
                        </label>
                        <input
                          type="text"
                          readOnly
                          value="San Pascual"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Province
                        </label>
                        <input
                          type="text"
                          readOnly
                          value="Masbate"
                          className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-600"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Assistance Details */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">
                      Detalye ng Tulong na Hinihiling
                    </h3>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-gray-700 mb-3">
                        Sector <span className="text-red-500">*</span>
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                        {SECTORS.map((sector) => {
                          const Icon = sector.icon;
                          const isActive = walkinSector === sector.id;
                          return (
                            <button
                              key={sector.id}
                              type="button"
                              onClick={() => setWalkinSector(sector.id as Sector)}
                              className={`flex items-center gap-3 p-4 border-2 rounded-xl transition-all min-h-[60px] ${isActive ? "border-blue-500 bg-blue-50 shadow-md shadow-blue-100" : "border-gray-200 hover:border-blue-400 hover:bg-blue-50"}`}
                            >
                              <div className={`p-2 rounded-lg ${sector.color}`}>
                                <Icon className="w-5 h-5" />
                              </div>
                              <span className={`text-sm font-medium ${isActive ? "text-blue-700" : "text-gray-900"}`}>{sector.label}</span>
                              {isActive && <Check className="w-4 h-4 text-blue-600 ml-auto shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Type of Assistance <span className="text-red-500">*</span>
                        </label>
                        <select
                          required
                          value={walkinAssistance}
                          onChange={e => setWalkinAssistance(e.target.value)}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Pumili ng uri ng tulong...</option>
                          <option>Medical Assistance</option>
                          <option>Burial Assistance</option>
                          <option>Emergency Aid</option>
                          <option>Social Pension</option>
                          <option>Educational Assistance</option>
                          <option>Livelihood Programs</option>
                          <option>Assistive Devices</option>
                          <option>Scholarship Grant</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Requested Amount <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="number"
                          required
                          min="0"
                          value={walkinForm.amount}
                          onChange={e => setWalkinForm(prev => ({ ...prev, amount: e.target.value }))}
                          className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="₱ 0.00"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Purpose / Reason <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={walkinForm.purpose}
                        onChange={e => setWalkinForm(prev => ({ ...prev, purpose: e.target.value }))}
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Ipaliwanag ang dahilan ng aplikasyon..."
                        maxLength={500}
                      />
                      <p className="text-xs text-gray-500 mt-1">{walkinForm.purpose.length}/500 characters</p>
                    </div>
                  </div>

                  {/* Section 4: Supporting Documents — conditional on assistance type */}
                  {!walkinAssistance ? (
                    <div className="rounded-2xl border-2 border-dashed border-gray-200 p-10 text-center bg-gray-50">
                      <FileCheck className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-sm font-semibold text-gray-500 mb-1">Mga Kinakailangan Dokumento</p>
                      <p className="text-xs text-gray-400">
                        Pumili muna ng <span className="font-semibold text-blue-500">Uri ng Tulong</span> sa itaas para makita ang mga kinakailangang dokumento.
                      </p>
                    </div>
                  ) : (() => {
                    const REQUIREMENTS: Record<string, { label: string; id: string; required: boolean; hint: string }[]> = {
                      "Medical Assistance": [
                        { label: "Valid Government-Issued ID", id: "doc-id", required: true, hint: "SSS, PhilHealth, GSIS, Voter's ID, Passport, atbp." },
                        { label: "Certificate of Indigency", id: "doc-indigency", required: true, hint: "Mula sa inyong Barangay" },
                        { label: "Medical Certificate", id: "doc-medical", required: true, hint: "Mula sa lisensyadong doktor — kasama ang diagnosis at reseta" },
                        { label: "Hospital / Medical Bills", id: "doc-bills", required: true, hint: "Opisyal na resibo o statement of account mula sa ospital" },
                        { label: "Proof of Residency", id: "doc-residency", required: false, hint: "Barangay Clearance o utility bill" },
                      ],
                      "Burial Assistance": [
                        { label: "Valid Government-Issued ID", id: "doc-id", required: true, hint: "ID ng nag-aaplay na kamag-anak" },
                        { label: "Death Certificate", id: "doc-death", required: true, hint: "Mula sa PSA o lokal na civil registry" },
                        { label: "Certificate of Indigency", id: "doc-indigency", required: true, hint: "Mula sa inyong Barangay" },
                        { label: "Proof of Relationship", id: "doc-relation", required: true, hint: "Birth Certificate o Marriage Certificate" },
                        { label: "Funeral / Burial Bills", id: "doc-bills", required: false, hint: "Resibo mula sa funeral home kung mayroon" },
                      ],
                      "Emergency Aid": [
                        { label: "Valid Government-Issued ID", id: "doc-id", required: true, hint: "Anumang valid government-issued ID" },
                        { label: "Certificate of Indigency", id: "doc-indigency", required: true, hint: "Mula sa inyong Barangay" },
                        { label: "Proof of Emergency / Incident", id: "doc-incident", required: true, hint: "Police report, disaster certification, o katulad nito" },
                        { label: "Proof of Residency", id: "doc-residency", required: true, hint: "Barangay Clearance o utility bill" },
                      ],
                      "Social Pension": [
                        { label: "Valid Government-Issued ID", id: "doc-id", required: true, hint: "Senior Citizen ID, OSCA ID, o katulad nito" },
                        { label: "Birth Certificate", id: "doc-birth", required: true, hint: "Mula sa PSA — nagpapatunay ng edad" },
                        { label: "Certificate of Indigency", id: "doc-indigency", required: true, hint: "Mula sa inyong Barangay" },
                        { label: "Proof of Residency", id: "doc-residency", required: true, hint: "Barangay Clearance o utility bill" },
                        { label: "OSCA Registration", id: "doc-osca", required: false, hint: "Kung available — registration sa Office for Senior Citizens Affairs" },
                      ],
                      "Educational Assistance": [
                        { label: "Valid Government-Issued ID", id: "doc-id", required: true, hint: "ID ng magulang o guardian" },
                        { label: "Certificate of Indigency", id: "doc-indigency", required: true, hint: "Mula sa inyong Barangay" },
                        { label: "Certificate of Enrollment / Acceptance Letter", id: "doc-enrollment", required: true, hint: "Mula sa paaralan para sa kasalukuyang school year" },
                        { label: "Latest Report Card / Grades", id: "doc-grades", required: true, hint: "Para sa mga kasalukuyang nag-aaral" },
                        { label: "Proof of Residency", id: "doc-residency", required: false, hint: "Barangay Clearance o utility bill" },
                      ],
                      "Livelihood Programs": [
                        { label: "Valid Government-Issued ID", id: "doc-id", required: true, hint: "Anumang valid government-issued ID" },
                        { label: "Certificate of Indigency", id: "doc-indigency", required: true, hint: "Mula sa inyong Barangay" },
                        { label: "Business Proposal / Project Plan", id: "doc-proposal", required: true, hint: "Detalye ng nilalayon na negosyo o livelihood project" },
                        { label: "Proof of Residency", id: "doc-residency", required: true, hint: "Barangay Clearance o utility bill" },
                        { label: "DTI / Business Permit (kung mayroon)", id: "doc-permit", required: false, hint: "Para sa mga kasalukuyang may negosyo" },
                      ],
                      "Assistive Devices": [
                        { label: "Valid Government-Issued ID", id: "doc-id", required: true, hint: "PWD ID, anumang valid government-issued ID" },
                        { label: "PWD Identification Card", id: "doc-pwd", required: true, hint: "Ibinigay ng NCDA o lokal na gobyerno" },
                        { label: "Medical Certificate", id: "doc-medical", required: true, hint: "Nagpapatunay ng kapansanan at pangangailangan ng assistive device" },
                        { label: "Certificate of Indigency", id: "doc-indigency", required: true, hint: "Mula sa inyong Barangay" },
                        { label: "Prescription for Device", id: "doc-prescription", required: false, hint: "Mula sa lisensyadong doktor o therapist" },
                      ],
                      "Scholarship Grant": [
                        { label: "Valid Government-Issued ID", id: "doc-id", required: true, hint: "ID ng mag-aaral o magulang/guardian" },
                        { label: "Certificate of Indigency", id: "doc-indigency", required: true, hint: "Mula sa inyong Barangay" },
                        { label: "Certificate of Enrollment / Acceptance Letter", id: "doc-enrollment", required: true, hint: "Mula sa kolehiyo o unibersidad" },
                        { label: "Latest Grades / Transcript", id: "doc-grades", required: true, hint: "Para sa mga nagpapatuloy ng pag-aaral" },
                        { label: "Essay / Letter of Intent", id: "doc-essay", required: false, hint: "Bakit nararapat sa scholarship — optional pero inirerekomenda" },
                      ],
                    };
                    const reqs = REQUIREMENTS[walkinAssistance] ?? [];
                    return (
                      <div>
                        <div className="flex items-center gap-3 mb-1 pb-2 border-b border-gray-200">
                          <h3 className="text-lg font-semibold text-gray-900">Mga Kinakailangan Dokumento</h3>
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">{walkinAssistance}</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-4">I-upload ang bawat dokumento nang isa-isa. PDF, JPG, o PNG — hanggang 5MB bawat isa.</p>
                        <div className="space-y-4">
                          {reqs.map(({ label, id, required, hint }) => (
                            <div key={id} className="rounded-xl border border-gray-200 overflow-hidden">
                              <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 border-b border-gray-200">
                                <FileCheck className="w-4 h-4 text-gray-400 shrink-0" />
                                <span className="text-sm font-semibold text-gray-800 flex-1">
                                  {label}{required && <span className="text-red-500 ml-1">*</span>}
                                </span>
                                {required
                                  ? <span className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full">Required</span>
                                  : <span className="text-xs font-medium text-gray-500 bg-gray-100 border border-gray-200 px-2 py-0.5 rounded-full">Optional</span>
                                }
                              </div>
                              <div className="p-4">
                                <p className="text-xs text-gray-500 mb-3">{hint}</p>
                                <label htmlFor={id} className={`flex items-center gap-4 p-4 border-2 border-dashed rounded-xl transition-colors cursor-pointer group ${walkinFiles[id] ? "border-green-400 bg-green-50" : "border-gray-300 hover:border-blue-400 hover:bg-blue-50"}`}>
                                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 transition-colors ${walkinFiles[id] ? "bg-green-100" : "bg-blue-100 group-hover:bg-blue-200"}`}>
                                    {walkinFiles[id] ? <Check className="w-5 h-5 text-green-600" /> : <Plus className="w-5 h-5 text-blue-600" />}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    {walkinFiles[id] ? (
                                      <p className="text-sm font-medium text-green-700 truncate">{walkinFiles[id].name}</p>
                                    ) : (
                                      <p className="text-sm font-medium text-gray-700 group-hover:text-blue-700">Pumili ng file o i-drag dito</p>
                                    )}
                                    <p className="text-xs text-gray-400">PDF, JPG, PNG — max 5MB</p>
                                  </div>
                                  <input
                                    id={id}
                                    type="file"
                                    accept=".pdf,.jpg,.jpeg,.png"
                                    className="hidden"
                                    onChange={e => {
                                      const file = e.target.files?.[0];
                                      if (file) setWalkinFiles(prev => ({ ...prev, [id]: file }));
                                    }}
                                  />
                                  <span className={`shrink-0 px-4 py-2 border text-xs font-medium rounded-lg transition-colors ${walkinFiles[id] ? "bg-green-50 border-green-300 text-green-700" : "bg-white border-gray-300 group-hover:border-blue-400 text-gray-600 group-hover:text-blue-700"}`}>
                                    {walkinFiles[id] ? "Palitan" : "Browse"}
                                  </span>
                                </label>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })()}

                  {/* Form Actions */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={() => {
                        setWalkinForm({ firstName: "", middleName: "", lastName: "", suffix: "", birthdate: "", sex: "", civilStatus: "", mobile: "", houseNo: "", street: "", purok: "", barangay: "", amount: "", purpose: "" });
                        setWalkinSector("");
                        setWalkinAssistance("");
                        setWalkinFiles({});
                      }}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors min-h-[48px]"
                    >
                      I-clear ang Form
                    </button>
                    <button
                      type="button"
                      onClick={() => setCurrentPage("dashboard")}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors min-h-[48px]"
                    >
                      I-cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-medium rounded-lg shadow-lg shadow-blue-600/30 transition-all min-h-[48px] flex items-center justify-center gap-2"
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Nagse-save...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>I-forward sa MSWDO</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {currentPage === "applications" && (() => {
            // Merge walk-in forwarded + online forwarded into one unified list
            const walkinForwarded = applications
              .filter(a => a.status === "forwarded")
              .map(a => ({
                id: a.id,
                applicantName: a.applicantName,
                sector: a.sector,
                sectorLabel: a.sectorLabel,
                assistance: a.assistance,
                amount: a.amount,
                date: a.date,
                source: "Walk-in" as const,
                barangay: loggedInBarangay,
              }));

            const onlineForwarded = onlineApplications
              .filter(a => a.status === "forwarded")
              .map(a => ({
                id: a.id,
                applicantName: a.applicantName,
                sector: a.sector,
                sectorLabel: a.sectorLabel,
                assistance: a.assistance,
                amount: a.amount,
                date: a.submittedAt,
                source: "Online" as const,
                barangay: a.barangay,
              }));

            const allSuccessful = [...walkinForwarded, ...onlineForwarded];
            const totalAmount = allSuccessful.reduce((sum, a) => sum + a.amount, 0);

            return (
              <div className="space-y-6">
                {/* Page banner */}
                <div className="bg-gradient-to-r from-teal-600 to-teal-700 rounded-2xl p-5 flex items-center gap-4 text-white">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold">Mga Matagumpay na Aplikasyon</h2>
                    <p className="text-teal-100 text-sm">Lahat ng aplikasyong na-forward na sa MSWDO — mula sa walk-in at online na mga residente.</p>
                  </div>
                </div>

                {/* Summary Cards */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                    <div className="text-2xl font-bold text-gray-900 mb-0.5">{allSuccessful.length}</div>
                    <div className="text-sm text-gray-600">Kabuuang Nai-forward</div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
                    <div className="text-2xl font-bold text-blue-700 mb-0.5">{walkinForwarded.length}</div>
                    <div className="text-sm text-blue-600">Walk-in</div>
                  </div>
                  <div className="bg-teal-50 rounded-xl p-5 border border-teal-200">
                    <div className="text-2xl font-bold text-teal-700 mb-0.5">{onlineForwarded.length}</div>
                    <div className="text-sm text-teal-600">Online</div>
                  </div>
                  <div className="bg-green-50 rounded-xl p-5 border border-green-200">
                    <div className="text-sm font-bold text-green-700 mb-0.5">₱{totalAmount.toLocaleString()}</div>
                    <div className="text-sm text-green-600">Kabuuang Halaga</div>
                  </div>
                </div>

                {/* Search + Filter */}
                <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="md:col-span-1 relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Hanapin ang pangalan o ID..."
                        className="w-full pl-9 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                      />
                    </div>
                    <select className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
                      <option value="">Lahat ng Sektor</option>
                      {SECTORS.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
                    </select>
                    <select className="px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm">
                      <option value="">Lahat ng Source</option>
                      <option value="Walk-in">Walk-in</option>
                      <option value="Online">Online</option>
                    </select>
                  </div>
                </div>

                {/* Table */}
                {allSuccessful.length === 0 ? (
                  <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                    <CheckCircle2 className="w-14 h-14 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-base font-semibold text-gray-700 mb-1">Wala pang matagumpay na aplikasyon</h3>
                    <p className="text-sm text-gray-500">Ang mga aplikasyong na-forward sa MSWDO ay lalabas dito.</p>
                  </div>
                ) : (
                  <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Application ID</th>
                            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Aplikante</th>
                            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Barangay</th>
                            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Sektor</th>
                            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Uri ng Tulong</th>
                            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Halaga</th>
                            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Source</th>
                            <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {allSuccessful.map((app) => (
                            <tr key={app.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-5 py-4 text-sm font-mono font-medium text-blue-600">{app.id}</td>
                              <td className="px-5 py-4">
                                <div className="text-sm font-semibold text-gray-900">{app.applicantName}</div>
                                <div className="text-xs text-gray-400">{app.date}</div>
                              </td>
                              <td className="px-5 py-4 text-sm text-gray-700">{app.barangay}</td>
                              <td className="px-5 py-4">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                                  SECTORS.find(s => s.id === app.sector)?.color || "bg-gray-100 text-gray-700"
                                }`}>
                                  {app.sectorLabel}
                                </span>
                              </td>
                              <td className="px-5 py-4 text-sm text-gray-700">{app.assistance}</td>
                              <td className="px-5 py-4 text-sm font-bold text-gray-900">₱{app.amount.toLocaleString()}</td>
                              <td className="px-5 py-4">
                                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                  app.source === "Online"
                                    ? "bg-teal-100 text-teal-700"
                                    : "bg-blue-100 text-blue-700"
                                }`}>
                                  {app.source}
                                </span>
                              </td>
                              <td className="px-5 py-4">
                                <span className="flex items-center gap-1.5 text-xs font-semibold text-teal-700">
                                  <CheckCircle2 className="w-4 h-4" />
                                  Forwarded sa MSWDO
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="px-5 py-3 border-t border-gray-100 flex items-center justify-between bg-gray-50">
                      <p className="text-xs text-gray-500">
                        {allSuccessful.length} record{allSuccessful.length !== 1 ? "s" : ""} — lahat ay forwarded na sa MSWDO
                      </p>
                      <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors">
                        <Download className="w-3.5 h-3.5" />
                        I-export
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {currentPage === "residents" && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search residents..."
                    className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                <button className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 min-h-[48px]">
                  <Plus className="w-5 h-5" />
                  Mag-register ng Bagong Residente
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-white rounded-xl p-5 border border-gray-200">
                  <div className="text-2xl font-bold text-gray-900 mb-1">{residents.length}</div>
                  <div className="text-sm text-gray-600">Kabuuang Residente</div>
                </div>
                <div className="bg-blue-50 rounded-xl p-5 border border-blue-200">
                  <div className="text-2xl font-bold text-blue-700 mb-1">{residents.filter(r => r.sex === "Male").length}</div>
                  <div className="text-sm text-blue-600">Lalaki</div>
                </div>
                <div className="bg-pink-50 rounded-xl p-5 border border-pink-200">
                  <div className="text-2xl font-bold text-pink-700 mb-1">{residents.filter(r => r.sex === "Female").length}</div>
                  <div className="text-sm text-pink-600">Babae</div>
                </div>
                <div className="bg-green-50 rounded-xl p-5 border border-green-200">
                  <div className="text-2xl font-bold text-green-700 mb-1">{residents.filter(r => r.sector === "senior").length}</div>
                  <div className="text-sm text-green-600">Senior Citizens</div>
                </div>
              </div>

              {residents.length === 0 ? (
                <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                  <Database className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">Walang Registered Residents</h3>
                  <p className="text-sm text-gray-500">Wala pang residente na naka-register para sa Barangay {loggedInBarangay}.</p>
                </div>
              ) : (
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-gray-50 border-b border-gray-200">
                        <tr>
                          <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Pangalan</th>
                          <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Kasarian</th>
                          <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Purok</th>
                          <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Mobile</th>
                          <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Sektor</th>
                          <th className="px-5 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {residents
                          .filter(r => {
                            const q = residentSearch.toLowerCase();
                            return !q || `${r.firstName} ${r.lastName}`.toLowerCase().includes(q) || r.mobile.includes(q) || r.purok.toLowerCase().includes(q);
                          })
                          .map(r => (
                          <tr key={r.id} className="hover:bg-gray-50 transition-colors">
                            <td className="px-5 py-4">
                              <div className="text-sm font-semibold text-gray-900">{r.lastName}, {r.firstName}{r.middleName ? ` ${r.middleName[0]}.` : ""}{r.suffix ? ` ${r.suffix}` : ""}</div>
                              <div className="text-xs text-gray-400">{r.birthdate}</div>
                            </td>
                            <td className="px-5 py-4 text-sm text-gray-700">{r.sex}</td>
                            <td className="px-5 py-4 text-sm text-gray-700">{r.purok || "—"}</td>
                            <td className="px-5 py-4 text-sm text-gray-700">{r.mobile || "—"}</td>
                            <td className="px-5 py-4">
                              {r.sectorLabel ? (
                                <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${SECTORS.find(s => s.id === r.sector)?.color || "bg-gray-100 text-gray-700"}`}>
                                  {r.sectorLabel}
                                </span>
                              ) : <span className="text-xs text-gray-400">—</span>}
                            </td>
                            <td className="px-5 py-4">
                              <span className="flex items-center gap-1.5 text-xs font-semibold text-green-700">
                                <Check className="w-3.5 h-3.5" /> Aktibo
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="px-5 py-3 border-t border-gray-100 bg-gray-50">
                    <p className="text-xs text-gray-500">{residents.length} residente — Barangay {loggedInBarangay}</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {currentPage === "reports" && (() => {
            const allApps = [
              ...applications.map(a => ({ ...a, source: "Walk-in" })),
              ...onlineApplications.map(a => ({ id: a.id, applicantName: a.applicantName, sector: a.sector, sectorLabel: a.sectorLabel, assistance: a.assistance, amount: a.amount, status: a.status, date: a.date, source: "Online" }))
            ];
            const sectorData = SECTORS.map(s => ({
              name: s.label,
              count: allApps.filter(a => a.sector === s.id).length,
              color: s.id === "senior" ? "#3b82f6" : s.id === "pwd" ? "#8b5cf6" : s.id === "solo-parent" ? "#f59e0b" : s.id === "women" ? "#ec4899" : s.id === "youth" ? "#10b981" : "#6366f1"
            })).filter(s => s.count > 0);
            const statusData = [
              { name: "Pending", value: allApps.filter(a => a.status === "pending").length, color: "#f59e0b" },
              { name: "Accepted", value: allApps.filter(a => a.status === "accepted").length, color: "#3b82f6" },
              { name: "Validated", value: allApps.filter(a => a.status === "validated").length, color: "#8b5cf6" },
              { name: "Forwarded", value: allApps.filter(a => a.status === "forwarded").length, color: "#10b981" },
              { name: "Rejected", value: allApps.filter(a => a.status === "rejected").length, color: "#ef4444" },
            ].filter(s => s.value > 0);
            const forwarded = allApps.filter(a => a.status === "forwarded");
            const totalAmount = forwarded.reduce((sum, a) => sum + (a.amount || 0), 0);
            return (
              <div className="space-y-6">
                {/* Header with print */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Ulat — Barangay {loggedInBarangay}</h2>
                    <p className="text-sm text-gray-500 mt-0.5">{new Date().toLocaleDateString("fil-PH", { year: "numeric", month: "long", day: "numeric" })}</p>
                  </div>
                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-lg shadow-blue-600/30 transition-all min-h-[48px]"
                  >
                    <Download className="w-4 h-4" />
                    I-print ang Ulat
                  </button>
                </div>

                {/* Summary Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: "Kabuuang Aplikasyon", value: allApps.length, icon: FileText, color: "text-blue-600 bg-blue-50" },
                    { label: "Na-forward sa MSWDO", value: forwarded.length, icon: Send, color: "text-green-600 bg-green-50" },
                    { label: "Kabuuang Halaga", value: `₱${totalAmount.toLocaleString()}`, icon: TrendingUp, color: "text-purple-600 bg-purple-50" },
                    { label: "Mga Residente", value: residents.length, icon: Users, color: "text-orange-600 bg-orange-50" },
                  ].map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <div key={i} className="bg-white rounded-xl border border-gray-200 p-5">
                        <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                        <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Sector Distribution */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h3 className="text-base font-semibold text-gray-900 mb-4">Aplikasyon ayon sa Sector</h3>
                    {sectorData.length === 0 ? (
                      <div className="h-56 flex items-center justify-center text-gray-400 text-sm">Walang data</div>
                    ) : (
                      <ResponsiveContainer width="100%" height={220}>
                        <BarChart data={sectorData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                          <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
                          <Tooltip formatter={(v: number) => [v, "Aplikasyon"]} />
                          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                            {sectorData.map((s, i) => <Cell key={i} fill={s.color} />)}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    )}
                  </div>

                  {/* Status Distribution */}
                  <div className="bg-white rounded-xl border border-gray-200 p-6">
                    <h3 className="text-base font-semibold text-gray-900 mb-4">Aplikasyon ayon sa Status</h3>
                    {statusData.length === 0 ? (
                      <div className="h-56 flex items-center justify-center text-gray-400 text-sm">Walang data</div>
                    ) : (
                      <ResponsiveContainer width="100%" height={220}>
                        <PieChart>
                          <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} innerRadius={40} paddingAngle={3} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false}>
                            {statusData.map((s, i) => <Cell key={i} fill={s.color} />)}
                          </Pie>
                          <Legend iconType="circle" iconSize={10} formatter={(v) => <span style={{ fontSize: 12 }}>{v}</span>} />
                          <Tooltip formatter={(v: number) => [v, "Aplikasyon"]} />
                        </PieChart>
                      </ResponsiveContainer>
                    )}
                  </div>
                </div>

                {/* Forwarded Beneficiaries Table */}
                <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
                  <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">Listahan ng mga Benepisyaryo</h3>
                      <p className="text-xs text-gray-500 mt-0.5">Mga aplikasyong na-forward na sa MSWDO</p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-semibold rounded-full">{forwarded.length} total</span>
                  </div>
                  {forwarded.length === 0 ? (
                    <div className="py-16 text-center text-gray-400 text-sm">Wala pang na-forward na aplikasyon</div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-200">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">#</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Aplikante</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Sector</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Uri ng Tulong</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Halaga</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Source</th>
                            <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Petsa</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {forwarded.map((app, i) => (
                            <tr key={app.id} className="hover:bg-gray-50">
                              <td className="px-6 py-3 text-sm text-gray-500">{i + 1}</td>
                              <td className="px-6 py-3 text-sm font-medium text-gray-900">{app.applicantName}</td>
                              <td className="px-6 py-3">
                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${SECTORS.find(s => s.id === app.sector)?.color || "bg-gray-100 text-gray-600"}`}>
                                  {app.sectorLabel}
                                </span>
                              </td>
                              <td className="px-6 py-3 text-sm text-gray-700">{app.assistance}</td>
                              <td className="px-6 py-3 text-sm font-semibold text-gray-900">₱{(app.amount || 0).toLocaleString()}</td>
                              <td className="px-6 py-3">
                                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${app.source === "Walk-in" ? "bg-blue-100 text-blue-700" : "bg-purple-100 text-purple-700"}`}>
                                  {app.source}
                                </span>
                              </td>
                              <td className="px-6 py-3 text-sm text-gray-500">{app.date}</td>
                            </tr>
                          ))}
                        </tbody>
                        <tfoot className="bg-gray-50 border-t border-gray-200">
                          <tr>
                            <td colSpan={4} className="px-6 py-3 text-sm font-semibold text-gray-700">KABUUAN</td>
                            <td className="px-6 py-3 text-sm font-bold text-gray-900">₱{totalAmount.toLocaleString()}</td>
                            <td colSpan={2} />
                          </tr>
                        </tfoot>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}

          {currentPage === "settings" && (
            <div className="max-w-3xl mx-auto space-y-6">

              {/* Account Info */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-700 rounded-full flex items-center justify-center shrink-0">
                    <User className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">{loggedInUser}</p>
                    <p className="text-sm text-gray-500">Barangay {loggedInBarangay} · {username}</p>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg">
                    <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-500">Barangay</p>
                      <p className="font-medium text-gray-900">{loggedInBarangay}, San Pascual, Masbate</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-lg">
                    <ShieldCheck className="w-4 h-4 text-gray-400 shrink-0" />
                    <div>
                      <p className="text-xs text-gray-500">Username</p>
                      <p className="font-medium text-gray-900">{username}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Update Profile */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-5">I-update ang Profile</h3>
                <form onSubmit={handleUpdateProfile} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Display Name <span className="text-red-500">*</span></label>
                    <input
                      type="text"
                      required
                      value={profileName}
                      onChange={e => setProfileName(e.target.value)}
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Buong pangalan"
                    />
                  </div>
                  {profileMsg && (
                    <div className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium ${profileMsg.type === "success" ? "bg-green-50 text-green-800 border border-green-200" : "bg-red-50 text-red-800 border border-red-200"}`}>
                      {profileMsg.type === "success" ? <Check className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                      {profileMsg.text}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={profileSaving}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-medium rounded-lg min-h-[44px] flex items-center gap-2 transition-colors"
                  >
                    {profileSaving ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sine-save...</> : "I-update ang Pangalan"}
                  </button>
                </form>
              </div>

              {/* Change Password */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-5">Baguhin ang Password</h3>
                <form onSubmit={handleChangePassword} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Kasalukuyang Password <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input
                        type={showCurrentPw ? "text" : "password"}
                        required
                        value={changePwForm.currentPw}
                        onChange={e => setChangePwForm(prev => ({ ...prev, currentPw: e.target.value }))}
                        className="w-full px-4 py-2.5 pr-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="••••••••"
                      />
                      <button type="button" onClick={() => setShowCurrentPw(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Bagong Password <span className="text-red-500">*</span></label>
                    <div className="relative">
                      <input
                        type={showNewPw ? "text" : "password"}
                        required
                        value={changePwForm.newPw}
                        onChange={e => setChangePwForm(prev => ({ ...prev, newPw: e.target.value }))}
                        className="w-full px-4 py-2.5 pr-11 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Minimum 6 characters"
                      />
                      <button type="button" onClick={() => setShowNewPw(p => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Kumpirmahin ang Bagong Password <span className="text-red-500">*</span></label>
                    <input
                      type="password"
                      required
                      value={changePwForm.confirmPw}
                      onChange={e => setChangePwForm(prev => ({ ...prev, confirmPw: e.target.value }))}
                      className={`w-full px-4 py-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${changePwForm.confirmPw && changePwForm.confirmPw !== changePwForm.newPw ? "border-red-400 bg-red-50" : "border-gray-300"}`}
                      placeholder="Ulitin ang bagong password"
                    />
                    {changePwForm.confirmPw && changePwForm.confirmPw !== changePwForm.newPw && (
                      <p className="text-xs text-red-600 mt-1">Hindi tumutugma ang mga password.</p>
                    )}
                  </div>
                  {changePwMsg && (
                    <div className={`flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium ${changePwMsg.type === "success" ? "bg-green-50 text-green-800 border border-green-200" : "bg-red-50 text-red-800 border border-red-200"}`}>
                      {changePwMsg.type === "success" ? <Check className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                      {changePwMsg.text}
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={changePwLoading}
                    className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-medium rounded-lg min-h-[44px] flex items-center gap-2 transition-colors"
                  >
                    {changePwLoading ? <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sine-save...</> : <><Lock className="w-4 h-4" />Baguhin ang Password</>}
                  </button>
                </form>
              </div>

              {/* Notifications */}
              <div className="bg-white rounded-xl border border-gray-200 p-6">
                <h3 className="text-base font-semibold text-gray-900 mb-1">Mga Notification</h3>
                <p className="text-sm text-gray-500 mb-4">Piliin kung aling mga abiso ang gusto mong matanggap.</p>
                <div className="space-y-1">
                  {([
                    { key: "newApps" as const, label: "Mga Bagong Aplikasyon", desc: "Kapag may bagong walk-in o online application" },
                    { key: "statusUpdates" as const, label: "Status Updates", desc: "Kapag nagbago ang status ng isang aplikasyon" },
                    { key: "sectorFeedback" as const, label: "Sector Feedback", desc: "Mga mensahe mula sa MSWDO o sector officers" },
                    { key: "systemUpdates" as const, label: "System Updates", desc: "Mga pagbabago sa sistema at maintenance notices" },
                  ]).map(({ key, label, desc }) => (
                    <label key={key} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg cursor-pointer group">
                      <div>
                        <p className="text-sm font-medium text-gray-900 group-hover:text-blue-700 transition-colors">{label}</p>
                        <p className="text-xs text-gray-500">{desc}</p>
                      </div>
                      <div
                        onClick={() => setNotifSettings(prev => ({ ...prev, [key]: !prev[key] }))}
                        className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer shrink-0 ${notifSettings[key] ? "bg-blue-600" : "bg-gray-200"}`}
                      >
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${notifSettings[key] ? "translate-x-5" : ""}`} />
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Danger Zone */}
              <div className="bg-white rounded-xl border border-red-200 p-6">
                <h3 className="text-base font-semibold text-red-700 mb-1">Logout</h3>
                <p className="text-sm text-gray-500 mb-4">Mag-sign out sa kasalukuyang account.</p>
                <button
                  onClick={() => {
                    setLoggedInBarangay("");
                    setLoggedInUser("");
                    setApplications([]);
                    setOnlineApplications([]);
                    setResidents([]);
                    setCurrentPage("login" as Page);
                  }}
                  className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg min-h-[44px] transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Mag-logout
                </button>
              </div>
            </div>
          )}

          {currentPage === "online-inbox" && (() => {
            const statusStyles: Record<string, string> = {
              new: "bg-green-100 text-green-700 border-green-200",
              reviewing: "bg-orange-100 text-orange-700 border-orange-200",
              accepted: "bg-blue-100 text-blue-700 border-blue-200",
              rejected: "bg-red-100 text-red-700 border-red-200",
              validated: "bg-purple-100 text-purple-700 border-purple-200",
              forwarded: "bg-teal-100 text-teal-700 border-teal-200",
            };
            const statusLabels: Record<string, string> = {
              new: "Bago", reviewing: "Sinusuri", accepted: "Tinanggap",
              rejected: "Tinanggihan", validated: "Validated", forwarded: "Forwarded sa MSWDO"
            };

            // ── DETAIL VIEW ──────────────────────────────────────────────
            if (selectedOnlineApp) {
              const app = selectedOnlineApp;
              const fileIcon = (type: string) =>
                type.includes("pdf") ? "📄" : type.includes("image") ? "🖼️" : "📎";

              return (
                <div className="max-w-4xl mx-auto space-y-6">
                  {/* Back + header */}
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => { setSelectedOnlineApp(null); setValidationNotes(""); }}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900 font-medium"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Bumalik sa Listahan
                    </button>
                    <span className="text-gray-300">|</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusStyles[app.status]}`}>
                      {statusLabels[app.status]}
                    </span>
                    <span className="text-xs font-mono text-gray-400 ml-auto">{app.id}</span>
                  </div>

                  {/* Applicant Information */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
                      <h3 className="text-lg font-bold text-white">Impormasyon ng Aplikante</h3>
                      <p className="text-blue-100 text-sm">Isinumite: {app.submittedAt}</p>
                    </div>
                    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                      {[
                        { label: "Pangalan (First Name)", value: app.firstName },
                        { label: "Apelyido (Last Name)", value: app.lastName },
                        { label: "Petsa ng Kapanganakan", value: app.birthdate },
                        { label: "Kasarian", value: app.sex },
                        { label: "Katayuang Sibil", value: app.civilStatus },
                        { label: "Mobile Number", value: app.mobile },
                        { label: "Barangay", value: app.barangay },
                        { label: "Sektor", value: app.sectorLabel },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{label}</p>
                          <p className="text-sm font-medium text-gray-900">{value || "—"}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Assistance Details */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                      <h3 className="text-base font-bold text-gray-900">Detalye ng Tulong na Hinihiling</h3>
                    </div>
                    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Uri ng Tulong</p>
                        <p className="text-sm font-medium text-gray-900">{app.assistance}</p>
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Halagang Hinihiling</p>
                        <p className="text-2xl font-bold text-blue-700">₱{app.amount.toLocaleString()}</p>
                      </div>
                      <div className="sm:col-span-2">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Dahilan / Layunin</p>
                        <p className="text-sm text-gray-800 bg-gray-50 rounded-xl p-4 leading-relaxed">{app.purpose}</p>
                      </div>
                    </div>
                  </div>

                  {/* Attachments */}
                  <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="text-base font-bold text-gray-900">Mga Kalakip na Dokumento</h3>
                      <span className="text-xs text-gray-500">{app.attachments.length} file{app.attachments.length !== 1 ? "s" : ""}</span>
                    </div>
                    <div className="p-6 space-y-3">
                      {app.attachments.length === 0 && (
                        <p className="text-sm text-gray-500 text-center py-4">Walang kalakip na dokumento.</p>
                      )}
                      {app.attachments.map((file, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer group"
                          onClick={() => setViewingAttachment(file)}
                        >
                          <span className="text-2xl">{fileIcon(file.type)}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                            <p className="text-xs text-gray-500">{file.size}</p>
                          </div>
                          <button
                            className="flex items-center gap-1.5 text-xs font-medium text-blue-600 group-hover:text-blue-700 px-3 py-1.5 rounded-lg bg-white border border-blue-200 group-hover:border-blue-400 transition-colors"
                            onClick={e => { e.stopPropagation(); setViewingAttachment(file); }}
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Tingnan
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Validation Notes (if already validated) */}
                  {(app.status === "validated" || app.status === "forwarded") && app.validationNotes && (
                    <div className="bg-purple-50 rounded-2xl border border-purple-200 p-6">
                      <h3 className="text-sm font-bold text-purple-900 mb-2 flex items-center gap-2">
                        <FileCheck className="w-4 h-4" />
                        Validation Notes
                      </h3>
                      <p className="text-sm text-purple-800">{app.validationNotes}</p>
                    </div>
                  )}

                  {/* ── ACTION PANEL ── */}
                  {/* Step 1: Accept / Reject */}
                  {(app.status === "new" || app.status === "reviewing") && (
                    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
                      <h3 className="text-base font-bold text-gray-900 mb-1">Aksyon</h3>
                      <p className="text-sm text-gray-500 mb-4">Suriin ang lahat ng impormasyon at dokumento bago tanggapin o tanggihan ang aplikasyon.</p>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => handleAcceptOnline(app.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/20 transition-all min-h-[52px]"
                        >
                          <Check className="w-5 h-5" />
                          Tanggapin ang Aplikasyon
                        </button>
                        <button
                          onClick={() => handleRejectOnline(app.id)}
                          className="flex-1 flex items-center justify-center gap-2 px-6 py-3 border-2 border-red-200 text-red-600 hover:bg-red-50 font-semibold rounded-xl transition-all min-h-[52px]"
                        >
                          <X className="w-5 h-5" />
                          Tanggihan ang Aplikasyon
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Validate (after accepted) */}
                  {app.status === "accepted" && (
                    <div className="bg-white rounded-2xl border border-blue-200 shadow-sm p-6">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
                          <UserCheck className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-gray-900">Initial Validation</h3>
                          <p className="text-sm text-gray-500">I-check ang lahat ng requirements at impormasyon. Lagyan ng validation notes bago i-validate.</p>
                        </div>
                      </div>
                      <div className="bg-blue-50 rounded-xl p-4 mb-4 space-y-2">
                        <p className="text-xs font-semibold text-blue-800 uppercase tracking-wide mb-2">Checklist ng Requirements</p>
                        {["Valid ID — naipasa ✓", "Certificate of Indigency — naipasa ✓", "Proof of Residency — naipasa ✓", "Supporting Documents — naipasa ✓"].map((item, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm text-blue-700">
                            <Check className="w-4 h-4 text-blue-500 shrink-0" />
                            {item}
                          </div>
                        ))}
                      </div>
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Validation Notes <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          rows={3}
                          value={validationNotes}
                          onChange={e => setValidationNotes(e.target.value)}
                          placeholder="Ilagay ang inyong mga obserbasyon at resulta ng validation..."
                          className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                        />
                      </div>
                      <button
                        disabled={!validationNotes.trim()}
                        onClick={() => handleValidateOnline(app.id, validationNotes)}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-40 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-lg shadow-purple-600/20 transition-all min-h-[52px]"
                      >
                        <FileCheck className="w-5 h-5" />
                        I-validate ang Aplikasyon
                      </button>
                    </div>
                  )}

                  {/* Step 3: Forward to MSWDO (after validated) */}
                  {app.status === "validated" && (
                    <div className="bg-white rounded-2xl border border-purple-200 shadow-sm p-6">
                      <div className="flex items-start gap-3 mb-5">
                        <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center shrink-0">
                          <Send className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h3 className="text-base font-bold text-gray-900">I-forward sa MSWDO</h3>
                          <p className="text-sm text-gray-500">Naipasa na sa initial validation. Maaari na itong ipadala sa MSWDO para sa final na proseso.</p>
                        </div>
                      </div>
                      <div className="bg-purple-50 rounded-xl px-4 py-3 mb-5 text-sm text-purple-800">
                        <strong>Validation Notes:</strong> {app.validationNotes}
                      </div>
                      <button
                        onClick={() => handleForwardOnline(app.id)}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-xl shadow-lg shadow-teal-600/20 transition-all min-h-[52px]"
                      >
                        <Send className="w-5 h-5" />
                        I-forward sa MSWDO
                      </button>
                    </div>
                  )}

                  {/* Forwarded confirmation */}
                  {app.status === "forwarded" && (
                    <div className="bg-teal-50 rounded-2xl border border-teal-200 p-6 flex items-center gap-4">
                      <CheckCircle2 className="w-10 h-10 text-teal-500 shrink-0" />
                      <div>
                        <p className="font-bold text-teal-900">Na-forward na sa MSWDO</p>
                        <p className="text-sm text-teal-700">Ang aplikasyong ito ay matagumpay na naipadala sa MSWDO para sa final na proseso.</p>
                      </div>
                    </div>
                  )}

                  {/* Rejected notice */}
                  {app.status === "rejected" && (
                    <div className="bg-red-50 rounded-2xl border border-red-200 p-6 flex items-center gap-4">
                      <AlertCircle className="w-10 h-10 text-red-400 shrink-0" />
                      <div>
                        <p className="font-bold text-red-900">Tinanggihan ang Aplikasyon</p>
                        <p className="text-sm text-red-700">Ang aplikasyong ito ay hindi naipasa ang pagsusuri.</p>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            // ── LIST VIEW ────────────────────────────────────────────────
            return (
              <div className="space-y-6">
                {/* Summary */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                  {[
                    { label: "Bago", count: onlineApplications.filter(a => a.status === "new").length, color: "bg-green-50 border-green-200 text-green-700" },
                    { label: "Tinanggap", count: onlineApplications.filter(a => a.status === "accepted").length, color: "bg-blue-50 border-blue-200 text-blue-700" },
                    { label: "Validated", count: onlineApplications.filter(a => a.status === "validated").length, color: "bg-purple-50 border-purple-200 text-purple-700" },
                    { label: "Forwarded", count: onlineApplications.filter(a => a.status === "forwarded").length, color: "bg-teal-50 border-teal-200 text-teal-700" },
                    { label: "Tinanggihan", count: onlineApplications.filter(a => a.status === "rejected").length, color: "bg-red-50 border-red-200 text-red-700" },
                    { label: "Lahat", count: onlineApplications.length, color: "bg-gray-50 border-gray-200 text-gray-700" },
                  ].map((s) => (
                    <div key={s.label} className={`rounded-xl p-4 border ${s.color}`}>
                      <div className="text-2xl font-bold mb-0.5">{s.count}</div>
                      <div className="text-xs font-medium">{s.label}</div>
                    </div>
                  ))}
                </div>

                {/* List */}
                <div className="space-y-3">
                  {onlineApplications.length === 0 && (
                    <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                      <Inbox className="w-14 h-14 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500">Wala pang online na aplikasyon.</p>
                    </div>
                  )}
                  {onlineApplications.map((app) => (
                    <div
                      key={app.id}
                      className={`bg-white rounded-xl border p-5 shadow-sm hover:shadow-md transition-all cursor-pointer ${
                        app.status === "new" ? "border-green-300 ring-1 ring-green-200" : "border-gray-200 hover:border-blue-300"
                      }`}
                      onClick={() => { setSelectedOnlineApp(app); setValidationNotes(""); }}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-2">
                            <span className="text-xs font-mono text-gray-400">{app.id}</span>
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusStyles[app.status]}`}>
                              {statusLabels[app.status]}
                            </span>
                            {app.status === "new" && (
                              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-green-500 text-white animate-pulse">BAGO</span>
                            )}
                          </div>
                          <h4 className="text-base font-semibold text-gray-900 mb-1">{app.applicantName}</h4>
                          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
                            <span><MapPin className="w-3.5 h-3.5 inline mr-1" />Brgy. {app.barangay}</span>
                            <span>{app.mobile}</span>
                            <span className="font-medium text-blue-700">{app.sectorLabel}</span>
                            <span>{app.assistance}</span>
                            <span className="font-semibold text-gray-900">₱{app.amount.toLocaleString()}</span>
                          </div>
                          <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                            <Clock className="w-3.5 h-3.5" />
                            {app.submittedAt}
                          </div>
                        </div>
                        <button className="shrink-0 flex items-center gap-1.5 px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 font-medium text-sm rounded-lg transition-colors min-h-[44px]">
                          <Eye className="w-4 h-4" />
                          Tingnan
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}
        </main>
      </div>

      {/* ── Attachment Viewer Modal ─────────────────────────────────── */}
      {viewingAttachment && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4"
          onClick={() => setViewingAttachment(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xl">
                  {viewingAttachment.type.includes("pdf") ? "📄" : viewingAttachment.type.includes("image") ? "🖼️" : "📎"}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{viewingAttachment.name}</p>
                  <p className="text-xs text-gray-500">{viewingAttachment.size}</p>
                </div>
              </div>
              <button
                onClick={() => setViewingAttachment(null)}
                className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 hover:text-gray-800 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body — preview */}
            <div className="flex-1 overflow-hidden">
              {viewingAttachment.fileUrl ? (
                viewingAttachment.type.includes("image") ? (
                  <img
                    src={viewingAttachment.fileUrl}
                    alt={viewingAttachment.name}
                    className="w-full h-full object-contain p-4"
                  />
                ) : (
                  <iframe
                    src={viewingAttachment.fileUrl}
                    title={viewingAttachment.name}
                    className="w-full h-full border-0"
                    style={{ minHeight: "480px" }}
                  />
                )
              ) : (
                <div className="flex items-center justify-center h-full min-h-[300px] p-8 text-center">
                  <div>
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <FileText className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-sm font-semibold text-gray-700 mb-1">{viewingAttachment.name}</p>
                    <p className="text-xs text-gray-400">Preview hindi available — walang naka-upload na file</p>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between shrink-0 bg-gray-50">
              <p className="text-xs text-gray-500">
                {viewingAttachment.type.includes("image") ? "Image" : "PDF"} • {viewingAttachment.size}
              </p>
              <div className="flex gap-2">
                {viewingAttachment.fileUrl && (
                  <a
                    href={viewingAttachment.fileUrl}
                    download={viewingAttachment.name}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    I-download
                  </a>
                )}
                <button
                  onClick={() => setViewingAttachment(null)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  Isara
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
