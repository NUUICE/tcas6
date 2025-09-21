"use client";
import { useParams, useRouter } from "next/navigation";
import { usePortfolioStore } from "@/lib/store";
export default function StudentDetail() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const getById = usePortfolioStore((s) => s.getById);
  const item = getById(String(id));
  if (!item) { return (<div><h2 style={{ marginTop: 0 }}>ไม่พบนักศึกษารหัสนี้</h2><button onClick={() => router.push("/admin")} style={{ background: "#3b82f6", color: "white", padding: "8px 12px", borderRadius: 10, border: "none", cursor: "pointer" }}>กลับหน้าอาจารย์</button></div>); }
  return (<div><h2 style={{ marginTop: 0 }}>รายละเอียดนักศึกษา</h2><div style={{ display: "grid", gap: 8 }}><Row label="ชื่อ">{item.firstName}</Row><Row label="นามสกุล">{item.lastName}</Row><Row label="ที่อยู่">{item.address}</Row><Row label="โทรศัพท์">{item.phone}</Row><Row label="โรงเรียน">{item.school}</Row><Row label="GPA">{item.gpa.toFixed(2)}</Row><Row label="ความสามารถพิเศษ">{item.skills}</Row><Row label="เหตุผลในการสมัคร">{item.motivation}</Row><Row label="สาขาที่เลือก">{item.faculty}</Row><Row label="มหาวิทยาลัย">{item.university}</Row><Row label="สร้างเมื่อ">{new Date(item.createdAt).toLocaleString()}</Row></div></div>);
}
function Row({ label, children }: { label: string; children: React.ReactNode }) { return (<div style={{ display: "grid", gridTemplateColumns: "220px 1fr", gap: 8, alignItems: "start" }}><div style={{ color: "#a7c0ff" }}>{label}</div><div>{children}</div></div>); }