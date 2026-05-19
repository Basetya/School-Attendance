import { getItem, setItem } from "./storage.js";

const seedUsers = [
  { id: 1, name: "Rina Prameswari", nip: "198701122014032001", role: "Principal", email: "principal@school.test", position: "Kepala Sekolah", status: "Active" },
  { id: 2, name: "Budi Santoso", nip: "198504182011011002", role: "Teacher", email: "budi@school.test", position: "Guru Matematika", status: "Active" },
  { id: 3, name: "Siti Rahma", nip: "199102212019032006", role: "Teacher", email: "siti@school.test", position: "Guru Bahasa Indonesia", status: "Active" },
  { id: 4, name: "Dewi Lestari", nip: "198909302015042003", role: "Staff", email: "dewi@school.test", position: "Tata Usaha", status: "Active" },
  { id: 5, name: "Ahmad Fauzi", nip: "199306102020011001", role: "Teacher", email: "ahmad@school.test", position: "Guru IPA", status: "Inactive" }
];

const seedAttendance = [
  { id: 1, userId: 1, name: "Rina Prameswari", checkIn: "06:54", checkOut: "15:36", location: "Area Sekolah", method: "WiFi", status: "Present" },
  { id: 2, userId: 2, name: "Budi Santoso", checkIn: "07:18", checkOut: "15:42", location: "Gerbang Utama", method: "GPS", status: "Late" },
  { id: 3, userId: 3, name: "Siti Rahma", checkIn: "06:58", checkOut: "-", location: "Ruang Guru", method: "QR", status: "Present" },
  { id: 4, userId: 4, name: "Dewi Lestari", checkIn: "-", checkOut: "-", location: "-", method: "-", status: "Permission" },
  { id: 5, userId: 5, name: "Ahmad Fauzi", checkIn: "-", checkOut: "-", location: "-", method: "-", status: "Absent" }
];

const seedPermissions = [
  { id: 1, userId: 4, name: "Dewi Lestari", type: "Sick Leave", description: "Pemeriksaan kesehatan", attachment: "medical-note.pdf", status: "Approved" },
  { id: 2, userId: 2, name: "Budi Santoso", type: "Official Duty", description: "Workshop kurikulum", attachment: "assignment-letter.pdf", status: "Pending" },
  { id: 3, userId: 5, name: "Ahmad Fauzi", type: "Annual Leave", description: "Keperluan keluarga", attachment: "-", status: "Rejected" }
];

function ensureData() {
  if (!getItem("users")) setItem("users", seedUsers);
  if (!getItem("attendance")) setItem("attendance", seedAttendance);
  if (!getItem("permissions")) setItem("permissions", seedPermissions);
}

export const api = {
  init() {
    ensureData();
  },
  users() {
    ensureData();
    return getItem("users", []);
  },
  attendance() {
    ensureData();
    return getItem("attendance", []);
  },
  permissions() {
    ensureData();
    return getItem("permissions", []);
  },
  addUser(user) {
    const users = this.users();
    const next = { id: Date.now(), status: "Active", ...user };
    setItem("users", [next, ...users]);
    return next;
  },
  addPermission(permission) {
    const permissions = this.permissions();
    const next = { id: Date.now(), status: "Pending", attachment: "-", ...permission };
    setItem("permissions", [next, ...permissions]);
    return next;
  },
  updateAttendance(userId, payload) {
    const records = this.attendance();
    const next = records.map((record) => (record.userId === userId ? { ...record, ...payload } : record));
    setItem("attendance", next);
    return next;
  },
  summary() {
    const records = this.attendance();
    return {
      present: records.filter((item) => item.status === "Present").length,
      late: records.filter((item) => item.status === "Late").length,
      permission: records.filter((item) => item.status === "Permission").length,
      absent: records.filter((item) => item.status === "Absent").length,
      total: records.length
    };
  }
};
