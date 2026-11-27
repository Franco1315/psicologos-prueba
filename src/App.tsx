import OverstoryStudioLanding from "@/components/ui/overstory-studio-landing"

// Web de prueba para una consulta de psicología. Todo el contenido es inventado:
// cámbialo aquí (nombre, textos, precios, correo...) sin tocar el componente.
export default function App() {
  return (
    <OverstoryStudioLanding
      brand="Raíz"
      season="summer"
      email="hola@raizpsicologia.es"
      // FOTOS: guarda tus fotos en public/fotos/ y escribe aquí su ruta (por ejemplo "/fotos/laura.jpg").
      // Mientras una foto no tenga ruta, la web muestra un hueco provisional o las iniciales.
      team={[
        { name: "Laura Vidal" /* , photo: "/fotos/laura.jpg" */ },
        { name: "Inés Ruiz" /* , photo: "/fotos/ines.jpg" */ },
        { name: "Carmen Molina" /* , photo: "/fotos/carmen.jpg" */ },
      ]}
      currency=" €"
      links={[
        { label: "Nosotras", href: "#about" },
        { label: "Terapias", href: "#services" },
        { label: "Primera sesión", href: "#primera-sesion" },
        { label: "Tarifas", href: "#pricing" },
        { label: "Preguntas", href: "#faq" },
      ]}
      status="Primera llamada gratuita de 20 minutos"
      heroImage={{ src: "/fotos/hero.webp", alt: "Psicóloga sonriendo, sentada en un sillón de la consulta con un cuaderno" }}
      hero={{
        lead: "Psicología para tu",
        words: ["ansiedad", "autoestima", "pareja", "duelo"],
        tail: "y tu calma.",
        trusted: "Enfoques con respaldo científico",
        cue: "Desliza para conocernos",
      }}
      logos={[
        { name: "TCC", mark: "leaf", type: "heavy" },
        { name: "EMDR", mark: "knot", type: "heavy" },
        { name: "Mindfulness", mark: "venn", type: "serif" },
        { name: "ACT", mark: "slash", type: "sans" },
        { name: "Sistémica", mark: "watch", type: "sans" },
      ]}
      manifesto={{
        kicker: "Sobre las copas",
        text: "Somos tres psicólogas sanitarias colegiadas. [team] Te acompañamos a entender lo que te pasa y a recuperar tu calma, [chart] paso a paso, a tu ritmo y sin juicios, en consulta o desde casa.",
      }}
      stats={[
        { value: 12, suffix: " años", label: "de experiencia clínica" },
        { value: 1200, prefix: "+", label: "personas acompañadas" },
        { value: 50, suffix: " min", label: "por sesión, presencial u online" },
        { value: 4.9, decimals: 1, suffix: "/5", label: "valoración media de pacientes" },
      ]}
      services={{
        kicker: "Cómo te ayudamos",
        title: "Terapia a tu medida, para lo que estás viviendo hoy.",
        text: "Individual, en pareja o en familia. Presencial en Madrid u online desde cualquier lugar.",
        items: [
          { title: "Ansiedad y estrés", art: "brand", time: "8 a 12 sesiones", text: "Aprende a entender tu ansiedad, a reducir los ataques de pánico y a recuperar el control de tu día a día.", tags: ["Ataques de pánico", "Estrés laboral", "Insomnio", "Fobias"], photo: { /* src: "/fotos/ansiedad.jpg", */ alt: "Una ventana con luz suave y una planta", label: "Ansiedad: algo que transmita calma, como una ventana con luz o plantas." } },
          { title: "Autoestima y depresión", art: "product", time: "A tu ritmo", text: "Un espacio para reconectar contigo, cuestionar esa voz crítica y volver a disfrutar de lo que te importa.", tags: ["Bajo estado de ánimo", "Autocrítica", "Dependencia emocional", "Habilidades sociales"], photo: { /* src: "/fotos/autoestima.jpg", */ alt: "Luz de mañana entrando en una habitación tranquila", label: "Autoestima: luz de mañana, un paseo, un paisaje abierto." } },
          { title: "Terapia de pareja", art: "site", time: "6 a 10 sesiones", text: "Mejorad la comunicación, gestionad los conflictos y tomad decisiones con más claridad, juntos.", tags: ["Comunicación", "Celos", "Infidelidad", "Separación"], photo: { /* src: "/fotos/pareja.jpg", */ alt: "Dos tazas de café sobre una mesa de madera", label: "Pareja: dos tazas en una mesa o dos sillas frente a frente." } },
          { title: "Duelo y pérdidas", art: "code", time: "A tu ritmo", text: "Acompañamiento cercano para atravesar la pérdida de un ser querido, una ruptura o un cambio vital.", tags: ["Duelo", "Rupturas", "Cambios vitales", "Trauma"], photo: { /* src: "/fotos/duelo.jpg", */ alt: "Un camino entre árboles en otoño", label: "Duelo: naturaleza serena, como un camino, hojas o un lago." } },
          { title: "Infancia y adolescencia", art: "system", time: "Con la familia", text: "Trabajamos con niños, adolescentes y sus familias para entender y acompañar cada etapa.", tags: ["Conducta", "Emociones", "Acoso escolar", "Orientación a familias"], photo: { /* src: "/fotos/infancia.jpg", */ alt: "Rincón infantil de la consulta con juegos y cojines", label: "Infancia: el rincón infantil de la consulta, con juegos y dibujos." } },
        ],
      }}
      work={null}
      process={{
        kicker: "Cómo trabajamos",
        title: "De la primera llamada a sentirte mejor.",
        steps: [
          { name: "Semilla", when: "Día 1", title: "Llamada gratuita", text: "20 minutos para contarnos qué te trae y resolver tus dudas. Sin compromiso." },
          { name: "Brote", when: "Sesiones 1 a 2", title: "Evaluación", text: "Entendemos tu historia y tu situación actual, y acordamos juntos los objetivos de la terapia." },
          { name: "Rama", when: "Sesión 3 en adelante", title: "Intervención", text: "Trabajamos con técnicas basadas en la evidencia y tareas prácticas entre sesiones." },
          { name: "Copa", when: "Al final", title: "Alta y seguimiento", text: "Espaciamos las sesiones, consolidamos lo aprendido y hacemos seguimiento para que dure." },
        ],
      }}
      firstSession={{
        kicker: "Tu primera sesión",
        title: "Tu primera sesión, sin misterios.",
        text: "Sabemos que pedir cita cuesta. Por eso preferimos contarte de antemano cómo será esa primera hora, para que llegues sabiendo qué te espera.",
        moments: [
          { when: "Unos días antes", title: "Te llega un correo nuestro", text: "con la dirección de la consulta o el enlace para conectarte desde casa. Nada más. Si te surge alguna duda, puedes contestar a ese mismo correo." },
          { when: "Al llegar", title: "Empezamos con calma.", text: "Un rato para presentarnos, contarte cómo trabajamos y recordarte que lo que se habla en consulta se queda en consulta." },
          { when: "Durante la hora", title: "Hablas tú, a tu manera.", text: "Puedes empezar por donde quieras, quedarte un momento en silencio o decirnos que hoy no te apetece entrar en algo. Nosotras escuchamos y, como mucho, preguntamos." },
          { when: "Antes de despedirnos", title: "Te contamos lo que vemos", text: "y cómo creemos que podríamos ayudarte. Si te encaja, buscamos otra fecha. Si no, también está bien." },
        ],
        note: {
          quote: "No hace falta que vengas con nada preparado. Ni siquiera con las palabras.",
          text: "Si prefieres hablar antes, la primera llamada de 20 minutos es gratuita.",
          cta: "Reservar mi primera sesión",
        },
      }}
      quotes={[
        { quote: "Llegué con ataques de ansiedad casi a diario. Hoy entiendo lo que me pasa y sé qué hacer cuando aparece.", name: "Ana G.", role: "Terapia individual", mark: "leaf" },
        { quote: "La terapia de pareja nos dio un lugar para hablar sin hacernos daño. Ojalá hubiéramos venido antes.", name: "Javier y Marta", role: "Terapia de pareja", mark: "venn" },
        { quote: "Hacerlo online fue igual de cercano que en persona. Me sentí escuchada desde la primera sesión.", name: "Lucía R.", role: "Terapia online", mark: "knot" },
      ]}
      pricing={{
        kicker: "Tarifas",
        title: "Precios claros, sin sorpresas.",
        text: "Todo empieza con una llamada gratuita de 20 minutos. Con el bono de 4 sesiones ahorras un 10%.",
        quarterlyNote: "-10%",
        plans: [
          { name: "Primera consulta", price: 50, unit: "/sesión", text: "Para conocernos, valorar tu caso y diseñar un plan de terapia.", features: ["50 minutos", "Presencial u online", "Plan de trabajo por escrito", "Sin compromiso de continuidad"], cta: "Reservar" },
          { name: "Terapia individual", price: 60, quarterly: 54, unit: "/sesión", text: "La modalidad que eligen la mayoría de nuestros pacientes.", features: ["Sesiones de 50 minutos", "Presencial u online", "Materiales entre sesiones", "Cambios de cita con 24 h"], cta: "Pide cita", featured: true, badge: "La más elegida" },
          { name: "Pareja y familia", price: 80, quarterly: 72, unit: "/sesión", text: "Sesiones conjuntas para trabajar la relación y la convivencia.", features: ["Sesiones de 75 minutos", "Presencial u online", "Sesiones individuales si hace falta", "Factura para tu seguro"], cta: "Consultar" },
        ],
      }}
      faq={{
        kicker: "Preguntas",
        title: "Lo que suelen preguntarnos primero.",
        text: "¿Tienes otra duda? Escríbenos y te respondemos en menos de 24 horas.",
        items: [
          { q: "¿Cómo sé si necesito ir al psicólogo?", a: "Si algo te preocupa, te quita el sueño o afecta a tu día a día, ya es motivo suficiente. En la llamada gratuita lo valoramos juntos." },
          { q: "¿La terapia online funciona igual?", a: "Sí. Los estudios muestran una eficacia similar a la presencial, y te ahorras desplazamientos. Solo necesitas un lugar tranquilo y conexión a internet." },
          { q: "¿Cuántas sesiones voy a necesitar?", a: "Depende de cada persona y de lo que quieras trabajar. Tras la evaluación te damos una estimación y la revisamos contigo." },
          { q: "¿Es confidencial?", a: "Totalmente. Estamos sujetas al secreto profesional y al código deontológico, y tratamos tus datos según la normativa de protección de datos." },
          { q: "¿Trabajáis con seguros médicos?", a: "Emitimos factura para que puedas solicitar el reembolso a tu aseguradora si tu póliza lo incluye." },
          { q: "¿Puedo cambiar o cancelar una cita?", a: "Sí, avisando con al menos 24 horas de antelación, sin coste." },
        ],
      }}
      booking={{
        kicker: "Pide cita",
        title: "Pide tu primera cita.",
        text: "Déjanos tus datos y te escribimos en menos de 24 horas. Sin compromiso.",
        photo: {
          // src: "/fotos/online.jpg",
          alt: "Mesa de trabajo con un portátil, una taza y un cuaderno",
          label: "Foto para la sesión online: tu mesa con el portátil y una taza. Horizontal (4:3).",
        },
        // Cuando elijas servicio de envío (Formspree, Web3Forms, un Worker...),
        // conéctalo aquí. Mientras no exista, el envío se simula.
        // onSubmit: (data) => fetch("https://...", { method: "POST", body: JSON.stringify(data) }).then((r) => r.ok),
      }}
      cta={{
        title: "Da el primer paso. Nosotras te acompañamos.",
        text: "Cuéntanos qué te preocupa y te llamamos en menos de 24 horas para una primera llamada gratuita.",
        button: "Pide tu primera cita",
      }}
      footer={{
        city: "Madrid",
        timeZone: "Europe/Madrid",
        note: "Hecho con calma, bajo los árboles.",
        columns: [
          { title: "Consulta", links: [{ label: "Nosotras", href: "#about" }, { label: "Terapias", href: "#services" }, { label: "Primera sesión", href: "#primera-sesion" }, { label: "Tarifas", href: "#pricing" }] },
          { title: "Información", links: [{ label: "Preguntas", href: "#faq" }, { label: "Pedir cita", href: "#cita" }, { label: "Aviso legal" }, { label: "Privacidad" }] },
          { title: "Síguenos", links: [{ label: "Instagram" }, { label: "LinkedIn" }, { label: "Doctoralia" }] },
        ],
      }}
    />
  )
}
