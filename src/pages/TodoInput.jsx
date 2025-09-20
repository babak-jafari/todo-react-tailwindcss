import { useState } from "react";
import DeleteIcon from "./icons/DeleteIcon";
import EditIcon from "./icons/EditIcon";

export default function TodoInput({todo,onToggle,onDelete,onEdit}){
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.title);
  
    const handleEditSave = () => {
      if (editValue.trim() !== "") {
        onEdit(editValue);
        setIsEditing(false);
      }
    };
    return (
        <li className="relative flex items-center justify-between px-2 py-6 border-b">
            <div className="flex items-center">
                <input
                type="checkbox"
                checked={todo.status}
                onChange={onToggle}
                className="cursor-pointer"
                />

                {isEditing ? (
                <div className="flex items-center">
                    <input
                    type="text"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onBlur={handleEditSave} // وقتی از input خارج شد
                    onKeyDown={(e) => e.key === "Enter" && handleEditSave()}
                    className="ml-2 px-1 border rounded outline-none"
                    />
                    {/* دکمه کنسل */}

                    <button
                    onClick={() => {
                        setIsEditing(false);       // بستن حالت ویرایش
                        setEditValue(todo.title);  // بازگرداندن مقدار اصلی
                    }}
                    >
                    <DeleteIcon /> {/* حالا DeleteIcon فقط ظاهر دکمه است */}
                    </button>

                </div>
                ) : (
                <div className="flex items-center">
                    <p
                    className={`ml-2 ${todo.status ? "line-through" : ""}`}
                >
                    {todo.title}
                </p>
                <div className="absolute right-0 flex items-center space-x-1">
                {/* دکمه ویرایش */}
                <button onClick={() => setIsEditing(true)}>
                    <EditIcon />
                </button>

                {/* دکمه حذف */}
                <button onClick={onDelete}>
                    <DeleteIcon />
                </button>
                </div>
                </div>
                )}
            </div>
            

        </li>
    );
}