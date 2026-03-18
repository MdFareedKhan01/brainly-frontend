import type { ReactElement } from "react";

interface ButtonProps{
    variant: "primary" | "secondary";
    size: "sm" | "md" | "lg";
    text: string;
    startIcon?: ReactElement;
    endIcon?: ReactElement;
    onClick: ()=>void;
}

const variantStyle = {
    "primary": "bg-primary-0 text-primary-1",
    "secondary": "bg-secondary-0 text-secondary-1"
}

const defaultStyle = "rounded-md flex items-center"

const sizeStyle ={
    "sm": "py-1 px-2",
    "md": "py-2 px-4",
    "lg": "py-4 px-6"
}

export default function Button(props: ButtonProps){
    return(
        <button className={`${variantStyle[props.variant]} ${defaultStyle} ${sizeStyle[props.size]}`}>
            {props.startIcon?<div className="pr-2">{props.startIcon}</div>:null}
            {props.text}
            {props.endIcon}
            </button>
    );
}

<Button variant="primary" size="md" onClick={()=>{}} text={"some"}></Button>