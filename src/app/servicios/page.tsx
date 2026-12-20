import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicios y Precios",
  description: "Faciales, masajes y tratamientos corporales en Monterrey. Détox facial, masaje aromaterapéutico, drenaje linfático y más. Precios desde $200.",
  keywords: [
    "servicios spa Monterrey",
    "precios spa Monterrey",
    "facial Monterrey precio",
    "limpieza facial profunda Monterrey",
    "facial hidratante Monterrey",
    "beauty lift facial Monterrey",
    "détox facial Monterrey",
    "masaje Monterrey precio",
    "masaje relajante Monterrey",
    "masaje aromaterapéutico Monterrey",
    "masaje de espalda Monterrey",
    "drenaje linfático Monterrey",
    "contorno corporal Monterrey",
    "paquete spa Monterrey",
  ],
  alternates: { canonical: "https://eloher.com.mx/servicios" },
  openGraph: {
    title: "Servicios y Precios — EloHer Spa Monterrey",
    description: "Faciales, masajes y tratamientos corporales en Monterrey. Precios desde $200.",
    url: "https://eloher.com.mx/servicios",
  },
};

/* ── Datos reales del menú EloHer ── */
const categories = [
  {
    id: "faciales",
    label: "Faciales",
    title: "Faciales",
    intro:
      "Tratamientos para cada tipo de piel, desde una limpieza profunda hasta rituales de hidratación, para una piel que se siente luminosa e hidratada.",
    services: [
      {
        name: "Détox Facial",
        desc: "Limpieza profunda para una piel que se siente fresca y luminosa.",
        duration: "50 min",
        price: "$420",
        tag: null,
      },
      {
        name: "Hidratación Profunda",
        desc: "Hidratación intensa para un rostro que se siente suave y cómodo.",
        duration: "70 min",
        price: "$490",
        tag: null,
      },
      {
        name: "Vitamínico",
        desc: "Revitaliza tu piel proporcionando una dosis concentrada de nutrientes, brindando un extra de hidratación y luminosidad.",
        duration: "30 min",
        price: "$350",
        tag: null,
      },
      {
        name: "Beauty Lift",
        desc: "Combina el masaje japonés Kobido con radiofrecuencia para una piel que se siente más firme y un rostro con aspecto descansado.",
        duration: "80 min",
        price: "$650",
        tag: "Premium",
      },
    ],
  },
  {
    id: "masajes",
    label: "Masajes",
    title: "Masajes",
    intro:
      "Cada masaje está cuidadosamente diseñado para liberar tensiones y llevarte a un estado de relajación profunda.",
    services: [
      {
        name: "Masaje Aromaterapéutico",
        desc: "Combina técnicas de masaje con los beneficios de la aromaterapia, creando una sinfonía de relajación y equilibrio.",
        duration: "50 min",
        price: "$450",
        tag: "Presión media",
      },
      {
        name: "Masaje Aroma Profundo",
        desc: "Diseñado para liberar tensiones acumuladas con técnica de presión profunda.",
        duration: "50 min",
        price: "$500",
        tag: "Presión profunda",
      },
      {
        name: "Drenaje Linfático",
        desc: "Promueve una sensación de ligereza en todo el cuerpo.",
        duration: "60 min",
        price: "$480",
        tag: "Presión suave",
      },
      {
        name: "Masaje de Espalda",
        desc: "Sesión enfocada en la zona de espalda para aliviar contracturas y tensión acumulada.",
        duration: "25 min",
        price: "$200",
        tag: null,
      },
    ],
  },
  {
    id: "corporales",
    label: "Tratamientos Corporales",
    title: "Tratamientos Corporales",
    intro:
      "Protocolos de aparatología por sesiones, enfocados en firmeza y contorno.",
    services: [
      {
        name: "Contorno Facial Perfecto",
        desc: "Enfocado en mejorar la silueta de tu rostro, logrando un contorno facial armonioso que resalta tu belleza única.",
        duration: "5 sesiones",
        price: "$1,250",
        tag: "Paquete",
      },
      {
        name: "Reductivo Abdomen y Laterales",
        desc: "Protocolo de 6 sesiones de aparatología para abdomen y laterales, enfocado en firmeza y contorno.",
        duration: "6 sesiones",
        price: "$2,100",
        tag: "Paquete",
      },
      {
        name: "Sesión de Aparatología",
        desc: "Sesión individual de aparatología para trabajar la zona que más necesites.",
        duration: "1 sesión",
        price: "$450",
        tag: null,
      },
    ],
  },
];

/* Isotipo pequeño para decoración */
function LotusSmall() {
  const hM = "M 0 0 C -4 -7, -6 -18, 0 -32 C 6 -18, 4 -7, 0 0 Z";
  const hS = "M 0 0 C -3 -5, -5 -14, 0 -25 C 5 -14, 3 -5, 0 0 Z";
  const hXS = "M 0 0 C -2.5 -4, -4 -10, 0 -18 C 4 -10, 2.5 -4, 0 0 Z";
  return (
    <svg width="22" height="22" viewBox="70 100 330 320" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M 368 201 A 152 152 0 1 1 317 141" stroke="#D4A65F" strokeWidth="6" strokeLinecap="round"/>
      <path d="M 243 212 C 276 182, 310 157, 342 138" stroke="#A5AD98" strokeWidth="6" strokeLinecap="round"/>
      <path d={hM} transform="translate(263 195) rotate(-62)" fill="#A5AD98"/>
      <path d={hM} transform="translate(263 195) rotate(25)" fill="#A5AD98"/>
      <path d={hS} transform="translate(293 170) rotate(-60)" fill="#A5AD98"/>
      <path d={hS} transform="translate(293 170) rotate(28)" fill="#A5AD98"/>
      <path d={hXS} transform="translate(320 152) rotate(-58)" fill="#A5AD98"/>
      <path d={hXS} transform="translate(320 152) rotate(30)" fill="#A5AD98"/>
      <ellipse cx="218" cy="336" rx="78" ry="42" fill="#C0B298" fillOpacity="0.88"/>
      <ellipse cx="217" cy="326" rx="66" ry="20" fill="#E2D8C4" fillOpacity="0.28"/>
      <ellipse cx="218" cy="278" rx="54" ry="30" fill="#C0B298" fillOpacity="0.88"/>
      <ellipse cx="217" cy="269" rx="44" ry="14" fill="#E2D8C4" fillOpacity="0.28"/>
      <ellipse cx="217" cy="228" rx="32" ry="18" fill="#C0B298" fillOpacity="0.88"/>
      <ellipse cx="216" cy="220" rx="26" ry="9" fill="#E2D8C4" fillOpacity="0.28"/>
      <path d="M 140 382 C 188 360, 255 360, 303 382" stroke="#A5AD98" strokeWidth="9" strokeLinecap="round"/>
    </svg>
  );
}

export default function ServiciosPage() {
  return (
    <>
      {/* ── Header ── */}
      <section
        className="py-24 px-6 text-center"
        style={{ background: "linear-gradient(160deg, #2e3928 0%, #3D4A35 100%)" }}
      >
        <p
          className="text-[10px] tracking-[0.5em] uppercase text-gold mb-4"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Menú de tratamientos
        </p>
        <h1
          className="text-5xl md:text-7xl text-white mb-4"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 300 }}
        >
          Nuestros Servicios
        </h1>
        <div className="flex items-center gap-3 justify-center mb-6">
          <div className="h-px w-10 bg-gold/40" />
          <div className="w-1 h-1 rounded-full bg-gold" />
          <div className="h-px w-10 bg-gold/40" />
        </div>
        <p
          className="text-white/65 text-sm max-w-xl mx-auto"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Cada tratamiento en EloHer está diseñado para ser una experiencia única.
          Elige el que más te llame y déjate cuidar.
        </p>
      </section>

      {/* ── Sticky category nav ── */}
      <nav
        className="sticky top-16 md:top-20 z-40 bg-warm-white/95 backdrop-blur-sm border-b border-sage/20 py-3 px-6"
      >
        <div className="max-w-5xl mx-auto flex flex-wrap justify-center gap-3">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="px-5 py-1.5 text-[10px] tracking-[0.2em] uppercase rounded-full border border-olive/25 text-olive/65 hover:bg-olive hover:text-white hover:border-olive transition-all duration-200"
              style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
            >
              {cat.label}
            </a>
          ))}
        </div>
      </nav>

      {/* ── Categorías ── */}
      <div>
        {categories.map((cat, idx) => (
          <section
            key={cat.id}
            id={cat.id}
            className={`py-20 px-6 scroll-mt-32 ${idx % 2 === 0 ? "bg-warm-white" : "bg-beige"}`}
          >
            <div className="max-w-5xl mx-auto">
              {/* Encabezado de categoría */}
              <div className="mb-12 text-center md:text-left">
                <div className="flex items-center gap-3 justify-center md:justify-start mb-3">
                  <LotusSmall />
                  <p
                    className="text-[11px] tracking-[0.4em] uppercase text-gold-deep"
                    style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                  >
                    {cat.label}
                  </p>
                </div>
                <h2
                  className="text-4xl md:text-5xl text-olive mb-4"
                  style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 400 }}
                >
                  {cat.title}
                </h2>
                <div className="h-px w-12 bg-gold mb-5 mx-auto md:mx-0" />
                <p
                  className="text-sm text-taupe leading-relaxed max-w-xl"
                  style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                >
                  {cat.intro}
                </p>
              </div>

              {/* Grid de servicios */}
              <div className={`grid gap-5 ${cat.services.length === 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"}`}>
                {cat.services.map((svc) => (
                  <div
                    key={svc.name}
                    className="bg-white p-6 flex flex-col gap-3 border-t-2 border-sage/30 hover:border-gold transition-all duration-300 hover:shadow-md hover:-translate-y-1"
                  >
                    {/* Etiqueta en su propio renglón; si alguna tarjeta de la categoría lleva, desde sm se reserva el renglón en todas para que los nombres queden alineados en la fila */}
                    {cat.services.some((s) => s.tag) && (
                      <div className={`h-6 items-start ${svc.tag ? "flex" : "hidden sm:flex"}`}>
                        {svc.tag && (
                          <span
                            className="px-2.5 py-1 bg-beige text-[9px] tracking-[0.15em] uppercase text-taupe rounded-full whitespace-nowrap"
                            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                          >
                            {svc.tag}
                          </span>
                        )}
                      </div>
                    )}

                    <h3
                      className="text-xl text-olive"
                      style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 500 }}
                    >
                      {svc.name}
                    </h3>

                    <p
                      className="text-sm text-taupe leading-relaxed flex-1"
                      style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                    >
                      {svc.desc}
                    </p>

                    <div className="flex items-center justify-between pt-3 border-t border-beige mt-auto">
                      <span
                        className="text-[10px] tracking-[0.1em] text-sage uppercase"
                        style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
                      >
                        ⏱ {svc.duration}
                      </span>
                      <span
                        className="text-lg font-semibold text-olive"
                        style={{ fontFamily: "var(--font-cormorant), Georgia, serif" }}
                      >
                        {svc.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </div>

      {/* ── CTA ── */}
      <section
        className="py-20 px-6 text-center"
        style={{ background: "linear-gradient(160deg, #2e3928 0%, #3D4A35 100%)" }}
      >
        <h2
          className="text-4xl md:text-5xl text-white italic mb-4"
          style={{ fontFamily: "var(--font-cormorant), Georgia, serif", fontWeight: 300 }}
        >
          ¿No sabes cuál elegir?
        </h2>
        <p
          className="text-white/60 text-sm mb-10 max-w-md mx-auto"
          style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
        >
          Contáctanos y te ayudamos a encontrar el tratamiento perfecto para ti.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/528180824126"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-8 py-3.5 bg-gold text-olive font-medium text-[11px] tracking-[0.2em] uppercase rounded-full hover:bg-gold-dark hover:text-white transition-colors duration-300"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            💬 Escribir por WhatsApp
          </a>
          <Link
            href="/contacto"
            className="px-8 py-3.5 border border-white/40 text-white text-[11px] tracking-[0.2em] uppercase rounded-full hover:bg-white/10 transition-colors duration-300"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            Enviar Mensaje
          </Link>
        </div>
      </section>
    </>
  );
}
