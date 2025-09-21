"use client";
import { useForm } from "react-hook-form";
import { usePortfolioStore, Portfolio } from "@/lib/store";
import { useRouter } from "next/navigation";
export default function Page() {
  const add = usePortfolioStore((s) => s.add);
  const router = useRouter();
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PortfolioFormInputs>({ defaultValues: { firstName: "", lastName: "", address: "", phone: "", school: "", gpa: 3.25, skills: "", motivation: "", faculty: "", university: "" } });
  function onSubmit(values: PortfolioFormInputs) {
    const newItem: Portfolio = { id: genId(), ...values, gpa: Number(values.gpa), createdAt: new Date().toISOString() };
    add(newItem);
    reset();
    alert("บันทึกเรียบร้อย! ไปที่หน้าอาจารย์เพื่อดูรายการ");
    router.push("/admin");
  }
  return (
    <div>
      <h2 style={{ marginTop: 0 }}>แบบฟอร์ม Portfolio สำหรับสมัคร TCAS69</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: "grid", gap: 12 }}>
        <Section title="ข้อมูลส่วนตัว">
          <Field label="ชื่อ" error={errors.firstName?.message}><input {...register("firstName", { required: "กรุณากรอกชื่อ" })} /></Field>
          <Field label="นามสกุล" error={errors.lastName?.message}><input {...register("lastName", { required: "กรุณากรอกนามสกุล" })} /></Field>
          <Field label="ที่อยู่" error={errors.address?.message}><textarea rows={2} {...register("address", { required: "กรุณากรอกที่อยู่" })} /></Field>
          <Field label="หมายเลขโทรศัพท์" error={errors.phone?.message}><input {...register("phone", { required: "กรุณากรอกเบอร์โทร", pattern: { value: /^(0\d{8,9}|\+?\d{9,12})$/, message: "รูปแบบเบอร์โทรไม่ถูกต้อง" } })} /></Field>
          <Field label="โรงเรียน" error={errors.school?.message}><input {...register("school", { required: "กรุณากรอกชื่อโรงเรียน" })} /></Field>
          <Field label="GPA" error={errors.gpa?.message}><input type="number" step="0.01" min={0} max={4} {...register("gpa", { required: "กรุณากรอก GPA", valueAsNumber: true, min: { value: 0, message: "GPA ต้องไม่ต่ำกว่า 0.00" }, max: { value: 4, message: "GPA ต้องไม่เกิน 4.00" } })} /></Field>
        </Section>
        <Section title="Portfolio & การสมัคร">
          <Field label="ความสามารถพิเศษ" error={errors.skills?.message}><textarea rows={2} {...register("skills", { required: "กรุณากรอกความสามารถพิเศษ" })} /></Field>
          <Field label="เหตุผลในการสมัคร" error={errors.motivation?.message}><textarea rows={3} {...register("motivation", { required: "กรุณากรอกเหตุผลในการสมัคร" })} /></Field>
          <Field label="สาขาที่เลือก" error={errors.faculty?.message}><input {...register("faculty", { required: "กรุณาระบุสาขาที่เลือก" })} /></Field>
          <Field label="มหาวิทยาลัย" error={errors.university?.message}><input {...register("university", { required: "กรุณาระบุมหาวิทยาลัย" })} /></Field>
        </Section>
        <div style={{ display: "flex", gap: 12, marginTop: 8 }}>
          <button type="submit" style={btnPrimary}>บันทึก Portfolio</button>
          <button type="button" style={btnGhost} onClick={() => reset()}>ล้างฟอร์ม</button>
        </div>
        <PersistToggle />
      </form>
    </div>
  );
}
type PortfolioFormInputs = Omit<Portfolio, "id" | "createdAt">;
function genId() { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
function Section({ title, children }: { title: string; children: React.ReactNode }) { return (<fieldset style={{ border: "1px solid #253058", borderRadius: 10, padding: 16 }}><legend style={{ padding: "0 8px", color: "#a7c0ff" }}>{title}</legend><div style={{ display: "grid", gap: 10 }}>{children}</div></fieldset>); }
function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) { return (<label style={{ display: "grid", gap: 6 }}><span>{label}</span>{children}{error ? <span style={{ color: "#ff8c8c", fontSize: 12 }}>{error}</span> : null}<style jsx>{`input, textarea { background:#0e1530; color:#e8eaf2; border:1px solid #253058; border-radius:8px; padding:10px; } input:focus, textarea:focus { outline: 2px solid #3b82f6; }`}</style></label>); }
const btnPrimary: React.CSSProperties = { background: "#3b82f6", color: "white", padding: "10px 14px", borderRadius: 10, border: "none", cursor: "pointer" };
const btnGhost: React.CSSProperties = { background: "transparent", color: "#a7c0ff", padding: "10px 14px", borderRadius: 10, border: "1px solid #253058", cursor: "pointer" };
function PersistToggle() { const persist = usePortfolioStore((s) => s.persistToLocalStorage); const load = usePortfolioStore((s) => s.loadFromLocalStorage); return (<div style={{ marginTop: 12, display: "flex", gap: 8, fontSize: 12 }}><button type="button" onClick={persist} style={btnGhost}>บันทึกทั้งหมดลง LocalStorage</button><button type="button" onClick={load} style={btnGhost}>โหลดข้อมูลจาก LocalStorage</button></div>); }