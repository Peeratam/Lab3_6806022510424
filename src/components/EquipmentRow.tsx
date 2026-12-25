// อุปกรณ์หนึ่งแถว
//
// CP1
//   - เขียน interface RowProps แล้วรับ { item }: RowProps
//   - แสดง "กล้อง · ว่าง" หรือ "โปรเจกเตอร์ · อาจารย์ยืม"
//   - ปุ่ม "ยืม" เมื่อว่าง หรือ "คืน" เมื่อถูกยืม และปุ่ม "ลบ" ทุกแถว
//   - import "./EquipmentRow.css" แล้วเลือก className เป็น "row free" หรือ "row busy"
import type { Equipment } from "../types";
import "./EquipmentRow.css";

interface RowProps {
  item: Equipment;
  onBorrow: (id: number) => void;
  onReturn: (id: number) => void;
  onRemove: (id: number) => void;
}

export function EquipmentRow({
  item,
  onBorrow,
  onReturn,
  onRemove,
}: RowProps) {
  const isAvailable = item.status === "available";

  return (
    <li className={`equipment-row ${isAvailable ? "available" : "borrowed"}`}>
      <span className="name">{item.name}</span>
      <span className="status">
        {isAvailable ? "ว่าง" : `ถูกยืมโดย ${item.borrowedBy ?? ""}`}
      </span>

      {isAvailable ? (
        <button type="button" onClick={() => onBorrow(item.id)}>
          ยืม
        </button>
      ) : (
        <button type="button" onClick={() => onReturn(item.id)}>
          คืน
        </button>
      )}

      <button type="button" onClick={() => onRemove(item.id)}>
        ลบ
      </button>
    </li>
  );
}
// CP2
//   - รับ onBorrow, onReturn, onRemove ชนิด (id: number) => void
//   - ปุ่มเรียกฟังก์ชันที่รับมา เช่น onClick={() => onBorrow(item.id)}

// export function EquipmentRow() {
//   return <li>ยังไม่ได้เขียน (CP1)</li>;
// }
