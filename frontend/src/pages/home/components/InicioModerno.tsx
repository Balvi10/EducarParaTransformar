import { useState } from "react"
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Palette,
  Phone,
  Send,
  Sparkles,
  Trophy,
  User,
} from "lucide-react"

const galleryItems = [
  {
    icon: Building2,
    title: "Infraestructura",
    subtitle: "Instalaciones modernas",
    image: "/images/school-building.png",
  },
  {
    icon: BookOpen,
    title: "Biblioteca",
    subtitle: "Recursos educativos",
    image: "/images/library.png",
  },
  {
    icon: Trophy,
    title: "Deportes",
    subtitle: "Desarrollo físico",
    image: "/images/sports.png",
  },
  {
    icon: Palette,
    title: "Talleres",
    subtitle: "Expresión artística",
    image: "/images/art-workshop.png",
  },
]

const testimonials = [
  {
    name: "María G.",
    date: "01/04/2025",
    text: "Excelente institución, muy comprometida con los alumnos. El nivel académico es sobresaliente.",
  },
  {
    name: "Carlos R.",
    date: "28/03/2025",
    text: "Los docentes son increíbles, muy dedicados. Mi hijo mejoró muchísimo desde que empezó.",
  },
  {
    name: "Laura M.",
    date: "15/03/2025",
    text: "Un ambiente familiar y seguro. Las instalaciones son modernas y muy bien mantenidas.",
  },
]

export default function Homepage() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })
  const [opinion, setOpinion] = useState({ name: "", text: "" })

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section - Dynamic Asymmetric Layout */}
      <section className="relative min-h-screen flex items-center">
        {/* Background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/95 to-primary/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(180,100,70,0.15)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(255,255,255,0.05)_0%,transparent_40%)]" />
        
        {/* Floating shapes */}
        <div className="absolute top-20 left-10 w-32 h-32 rounded-full bg-accent/20 blur-3xl animate-float" />
        <div className="absolute bottom-32 right-20 w-48 h-48 rounded-full bg-white/5 blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        <div className="container mx-auto px-4 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="text-center lg:text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-8">
                <Sparkles className="w-4 h-4 text-accent" />
                <span className="text-primary-foreground/90 text-sm font-medium">Educar para Transformar</span>
              </div>
              
              <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.05] mb-6 text-balance">
                Formando el
                <br />
                <span className="relative">
                  futuro
                  <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                    <path d="M2 8C50 2 150 2 198 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="text-accent"/>
                  </svg>
                </span>
                {" "}de Resistencia
              </h1>
              
              <p className="text-primary-foreground/80 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed text-pretty">
                Educación de calidad en niveles Inicial, Primario y Secundario.
                Más de 25 años construyendo comunidad y formando ciudadanos comprometidos.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="group inline-flex items-center justify-center gap-3 bg-white text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/95 transition-all shadow-xl shadow-black/10">
                  Inscribite aquí
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              
              {/* Quick stats */}
              <div className="flex gap-8 mt-12 justify-center lg:justify-start">
                {[
                  { number: "26+", label: "Años" },
                  { number: "2500+", label: "Egresados" },
                  { number: "98%", label: "Satisfacción" },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl md:text-4xl font-bold text-primary-foreground">{stat.number}</div>
                    <div className="text-primary-foreground/60 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Image Collage */}
            <div className="relative order-1 lg:order-2">
              <div className="relative h-[400px] md:h-[500px] lg:h-[600px]">
                {/* Main image */}
                <div className="absolute top-0 right-0 w-[75%] h-[70%] rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="/images/hero-students.png"
                    alt="Estudiantes"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                
                {/* Secondary image */}
                <div className="absolute bottom-0 left-0 w-[55%] h-[50%] rounded-3xl overflow-hidden shadow-2xl border-4 border-primary">
                  <img
                    src="/images/students-classroom.png"
                    alt="En el aula"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                
                {/* Floating card */}
                <div className="absolute bottom-20 right-0 bg-white rounded-2xl p-4 shadow-xl flex items-center gap-3 animate-float" style={{ animationDelay: '1s' }}>
                  <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">150+</div>
                    <div className="text-muted-foreground text-sm">Docentes</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary-foreground/60">
          <span className="text-sm">Descubrí más</span>
          <div className="w-6 h-10 border-2 border-primary-foreground/30 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-primary-foreground/50 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-6 bg-accent overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex">
              {["INSCRIPCIONES ABIERTAS", "INICIAL", "PRIMARIA", "SECUNDARIA", "CICLO 2026"].map((word, index) => (
                <span key={index} className="mx-8 text-lg font-bold text-accent-foreground tracking-wider flex items-center gap-4">
                  {word} <span className="text-white/50">★</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section - Bento Grid */}
      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
            <div>
              <span className="text-accent font-medium tracking-wide uppercase text-sm mb-4 block">
                Nuestros espacios
              </span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Galería institucional
              </h2>
            </div>
            <a href="#" className="inline-flex items-center gap-2 text-primary font-medium hover:gap-3 transition-all">
              Ver todas las fotos
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {galleryItems.map((item, index) => (
              <div
                key={item.title}
                className={`group relative rounded-3xl overflow-hidden cursor-pointer ${
                  index === 0 ? "col-span-2 row-span-2" : ""
                }`}
              >
                <div className={`relative ${index === 0 ? "h-[400px] md:h-[500px]" : "h-48 md:h-56"}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                  
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h3 className="font-bold text-white">{item.title}</h3>
                        <p className="text-white/70 text-sm">{item.subtitle}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-16">
            <span className="text-accent font-medium tracking-wide uppercase text-sm mb-4 block">
              Comunicate con nosotros
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Contacto
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-card rounded-3xl p-8 lg:p-10 border border-border">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Nombre</label>
                  <input
                    type="text"
                    placeholder="Tu nombre..."
                    className="w-full px-4 py-3 bg-input border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                  <input
                    type="email"
                    placeholder="tu@email.com"
                    className="w-full px-4 py-3 bg-input border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">Consulta</label>
                  <textarea
                    placeholder="Escribí tu consulta..."
                    rows={4}
                    className="w-full px-4 py-3 bg-input border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Enviar consulta
                </button>
              </form>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-secondary/50 rounded-3xl p-8 border border-border">
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Dirección</h4>
                      <p className="text-muted-foreground">Av. Principal 123, Resistencia</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Teléfono</h4>
                      <p className="text-muted-foreground">(0362) 555-0000</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground">Email</h4>
                      <p className="text-muted-foreground">info@educar.edu.ar</p>
                    </div>
                  </div>
                </div>
                
                {/* Social Media */}
                <div className="mt-8 pt-8 border-t border-border">
                  <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide mb-4">Redes sociales</p>
                  <div className="flex gap-3">
                    <a href="#" className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center hover:bg-primary hover:text-primary-foreground text-primary transition-colors">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                      </svg>
                    </a>
                    <a href="#" className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center hover:bg-accent hover:text-accent-foreground text-accent transition-colors">
                      <svg className="w-5 h-5 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </a>
                    <a href="#" className="w-12 h-12 bg-green-500/10 rounded-xl flex items-center justify-center hover:bg-green-500 hover:text-white text-green-600 transition-colors">
                      <MessageCircle className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 md:py-32 bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-accent font-medium tracking-wide uppercase text-sm mb-4 block">
              Voces de nuestra comunidad
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight text-balance">
              Opiniones de la comunidad
            </h2>
          </div>
          
          {/* Opinion Form */}
          <div className="max-w-2xl mx-auto mb-16">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/10">
              <div className="flex items-center gap-2 text-primary-foreground mb-6">
                <MessageCircle className="w-5 h-5" />
                <span className="font-medium">Dejanos tu opinión</span>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm text-primary-foreground/70 mb-2 block">Tu nombre (opcional)</label>
                  <input
                    type="text"
                    placeholder="Anónimo"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                    value={opinion.name}
                    onChange={(e) => setOpinion({ ...opinion, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm text-primary-foreground/70 mb-2 block">Tu opinión</label>
                  <textarea
                    placeholder="Escribí tu comentario..."
                    rows={3}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-primary-foreground placeholder:text-primary-foreground/40 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                    value={opinion.text}
                    onChange={(e) => setOpinion({ ...opinion, text: e.target.value })}
                  />
                </div>
                <button 
                  onClick={(e) => e.preventDefault()}
                  className="bg-accent text-accent-foreground px-6 py-3 rounded-xl font-semibold hover:bg-accent/90 transition-colors uppercase text-sm tracking-wide"
                >
                  Publicar opinión
                </button>
              </div>
            </div>
          </div>
          
          {/* Testimonials Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.name}
                className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 border border-white/10 hover:bg-white/15 transition-colors"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center">
                      <User className="w-5 h-5 text-accent" />
                    </div>
                    <span className="font-medium text-primary-foreground">{testimonial.name}</span>
                  </div>
                  <span className="text-primary-foreground/50 text-sm flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {testimonial.date}
                  </span>
                </div>
                <p className="text-primary-foreground/80 leading-relaxed">
                  {testimonial.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-background relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(45,90,90,0.08)_0%,transparent_60%)]" />
        
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 bg-accent/10 px-4 py-2 rounded-full mb-8">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-accent text-sm font-medium">Inscripciones 2026 abiertas</span>
            </span>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8 text-balance">
              Comenzá a escribir
              <span className="text-primary"> tu historia</span> con nosotros
            </h2>
            
            <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
              Agendá una visita guiada y conocé nuestras instalaciones,
              nuestro proyecto educativo y el equipo que acompañará a tu familia.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="group inline-flex items-center justify-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20">
                Agendar visita
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-semibold text-lg hover:bg-secondary/80 transition-colors">
                Descargar propuesta
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WhatsApp Float Button */}
      <a
        href="https://wa.me/5493625550000"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 hover:scale-110 transition-all z-50"
      >
        <MessageCircle className="w-6 h-6 text-white" fill="white" />
      </a>
    </div>
  )
}
