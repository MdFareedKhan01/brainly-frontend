import { CrossIcon } from "../icons/CrossIcon";
import Button from "./Button";
import { Input } from "./Input";

export function CreateContentModal({open,onClose}){
    return <div>
        {open && <div className="w-screen h-screen fixed top-0 left-0 opacity-60 bg-slate-500 flex justify-center">

        <div className="flex items-center">
            <span className="bg-white p-4 rounded">
                <div className="flex justify-end">
                    <div onClick={onClose} className="cursor-pointer">
                        <CrossIcon></CrossIcon>
                    </div> 
                </div>
                <div>
                    <Input placeholder="Title"></Input>
                    <Input placeholder="Link"></Input>
                    <Input placeholder="Type"></Input>
                </div>
                <div className="flex justify-center">
                    <Button variant="primary" text="Submit"></Button>
                </div>
                
            </span>
        </div>

        </div>}
        
    </div>
}

