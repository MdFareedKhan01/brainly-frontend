import { Input } from "../components/Input";
import Button from "../components/Button";
import {useRef} from "react";
import { BE_URL } from "../config";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signup(){
    const navigate = useNavigate();
    //@ts-ignore
    const usernameRef = useRef<HTMLInputElement>();
    //@ts-ignore
    const passwordRef = useRef<HTMLInputElement>();

    async function signupFunc(){
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        await axios.post(BE_URL + "/api/v1/signup",{  
                username,
                password
        })
        navigate("/signin");
    }

    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded-xl border border-gray-400 min-w-48 p-8">
            <Input placeholder="Enter username" reference={usernameRef}></Input>
            <Input placeholder="Enter password" reference={passwordRef}></Input>
            <div className="flex justify-center pt-4">
                <Button variant="primary" text="Signup" fullWidth={true} loading={false} onClick={signupFunc}></Button>
            </div>
        </div>
    </div>
}