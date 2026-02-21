'use client'
import React from 'react'
import { IconType } from 'react-icons';

interface ButtonProps{
    label:string;
    disabled?:boolean;
    outline?:boolean;
    small?:boolean;
    icon?:IconType;
    onClick?:(e:React.MouseEvent<HTMLButtonElement>)=>void

}

const Button:React.FC<ButtonProps> = ({
    label,
    disabled,
    outline,
    small,
    icon:Icon,
    onClick}) => {
  return (
    <button disabled={disabled} 
    className={`rounded-md hover:opacity-80 disabled:opacity-70
     disabled:cursor-not-allowed transition w-full border-slate-700  
     flex items-center justify-center gap-2 
     ${outline ?'bg-white':'bg-slate-700'}
     ${outline?'text-slate-700':'text-white'}
     ${small?'text-sm':'text-lg'}
     ${small?'py-1 px-2':'py-3 px-4'}
     `}>
        {
            Icon&&<Icon size={24}/>
        }
    </button>
  )
}

export default Button