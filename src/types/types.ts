import type { Control } from "react-hook-form";

export interface ButtonProps {
  text: string;
  disabled?: boolean;
  onClick?: () => void;
}

export interface IFormLogin {
    email: string;
    password: string;
}

export const defaultValues: IFormLogin = {
    email: '',
    password: ''
}

export interface IInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    control: Control<IFormLogin, any>   
    name: "email" | "password";
    errorMessage?: string;
}