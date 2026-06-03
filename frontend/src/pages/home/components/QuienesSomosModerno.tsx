import { ArrowRight, BookOpen, Eye, Heart, Lightbulb, Sparkles, Star, Target, Users } from "lucide-react"

const marqueeWords = [
  "EDUCACIÓN",
  "INNOVACIÓN", 
  "COMUNIDAD",
  "EXCELENCIA",
  "VALORES",
  "FUTURO",
  "CREATIVIDAD",
  "COMPROMISO",
]

const essenceCards = [
  {
    icon: Target,
    title: "Misión",
    description:
      "Formar ciudadanos íntegros y comprometidos, brindando educación de calidad que transforme vidas y construya comunidad.",
    highlighted: false,
    color: "bg-secondary",
    iconBg: "bg-primary/10",
    iconColor: "text-primary",
  },
  {
    icon: Eye,
    title: "Visión",
    description:
      "Ser el referente educativo que inspire a las nuevas generaciones a soñar en grande y a construir un futuro mejor.",
    highlighted: true,
    color: "bg-primary",
    iconBg: "bg-white/20",
    iconColor: "text-white",
  },
  {
    icon: Heart,
    title: "Valores",
    description:
      "Respeto, solidaridad, excelencia académica y compromiso social son los pilares que guían nuestra labor educativa.",
    highlighted: false,
    color: "bg-secondary",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
]

const timelineEvents = [
  {
    year: "1998",
    title: "El comienzo de un sueño",
    description:
      "Con apenas dos aulas y un puñado de estudiantes, nace nuestra institución en el corazón de Resistencia. Un grupo de educadores apasionados da vida a este proyecto transformador.",
    image: "/images/school-building.png",
  },
  {
    year: "2005",
    title: "Crecimiento y expansión",
    description:
      "Inauguramos el nivel inicial y ampliamos nuestras instalaciones. La comunidad crece y con ella, nuestro compromiso con la educación integral.",
    image: "/images/students-classroom.png",
  },
  {
    year: "2012",
    title: "Nuevo horizonte secundario",
    description:
      "Habilitamos el bachillerato con orientaciones en economía y desarrollo de software, preparando a nuestros estudiantes para los desafíos del siglo XXI.",
    image: "/images/teacher-students.png",
  },
  {
    year: "2024",
    title: "Transformación digital",
    description:
      "Incorporamos laboratorios tecnológicos de última generación y plataformas de aprendizaje innovadoras. El futuro de la educación ya está aquí.",
    image: "/images/tech-lab.png",
  },
]

const stats = [
  { number: "26", label: "Años educando", icon: BookOpen },
  { number: "2.500+", label: "Egresados", icon: Users },
  { number: "150", label: "Docentes", icon: Lightbulb },
  { number: "98%", label: "Satisfacción", icon: Star },
]

const teamMembers = [
  {
    name: "María García",
    role: "Directora General",
    quote: "La educación es el arma más poderosa para cambiar el mundo.",
    avatar: "/images/maria.png",
  },
  {
    name: "Raúl López",
    role: "Vicedirector Primaria",
    quote: "Cada niño merece la oportunidad de brillar.",
    avatar: "/images/raul.png",
  },
  {
    name: "Ana Pérez",
    role: "Vicedirectora Secundaria",
    quote: "Preparamos líderes para el mañana.",
    avatar: "/images/ana.png",
  },
  {
    name: "Jorge Martín",
    role: "Representante Legal",
    quote: "Construimos comunidad desde la confianza.",
    avatar: "/images/jorge.png",
  },
]

export default function QuienesSomos() {
  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* Hero Section - Creative Bento Grid */}
      <section className="relative min-h-screen">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(45,90,90,0.08)_0%,transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(180,100,70,0.06)_0%,transparent_50%)]" />
        
        <div className="container mx-auto px-4 py-8 lg:py-12">
          <div className="grid grid-cols-12 gap-4 lg:gap-6 auto-rows-[minmax(100px,auto)]">
            {/* Main Title Block */}
            <div className="col-span-12 lg:col-span-7 row-span-2 flex flex-col justify-center p-8 lg:p-12">
              <span className="text-accent font-medium tracking-wide uppercase text-sm mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Educar para Transformar
              </span>
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold text-foreground leading-[0.95] mb-6 text-balance">
                Quiénes
                <br />
                <span className="text-primary">Somos</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl max-w-xl leading-relaxed text-pretty">
                Una institución con historia, valores y un profundo compromiso
                con la comunidad. Más de 25 años formando el futuro.
              </p>
            </div>

            {/* Image Block 1 */}
            <div className="col-span-6 lg:col-span-5 row-span-2 relative rounded-3xl overflow-hidden group min-h-[300px]">
              <img
                src="/images/students-classroom.png"
                alt="Estudiantes en el aula"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="bg-white/90 backdrop-blur-sm text-primary px-4 py-2 rounded-full text-sm font-medium">
                  Aprendizaje activo
                </span>
              </div>
            </div>

            {/* Stats Block */}
            <div className="col-span-6 lg:col-span-3 bg-primary rounded-3xl p-6 flex flex-col justify-center">
              <div className="text-center">
                <span className="text-5xl lg:text-6xl font-bold text-primary-foreground">26</span>
                <p className="text-primary-foreground/80 mt-2 font-medium">Años educando</p>
              </div>
            </div>

            {/* Image Block 2 */}
            <div className="col-span-6 lg:col-span-4 row-span-2 relative rounded-3xl overflow-hidden group min-h-[300px]">
              <img
                src="/images/teacher-students.png"
                alt="Docente con estudiantes"
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-accent/30 to-transparent" />
            </div>

            {/* Quote Block */}
            <div className="col-span-12 lg:col-span-5 bg-secondary rounded-3xl p-8 flex items-center">
              <blockquote className="text-lg lg:text-xl text-foreground italic leading-relaxed">
                {'"'}La educación no es preparación para la vida; la educación es la vida misma.{'"'}
                <footer className="mt-4 text-sm text-muted-foreground not-italic font-medium">
                  — John Dewey
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee Section */}
      <section className="py-8 bg-primary overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...marqueeWords, ...marqueeWords].map((word, index) => (
            <span
              key={index}
              className="mx-8 text-xl md:text-2xl font-bold text-primary-foreground/90 tracking-wider"
            >
              {word} <span className="text-accent">+++</span>
            </span>
          ))}
        </div>
      </section>

      {/* Nuestra Esencia Section */}
      <section className="py-20 md:py-32 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-secondary/50 to-transparent pointer-events-none" />
        
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-16">
            <span className="text-accent font-medium tracking-wide uppercase text-sm mb-4 block">
              Lo que nos define
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Nuestra esencia
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed text-pretty">
              Tres pilares fundamentales que guían cada decisión, cada clase, cada momento
              en nuestra comunidad educativa.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {essenceCards.map((card) => (
              <div
                key={card.title}
                className={`group relative rounded-3xl p-8 lg:p-10 transition-all duration-500 hover:-translate-y-2 ${
                  card.highlighted
                    ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/20"
                    : "bg-card text-card-foreground border border-border hover:shadow-xl hover:border-primary/20"
                }`}
              >
                {card.highlighted && (
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-2xl" />
                )}
                
                <div
                  className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl ${
                    card.highlighted ? "bg-white/15" : card.iconBg
                  }`}
                >
                  <card.icon
                    className={`h-8 w-8 ${card.highlighted ? "text-white" : card.iconColor}`}
                    strokeWidth={1.5}
                  />
                </div>
                
                <h3 className={`text-2xl font-serif font-bold mb-4 ${
                  card.highlighted ? "text-primary-foreground" : "text-foreground"
                }`}>
                  {card.title}
                </h3>
                
                <p className={`leading-relaxed ${
                  card.highlighted ? "text-primary-foreground/85" : "text-muted-foreground"
                }`}>
                  {card.description}
                </p>

                <div className={`mt-8 flex items-center gap-2 text-sm font-medium transition-all duration-300 ${
                  card.highlighted 
                    ? "text-primary-foreground/70 group-hover:text-primary-foreground" 
                    : "text-primary/70 group-hover:text-primary"
                }`}>
                  <span>Conocer más</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-secondary/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center group">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary mb-4 group-hover:scale-110 transition-transform">
                  <stat.icon className="w-6 h-6" />
                </div>
                <div className="text-4xl md:text-5xl font-bold text-foreground font-serif">
                  {stat.number}
                </div>
                <div className="text-muted-foreground mt-2 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Historia Section - Horizontal Timeline */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mb-16">
            <span className="text-accent font-medium tracking-wide uppercase text-sm mb-4 block">
              Nuestro camino
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Nuestra historia
            </h2>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed text-pretty">
              Un viaje de transformación educativa que comenzó con un sueño y continúa
              creciendo cada día.
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line - Forzada con color azul marino fijo */}
            <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-1 bg-[#1e3a8a] -translate-x-1/2" />

            <div className="space-y-16 md:space-y-24">
              {timelineEvents.map((event, index) => (
                <div
                  key={event.year}
                  className={`relative flex flex-col md:flex-row gap-8 md:gap-16 ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Timeline dot - Forzado con el mismo azul marino fijo */}
                  <div className="absolute left-8 md:left-1/2 -translate-x-1/2 top-10 w-5 h-5 rounded-full bg-[#1e3a8a] border-4 border-background shadow-md z-10" />

                  {/* Content */}
                  <div className={`flex-1 pl-20 md:pl-0 ${index % 2 === 0 ? "md:pr-16 md:text-right" : "md:pl-16"}`}>
                    <div className="bg-background rounded-3xl p-8 shadow-lg border border-border hover:shadow-xl transition-shadow">
                      <span className="inline-block bg-accent/10 text-accent px-4 py-1 rounded-full text-sm font-bold mb-4">
                        {event.year}
                      </span>
                      <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                        {event.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`flex-1 pl-20 md:pl-0 ${index % 2 === 0 ? "md:pl-16" : "md:pr-16"}`}>
                    <div className="relative h-64 md:h-80 rounded-3xl overflow-hidden group">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/20 to-transparent" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 md:py-32 bg-primary">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <span className="text-accent font-medium tracking-wide uppercase text-sm mb-4 block">
              Las personas detrás del proyecto
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight text-balance">
              Equipo directivo
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="group bg-white/10 backdrop-blur-sm rounded-3xl p-8 text-center hover:bg-white/15 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mb-6 flex justify-center">
                  <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center overflow-hidden shadow-lg group-hover:scale-105 transition-transform border-2 border-white/20">
                      <img 
                        src={member.avatar} 
                        alt={member.name} 
                        className="w-full h-full object-cover object-top"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                        }}
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary-foreground rounded-full flex items-center justify-center shadow-md">
                      <Sparkles className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-primary-foreground mb-1">
                  {member.name}
                </h3>
                <p className="text-primary-foreground/70 text-sm font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-primary-foreground/60 text-sm italic">
                  {'"'}{member.quote}{'"'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8 text-balance">
              Formá parte de nuestra
              <span className="text-primary"> comunidad educativa</span>
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl mb-10 max-w-2xl mx-auto leading-relaxed text-pretty">
              Conocé nuestras installations, hablá con nuestro equipo y descubrí
              por qué miles de familias nos eligen cada año.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
                Agendar visita
                <ArrowRight className="w-5 h-5" />
              </button>
              <button className="inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-full font-medium text-lg hover:bg-secondary/80 transition-colors">
                Contactar
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
