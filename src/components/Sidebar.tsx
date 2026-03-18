import { TwitterIcon } from "../icons/TwitterIcon";
import { YoutubeIcon } from "../icons/YoutubeIcon";
import { SidebarItem } from "./SidebarItem";
import { LogoIcon } from "../icons/LogoIcon";

export function Sidebar(){
    return <div className="pl-6 h-screen w-72 bg-white border-r border-gray-400 fixed left-0 top-0">
        <div className="flex text-2xl pt-8 items-center">
            <div className="pr-2 text-primary-0">
                <LogoIcon></LogoIcon>
            </div>
            Brainly
        </div>
        <div className="pl-4 pt-8">
            <SidebarItem text="Youtube" icon={<YoutubeIcon></YoutubeIcon>}></SidebarItem>
            <SidebarItem text="Twitter" icon={<TwitterIcon></TwitterIcon>}></SidebarItem>
        </div>
    </div>
}