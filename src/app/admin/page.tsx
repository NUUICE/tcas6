"use client";
import Link from "next/link";
import { usePortfolioStore } from "@/lib/store";
export default function AdminPage() {
  const items = usePortfolioStore((s) => s.items);
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>หน้าสำหรับอาจารย์ — รายชื่อผู้สมัคร</h2>
      {items.length === 0 ? (<p style={{ opacity: 0.8 }}>ยังไม่มีข้อมูล โปรดเพิ่มจากหน้าแรก</p>) : (<table style={tableStyle}><thead><tr><th>#</th><th>ชื่อ-นามสกุล</th><th>GPA</th><th>รายละเอียด</th></tr></thead><tbody>{items.map((s, i) => (<tr key={s.id}><td>{i + 1}</td><td>{s.firstName} {s.lastName}</td><td>{s.gpa.toFixed(2)}</td><td><Link href={`/student/${s.id}`} style={detailLink}>ดูรายละเอียด</Link></td></tr>))}</tbody></table>)}
    </div>
  );
}
const tableStyle: React.CSSProperties = { width: "100%", borderCollapse: "separate", borderSpacing: 0, background: "#0e1530", border: "1px solid #253058", borderRadius: 12, overflow: "hidden" };
const detailLink: React.CSSProperties = { color: "#93c5fd", textDecoration: "underline" };