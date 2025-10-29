'use client'
import InputComponents from "../atoms/InputComponents"
import { useLogin } from "@/app/(webpage)/hooks/login/useLogin"

interface LoginComponentProps {
  onLoginSuccess?: () => void;
}

export default function LoginComponent({ onLoginSuccess }: LoginComponentProps) {
  const { register, handleSubmit, onSubmit, onErrors, errors } = useLogin(onLoginSuccess)

  return (
    <form onSubmit={handleSubmit(onSubmit, onErrors)} className="flex flex-col space-y-4">
      <InputComponents
        label="Correo electrónico"
        typeElement="text"
        placeHolder="Ingresa tu correo electrónico"
        className="w-full border-b border-gray-300 focus:border-green-600 outline-none py-2"
        classLabel="block text-sm text-gray-700"
        registerName="user"
        register={register}
      />

      <InputComponents
        label="Contraseña"
        typeElement="password"
        placeHolder="Ingresa tu contraseña"
        className="w-full border-b border-gray-300 focus:border-green-600 outline-none py-2"
        classLabel="block text-sm text-gray-700"
        registerName="password"
        register={register}
      />

      <button
        type="submit"
        className="w-full bg-gray-800 hover:bg-gray-900 text-white py-3 rounded-full font-medium"
      >
        Ingresar
      </button>
    </form>
  )
}
