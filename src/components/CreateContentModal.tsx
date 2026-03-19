import { BE_URL } from "../config";
import { CrossIcon } from "../icons/CrossIcon";
import Button from "./Button";
import { Input } from "./Input";
import { useRef,useState } from "react";
import axios from "axios";

type ContentType="youtube" | "twitter"

export function CreateContentModal({open,onClose}){
    const titleRef = useRef<HTMLInputElement>();
    const linkRef = useRef<HTMLInputElement>();
    const typeRef = useRef<HTMLInputElement>();
    const [type,setType] = useState<ContentType>("youtube");

    async function addContent(){
        const title = titleRef.current.value;
        const link = linkRef.current.value;
        await axios.post(BE_URL+"/api/v1/content",{
            title,
            link,
            type
        },{
            headers:{
                "authorization": localStorage.getItem("token")
            }
        })
        onClose();
        
    }
    return <div>
        {open && <div>
        <div className="w-screen h-screen fixed top-0 left-0 opacity-60 bg-slate-500 flex justify-center"></div>
            <div className="w-screen h-screen fixed top-0 left-0 flex justify-center">
                <div className="flex items-center">
            <span className="bg-white p-4 rounded">
                <div className="flex justify-end">
                    <div onClick={onClose} className="cursor-pointer">
                        <CrossIcon></CrossIcon>
                    </div> 
                </div>
                <div>
                    <Input placeholder="Title" reference={titleRef}></Input>
                    <Input placeholder="Link" reference={linkRef}></Input>
                    <h1>Type</h1>
                    <div className="flex gap-2 justify-center p-4">
                        <Button text="Youtube" variant={type==="youtube"?"primary":"secondary"} onClick={()=>{setType("youtube")}}></Button>
                        <Button text="Twitter" variant={type==="twitter"?"primary":"secondary"} onClick={()=>{setType("twitter")}}></Button>
                    </div>
                </div>
                <div className="flex justify-center">
                    <Button variant="primary" text="Submit" onClick={addContent}></Button>
                </div>
                
            </span>
        </div>
            </div>
        

        </div>}
        
    </div>
}

