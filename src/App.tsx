import OverstoryStudioLanding from "@/components/ui/overstory-studio-landing"

// Web de prueba para una psicóloga. Todo el contenido es inventado:
// cámbialo aquí (nombre, ciudad, textos, precios, correo...) sin tocar el componente.
const NOMBRE = "Laura Vidal"
const CIUDAD = "Madrid"

export default function App() {
  return (
    <OverstoryStudioLanding
      brand={NOMBRE}
      season="summer"
      email="hola@lauravidalpsicologia.es"
      currency=" €"
      // FOTOS: guarda tus fotos en public/fotos/ y escribe aquí su ruta.
      // Mientras una foto no tenga ruta, la web muestra un hueco provisional o las iniciales.
      heroImage={{ src: "/fotos/hero.webp", alt: `${NOMBRE}, psicóloga, sonriendo en un sillón de su consulta` }}
      // La cara que aparece dentro del texto de "Sobre mí" (recortada de la foto del hero).
      team={[{ name: NOMBRE, photo: "/fotos/hero.webp", crop: "34% 7%", zoom: "400% auto" }]}
      links={[
        { label: "Sobre mí", href: "#about" },
        { label: "Terapias", href: "#services" },
        { label: "Primera sesión", href: "#primera-sesion" },
        { label: "Tarifas", href: "#pricing" },
        { label: "Preguntas", href: "#faq" },
      ]}
      status="Psicóloga colegiada · Presencial y online"
      hero={{
        title: `Soy ${NOMBRE},\npsicóloga en ${CIUDAD}`,
        text: "Si has llegado hasta aquí, ya has dado un primer paso, y no es poco. Aquí puedes ir a tu ritmo: sin prisas, sin juicios y con alguien que te escucha de verdad.",
        trusted: "Trabajo con enfoques con respaldo científico",
        cue: "Desliza para conocerme",
      }}
      logos={[
        { name: "Terapia cognitivo-conductual", mark: "check", type: "plain" },
        { name: "EMDR", mark: "check", type: "plain" },
        { name: "Mindfulness", mark: "check", type: "plain" },
        { name: "Aceptación y compromiso (ACT)", mark: "check", type: "plain" },
      ]}
      manifesto={{
        kicker: "Sobre mí",
        text: "Soy psicóloga sanitaria y llevo doce años acompañando a personas adultas. [team] Te ayudo a entender lo que te pasa y a recuperar tu calma, paso a paso, a tu ritmo y sin juicios, en consulta o desde casa",
        image: { src: "/fotos/consulta.webp", alt: `${NOMBRE} en su consulta, sentada junto al sofá, con un cuaderno`, caption: `Mi consulta en ${CIUDAD}. Si lo prefieres, también nos vemos online.` },
      }}
      stats={null}
      services={{
        kicker: "Cómo te ayudo",
        title: "Lo que estás viviendo importa, y aquí tiene su lugar",
        text: `Mis sesiones pueden ser individuales o en pareja, presenciales en ${CIUDAD} u online desde cualquier lugar del mundo. Me adapto a ti y a tu momento.`,
        items: [
          { title: "Ansiedad y estrés", art: "brand", time: "8 a 12 sesiones", text: "Aprende a entender tu ansiedad, a reducir los ataques de pánico y a recuperar el control de tu día a día.", tags: ["Ataques de pánico", "Estrés laboral", "Insomnio", "Fobias"], photo: { src: "/fotos/ansiedad.webp", alt: "Mujer sentada en el sofá, con los ojos cerrados y una sonrisa tranquila, a la luz de la tarde" } },
          { title: "Autoestima y depresión", art: "product", time: "A tu ritmo", text: "Un espacio para reconectar contigo, cuestionar esa voz crítica y volver a disfrutar de lo que te importa.", tags: ["Bajo estado de ánimo", "Autocrítica", "Dependencia emocional", "Habilidades sociales"], photo: { src: "/fotos/autoestima.webp", alt: "Mujer sonriendo a su reflejo en un espejo de mano, al atardecer", position: "68% 40%" } },
          { title: "Terapia de pareja", art: "site", time: "6 a 10 sesiones", text: "Mejorad la comunicación, gestionad los conflictos y tomad decisiones con más claridad, juntos.", tags: ["Comunicación", "Celos", "Infidelidad", "Separación"], photo: { src: "/fotos/pareja.webp", alt: "Una pareja sentada en el sofá; él apoya su mano sobre la de ella", position: "55% 68%" } },
          { title: "Duelo y pérdidas", art: "code", time: "A tu ritmo", text: "Acompañamiento cercano para atravesar la pérdida de un ser querido, una ruptura o un cambio vital.", tags: ["Duelo", "Rupturas", "Cambios vitales", "Trauma"], photo: { src: "/fotos/duelo.webp", alt: "Una pareja mayor, de espaldas, abrazada frente al mar al atardecer", position: "48% 72%" } },
        ],
      }}
      work={null}
      process={{
        kicker: "Cómo trabajo",
        title: "¿Cómo vamos a trabajar juntos?",
        text: "La terapia se parece al crecimiento de un árbol: empieza con una semilla pequeña, echa raíces sin prisa y, poco a poco, se abre a la luz. Te muestro cómo será cada etapa para que sepas dónde estás y hacia dónde vamos.",
        steps: [
          { name: "Semilla", when: "Día 1", title: "Llamada gratuita", text: "En esta primera llamada puedes contarme, a tu manera, eso que te está haciendo sentir mal. Es un espacio tranquilo y seguro: lo que traigas será escuchado con respeto, sin juicios y sin compromiso." },
          { name: "Brote", when: "Sesiones 1 a 2", title: "Evaluación", text: "Escucho tu historia y tu momento actual con calma y sin prisas. Juntos ponemos nombre a lo que necesitas y marcamos los objetivos que te acerquen al alivio que buscas." },
          { name: "Rama", when: "Sesión 3 en adelante", title: "Intervención", text: "Trabajamos con técnicas con respaldo científico y pequeñas tareas entre sesiones, siempre a tu ritmo. Cada paso, por pequeño que parezca, nos acerca a tu objetivo." },
          { name: "Copa", when: "Al final", title: "Alta y seguimiento", text: "Cuando ya has recorrido gran parte del camino, espaciamos las sesiones. Consolidamos lo aprendido y te acompaño en el seguimiento para que esos cambios se queden contigo." },
        ],
      }}
      firstSession={{
        kicker: "Tu primera sesión",
        title: "¿Cómo será mi primera sesión?",
        text: "Sé que pedir cita cuesta. Por eso te cuento antes cómo será, para que llegues sabiendo qué esperar.",
        facts: ["Dura 50 minutos", "En la consulta o por videollamada", "Puedes cambiarla hasta 24 h antes"],
        photo: { src: "/fotos/primera-sesion.webp", alt: "La sala de la consulta: un sillón junto a la ventana, un sofá y una planta sobre la mesa, con luz de tarde" },
        moments: [
          { when: "Unos días antes", title: "Te llegará un correo de mi parte", text: "Con la dirección de la consulta o el enlace a la videollamada. Si tienes alguna duda o algo te inquieta, puedes responder a ese mismo correo y te contesto enseguida" },
          { when: "Al empezar", title: "Nos conocemos", text: "Te explico cómo será nuestro proceso juntos, cómo trabajo y resolvemos cualquier pregunta que tengas antes de empezar" },
          { when: "Durante la sesión", title: "Te escucho", text: "Mi prioridad es tu bienestar, así que no tienes que sentir ninguna presión. Puedes contarme lo que sientes tal y como te salga" },
          { when: "Al terminar", title: "Te cuento nuestros objetivos", text: "Te explico cómo podría ayudarte y qué trabajaríamos si decides continuar con la terapia. Y si no, nos quedamos con una conversación que te haya hecho bien" },
        ],
        note: {
          quote: "Lo único que necesitas traer a la consulta es la tranquilidad de saber que aquí nadie te va a juzgar",
          text: "Si prefieres hablar antes de la primera consulta, podemos tener una llamada de media hora totalmente gratuita",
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
        title: "¿Qué precio tienen las citas?",
        text: "Todo empieza con una llamada gratuita de media hora. Con el bono de 4 sesiones ahorras un 10%.",
        quarterlyNote: "-10%",
        plans: [
          { name: "Primera consulta", price: 50, unit: "/sesión", text: "La cita en la que nos conocemos y establecemos juntos nuestros objetivos", features: ["50 minutos", "Presencial u online", "Plan de trabajo por escrito", "Sin compromiso de continuidad"], cta: "Reservar" },
          { name: "Terapia individual", price: 60, quarterly: 54, unit: "/sesión", text: "La modalidad que eligen la mayoría de mis pacientes", features: ["Sesiones de 50 minutos", "Presencial u online", "Materiales entre sesiones", "Cambios de cita con 24 h"], cta: "Pide cita", featured: true, badge: "La más elegida" },
          { name: "Terapia de pareja", price: 80, quarterly: 72, unit: "/sesión", text: "Sesiones en pareja para sanar aquello que hoy os aleja y dificulta la relación", features: ["Sesiones de 75 minutos", "Presencial u online", "Sesiones individuales si hace falta", "Factura para tu seguro"], cta: "Consultar" },
        ],
      }}
      faq={{
        kicker: "Preguntas",
        title: "Lo que suelen preguntarme primero",
        text: "¿Te queda alguna duda? Escríbeme sin compromiso y te respondo en menos de 24 horas",
        items: [
          { q: "¿Cómo sé si necesito ir al psicólogo?", a: "No hace falta estar en tu peor momento para pedir ayuda. Si algo te preocupa, te quita el sueño o pesa en tu día a día, ya es motivo suficiente. En la llamada gratuita lo vemos juntos, sin compromiso" },
          { q: "¿La terapia online funciona igual?", a: "Sí, es igual de eficaz que la presencial, y puedes hacerla desde un lugar en el que te sientas a gusto. Solo necesitas un rato tranquilo y conexión a internet" },
          { q: "¿Cuántas sesiones voy a necesitar?", a: "Cada persona tiene su propio ritmo y aquí no hay prisa. Tras las primeras sesiones te doy una estimación orientativa y la revisamos juntos según cómo te vayas sintiendo" },
          { q: "¿Es confidencial?", a: "Sí, siempre. Lo que compartas conmigo se queda entre nosotros: estoy sujeta al secreto profesional y cuido tus datos con todo el respeto que merecen" },
          { q: "¿Trabajas con seguros médicos?", a: "Te doy factura de cada sesión para que puedas pedir el reembolso a tu aseguradora si tu póliza lo incluye. Si no lo tienes claro, lo miramos juntos" },
          { q: "¿Puedo cambiar o cancelar una cita?", a: "Claro, a veces la vida se complica. Avísame con 24 horas de antelación y buscamos otro momento, sin ningún coste" },
        ],
        image: { src: "/fotos/preguntas.webp", alt: `${NOMBRE} sonriendo en su consulta, con un cuaderno, junto al sofá y un portátil`, position: "30% 30%" },
      }}
      booking={{
        kicker: "Pide cita",
        title: "Cuando te sientas preparado, aquí estoy",
        text: "Déjame tus datos y te escribo en menos de 24 horas para buscar juntos un momento que te venga bien",
        // Cuando elijas servicio de envío (Formspree, Web3Forms, un Worker...),
        // conéctalo aquí. Mientras no exista, el envío se simula.
        // onSubmit: (data) => fetch("https://...", { method: "POST", body: JSON.stringify(data) }).then((r) => r.ok),
      }}
      cta={{
        title: "El primer paso es el más difícil. No tienes que darlo a solas",
        text: "Mi objetivo es que podamos hablar con calma de eso que te hace sentir mal. Escríbeme y te respondo en menos de 24 horas.",
        note: (
          <>
            ¿Estás en una situación de crisis ahora mismo? No esperes mi respuesta: llama al <a href="tel:112">112</a> o al{" "}
            <a href="tel:024">024</a>, la línea de atención a la conducta suicida (gratuita y 24 horas).
          </>
        ),
        button: "Pide tu primera cita",
        primary: { label: "Emergencias · 112", href: "tel:112" },
        image: { src: "/fotos/cierre.webp", alt: "Atardecer sobre el mar, con el sol en el horizonte" },
      }}
      footer={{
        city: CIUDAD,
        timeZone: "Europe/Madrid",
        credit: { text: "Desarrollado por", name: "María Franco", href: "https://mariafrancoviedo.com/" },
        newsletter: false,
        columns: [
          { title: "Consulta", links: [{ label: "Sobre mí", href: "#about" }, { label: "Terapias", href: "#services" }, { label: "Primera sesión", href: "#primera-sesion" }, { label: "Tarifas", href: "#pricing" }] },
          { title: "Información", links: [{ label: "Preguntas", href: "#faq" }, { label: "Pedir cita", href: "#cita" }, { label: "Aviso legal" }, { label: "Privacidad" }] },
          { title: "Sígueme", links: [{ label: "Instagram" }, { label: "LinkedIn" }, { label: "Doctoralia" }] },
        ],
      }}
    />
  )
}
