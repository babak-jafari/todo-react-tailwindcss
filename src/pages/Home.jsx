
import { useState } from "react";
import List from "./List";

export default function Home() {
  const [ todos , setTodos ]= useState([
      {
        title : 'go out',
        status : false 
      },{
        title : 'come back',
        status : true 
      }
    ]);

    const [inputValue, setInputValue] = useState("");


    return (


        <div className="bg-gray-100">
        <div className="flex items-center justify-center h-screen">
            <div className="w-full px-4 py-8 mx-auto shadow lg:w-1/3  bg-white">
                <div className="flex items-center mb-6">
                    <h1 className="mr-6 text-4xl font-bold text-purple-600"> TO DO APP</h1>
                </div>
                <div className="relative">
                <input
                  type="text"
                  placeholder="What needs to be done today?"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && inputValue.trim() !== "") {
                      // اضافه کردن به لیست
                      setTodos([
                        ...todos,
                        { title: inputValue, status: false } // آیتم جدید
                      ]);
                      setInputValue(""); // پاک کردن input
                    }
                  }}
                  className="w-full px-2 py-3 border rounded outline-none border-gray-600"
                />

                </div>
            <List todos={todos} setTodos={setTodos} />
            </div>
        </div>
    </div>
        
 
    );
  }
  