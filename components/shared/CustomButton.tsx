"use client";
import Link from "next/link";
import {MouseEventHandler} from "react";

export interface CustomButtonProps {
    title: string;
    btnType: "button" | "submit" ;
    textStyle?: string;
    containerStyle?: string;
    to?: string;
    onClick?: MouseEventHandler<HTMLButtonElement>;
}

const CustomButton = ({title, btnType = "button", textStyle, containerStyle, to, onClick}: CustomButtonProps) => 
    {
        if (btnType === "button") {
            return (
                <Link href={to!} target="_blank"> 
                    <button 
                    type={btnType}
                    className={`my-4 py-3 px-6 rounded-md font-semibold border ${containerStyle}`}
                    onClick={onClick}>
                        <span className={`${textStyle}`}>{title}</span>
                    </button>
                </Link>
            );
    }
    return (
        <button 
            type={btnType}
            className={`my-4 py-3 px-6 rounded-md font-semibold border ${containerStyle}`}
            onClick={onClick}>
                <span className={`${textStyle}`}>{title}</span>
        </button>
    );
}

export default CustomButton;