import type { ReactElement } from "react";

export function SidebarItem({icon,text}:{
    text: string;
    icon: ReactElement
}){
    return <div className="flex items-center text-gray-700 py-2 cursor-pointer hover:bg-gray-200 rounded max-w-48 pl-2">
        <div className="pr-2"> {icon} </div>
        <div className=""> {text} </div>
    </div>
}