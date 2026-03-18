import { Input } from "../components/Input";
import Button from "../components/Button";

export function Signin(){
    return <div className="h-screen w-screen bg-gray-200 flex justify-center items-center">
        <div className="bg-white rounded-xl border border-gray-400 min-w-48 p-8">
            <Input placeholder="Enter username"></Input>
            <Input placeholder="Enter password"></Input>
            <div className="flex justify-center pt-4">
                <Button variant="primary" text="Signin" fullWidth={true} loading={false}></Button>
            </div>
        </div>
    </div>
}