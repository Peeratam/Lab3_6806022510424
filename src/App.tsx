// App: component แม่ เก็บข้อมูลและส่งลงไปให้ลูก
//
// CP1 หน้าจอนิ่ง (ยังไม่มี state)
//   - const items = loadItems();
//   - ใส่ <EquipmentList items={items} />
//   - แสดงบรรทัดสรุป "มีอุปกรณ์ 4 รายการ · ว่าง 2" นับที่ว่างด้วย listAvailable(items)
// CP2 ยืม คืน ลบ
//   - เปลี่ยน items เป็น useState<Equipment[]>(loadItems)
//   - เขียน handleBorrow, handleReturn, handleRemove
//     แต่ละตัว: เรียกกฎจาก borrowRules.ts ได้ array ใหม่ → setItems → saveItems
//   - ส่งฟังก์ชันลงไปทาง props: onBorrow, onReturn, onRemove
//
// CP3 ฟอร์มและข้อความ error
//   - เพิ่ม state message แล้วแสดงด้วย <p role="alert"> เมื่อมีข้อความ
//   - เขียน handleAdd ส่งให้ <AddForm> คืน true เมื่อเพิ่มสำเร็จ
//   - ครอบด้วย try/catch คำนวณค่าใหม่ให้เสร็จก่อน แล้วค่อย set
//
// CP4 ชื่อแท็บ และซ่อนฟอร์ม
//   1. useEffect ตั้ง document.title เป็น "ว่าง 2 ชิ้น" ตามจำนวนที่ว่าง
//   2. เพิ่ม state open (เริ่มที่ true) กับปุ่ม "ซ่อนฟอร์ม" / "เปิดฟอร์ม"
//      แล้วแสดงฟอร์มด้วย {open && <AddForm ... />}
//   3. หลังเรียนช่วง F: ย้าย useEffect จากข้อ 1 ไปไว้ที่ src/hooks/useDocumentTitle.ts

// ผู้ยืมของแอปนี้ ลบ // ข้างหน้าเมื่อเริ่ม CP2
// const USER_ID = "ก้อง";

import { useState } from "react";
import type { Equipment } from "./types";
import { loadItems, saveItems } from "./data/store";
import {
  addItem,
  borrowItem,
  returnItem,
  removeItem,
} from "./domain/borrowRules";
import { AddForm } from "./components/AddForm";
import { EquipmentList } from "./components/EquipmentList";
import { useDocumentTitle } from "./hooks/useDocumentTitle";

export function App() {
  const [items, setItems] = useState<Equipment[]>(loadItems);
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(true);

  const availableCount = items.filter(
    (item) => item.status === "available",
  ).length;

  // ข้อ 1 & 3: เปลี่ยนชื่อแท็บตามจำนวนของว่าง
  useDocumentTitle(`ว่าง ${availableCount} ชิ้น`);

  function handleAdd(name: string) {
    try {
      const next = addItem(items, name);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  }

  function handleBorrow(id: number) {
    try {
      const next = borrowItem(items, id, "ก้อง");
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  }

  function handleReturn(id: number) {
    try {
      const next = returnItem(items, id);
      setItems(next);
      saveItems(next);
      setMessage("");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "เกิดข้อผิดพลาด");
    }
  }

  function handleRemove(id: number) {
    const next = removeItem(items, id);
    setItems(next);
    saveItems(next);
    setMessage("");
  }

  return (
    <main>
      <h1>รายการอุปกรณ์ทั้งหมด</h1>
      <p>
        มีอุปกรณ์ {items.length} รายการ · ว่าง {availableCount}
      </p>

      {/* ข้อ 2: ปุ่มซ่อน/เปิดฟอร์ม */}
      <button type="button" onClick={() => setOpen((prev) => !prev)}>
        {open ? "ซ่อนฟอร์ม" : "เปิดฟอร์ม"}
      </button>

      {open && <AddForm onAdd={handleAdd} />}

      {message && (
        <p role="alert" className="error">
          {message}
        </p>
      )}

      <EquipmentList
        items={items}
        onBorrow={handleBorrow}
        onReturn={handleReturn}
        onRemove={handleRemove}
      />
    </main>
  );
}

export default App;