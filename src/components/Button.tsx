import type { ReactElement } from "react";

interface ButtonProps{
    variant: "primary" | "secondary";
    size?: "sm" | "md" | "lg";
    text: string;
    startIcon?: ReactElement;
    endIcon?: ReactElement;
    onClick: ()=>void;
    fullWidth?: boolean;
    loading?: boolean;
}

const variantStyle = {
    "primary": "bg-primary-0 text-primary-1",
    "secondary": "bg-secondary-0 text-secondary-1"
}

const defaultStyle = "rounded-md flex items-center p-2"

const sizeStyle ={
    "sm": "py-1 px-2",
    "md": "py-2 px-4",
    "lg": "py-4 px-6"
}

export default function Button(props: ButtonProps){
    return(
        <button disabled={props.loading} onClick={props.onClick} className={`${variantStyle[props.variant]} ${defaultStyle} ${sizeStyle[props.size]} ${props.loading?"opacity-45":"cursor-pointer"} ${props.fullWidth?"w-full flex justify-center items-center":""}`}>
            {props.startIcon?<div className="p-1">{props.startIcon}</div>:null}
            {props.text}
            {props.endIcon}
            </button>
    );
}
