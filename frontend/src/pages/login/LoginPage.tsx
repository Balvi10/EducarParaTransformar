import React, { useState } from "react"
import {
  ArrowRight,
  BookOpen,
  Eye,
  EyeOff,
  GraduationCap,
  KeyRound,
  Lock,
  Mail,
  Shield,
  User,
  Users,
} from "lucide-react"

const features = [
  {
    icon: BookOpen,
    title: "Boletines digitales",
    description: "Accedé a las calificaciones y reportes académicos",
  },
  {
    icon: GraduationCap,
    title: "Seguimiento académico",
    description: "Monitorea el progreso de tus hijos en tiempo real",
  },
  {
    icon: Shield,
    title: "Comunicación segura",
    description: "Mensajería directa con docentes y directivos",
  },
]

export const LoginPage: React.FC = () => {
  const [userType, setUserType] = useState<"familia" | "docente">("familia")
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div className="min-h-screen bg-[#fcf8f2] text-[#1e293b]">
      {/* Main Content */}
      <div className="flex min-h-screen">
        {/* Left Side - Blue Decorative Panel */}
        <div className="hidden lg:flex lg:w-1/2 xl:w-[55%] relative bg-[#0f52ba] overflow-hidden">
          {/* Pattern overlay */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-20 w-64 h-64 border border-white rounded-full" />
            <div className="absolute top-40 left-40 w-96 h-96 border border-white rounded-full" />
            <div className="absolute bottom-20 right-20 w-80 h-80 border border-white rounded-full" />
          </div>
          
          {/* Floating elements - Dejamos solo el birrete y el libro */}
          <div className="absolute top-1/4 right-1/4 bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/10">
            <GraduationCap className="w-8 h-8 text-white" />
          </div>
          <div className="absolute bottom-1/3 left-1/4 bg-orange-400/20 rounded-2xl p-4 shadow-lg border border-white/10">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          
          {/* Content */}
          <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20">
            <div className="max-w-lg">
              <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium mb-8 border border-white/10">
                <Lock className="w-4 h-4" />
                Portal institucional seguro
              </span>
              
              <h1 className="text-4xl xl:text-5xl 2xl:text-6xl font-bold text-white leading-tight mb-6 text-balance">
                Tu conexión directa con la educación
              </h1>
              
              <p className="text-white/80 text-lg xl:text-xl leading-relaxed mb-12 text-pretty">
                Accedé a toda la información académica, boletines, comunicados y más desde un solo lugar.
              </p>
              
              {/* Features List */}
              <div className="space-y-6">
                {features.map((feature) => (
                  <div 
                    key={feature.title}
                    className="flex items-start gap-4 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
                  >
                    <div className="flex-shrink-0 w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center border border-white/10">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{feature.title}</h3>
                      <p className="text-white/70 text-sm">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Bottom decoration */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
        
        {/* Right Side - Login Form */}
        <div className="w-full lg:w-1/2 xl:w-[45%] flex flex-col justify-center bg-[#f7f3eb]">
          {/* Mobile Header (Shows only on smaller screens) */}
          <div className="lg:hidden bg-[#0f52ba] px-6 py-12 text-center text-white">
            <span className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Lock className="w-4 h-4" />
              Portal seguro
            </span>
            <h1 className="text-3xl font-bold mb-2">Acceso Privado</h1>
            <p className="text-white/80">Ingresá al portal institucional</p>
          </div>
          
          {/* Form Container */}
          <div className="flex items-center justify-center px-6 py-12 lg:px-12 xl:px-16">
            <div className="w-full max-w-md">
              {/* Desktop Title */}
              <div className="hidden lg:block mb-8">
                <h2 className="text-3xl xl:text-4xl font-bold text-[#0f2d59] mb-3">
                  Ingresar al portal
                </h2>
                <p className="text-gray-500 text-md">
                  Gestioná información, boletines y actividades
                </p>
              </div>
              
              {/* User Type Toggle */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-3">
                  Tipo de usuario
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setUserType("familia")}
                    className={`relative flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      userType === "familia"
                        ? "bg-[#0f52ba] text-white shadow-md shadow-blue-900/10"
                        : "bg-[#ebdcc5]/40 text-gray-600 hover:bg-[#ebdcc5]/60"
                    }`}
                  >
                    <Users className="w-5 h-5" />
                    <span>Familia / Alumno</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setUserType("docente")}
                    className={`relative flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                      userType === "docente"
                        ? "bg-[#0f52ba] text-white shadow-md shadow-blue-900/10"
                        : "bg-[#ebdcc5]/40 text-gray-600 hover:bg-[#ebdcc5]/60"
                    }`}
                  >
                    <GraduationCap className="w-5 h-5" />
                    <span>Docente</span>
                  </button>
                </div>
              </div>
              
              {/* Form Input Fields */}
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                {/* Email Field */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                    Usuario / Correo electrónico
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Mail className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Ej: mi_usuario o correo@gmail.com"
                      className="w-full pl-12 pr-4 py-3 bg-[#ebdcc5]/30 border border-gray-300/60 rounded-xl text-gray-800 placeholder:text-gray-400/80 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0f52ba] transition-all"
                    />
                  </div>
                </div>
                
                {/* Password Field */}
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-2">
                    Contraseña
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <KeyRound className="w-5 h-5 text-gray-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-12 pr-12 py-3 bg-[#ebdcc5]/30 border border-gray-300/60 rounded-xl text-gray-800 placeholder:text-gray-400/80 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#0f52ba] transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
                
                {/* Forgot Password */}
                <div className="text-right">
                  <a href="#" className="text-sm text-[#0f52ba] hover:underline font-medium transition-colors">
                    ¿Olvidaste tu contraseña?
                  </a>
                </div>
                
                {/* Submit Button */}
                <button
                  type="submit"
                  className="group w-full flex items-center justify-center gap-3 bg-[#0f52ba] hover:bg-[#0c449e] text-white py-3.5 px-6 rounded-xl font-semibold text-md transition-all duration-300 shadow-md shadow-blue-900/20"
                >
                  Iniciar sesión
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
              
              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-[#f7f3eb] text-gray-400">
                    ¿Primera vez aquí?
                  </span>
                </div>
              </div>
              
              {/* Help Box */}
              <div className="bg-[#ebdcc5]/30 rounded-xl p-5 border border-gray-300/40">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center">
                    <User className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0f2d59] mb-1">
                      ¿Necesitás ayuda?
                    </h3>
                    <p className="text-gray-500 text-sm mb-3 leading-relaxed">
                      Contactá a la administración para obtener tus credenciales de acceso.
                    </p>
                    <a href="#" className="inline-flex items-center gap-2 text-sm text-[#0f52ba] font-semibold hover:gap-3 transition-all">
                      Solicitar acceso
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
              
              {/* Footer */}
              <p className="text-center text-gray-400 text-xs mt-6">
                Al ingresar, aceptás nuestros{" "}
                <a href="#" className="text-[#0f52ba] hover:underline">Términos de uso</a>
                {" "}y{" "}
                <a href="#" className="text-[#0f52ba] hover:underline">Política de privacidad</a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 
