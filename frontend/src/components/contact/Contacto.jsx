import { useState } from "react";
import FadeInOnScroll from "../fadeinonscroll/FadeInOnScroll";
import image1 from "../../assets/contacto1.avif";
import {
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Phone,
} from "lucide-react";

function WhatsAppLogo({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967c-.273-.099-.471-.148-.67.15c-.197.297-.767.966-.94 1.164c-.173.199-.347.223-.644.075c-.297-.15-1.255-.463-2.39-1.475c-.883-.788-1.48-1.761-1.653-2.059c-.173-.297-.018-.458.13-.606c.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372c-.272.297-1.04 1.016-1.04 2.479c0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625c.712.227 1.36.195 1.871.118c.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214l-3.741.982l.998-3.648l-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884c2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413" />
    </svg>
  );
}

const PHONE_NUMBER = "+34711242379";

const contactInfo = [
  {
    icon: WhatsAppLogo,
    iconColor: "text-[#25D366]",
    title: "Teléfono / WhatsApp",
    value: "+34 711 24 23 79",
    href: "https://wa.me/34711242379",
  },
  {
    icon: Mail,
    title: "Email",
    value: "sandrafernandez.psico@gmail.com",
    href: "mailto:sandrafernandez.psico@gmail.com",
  },
  {
    icon: MapPin,
    title: "Dirección",
    value: "Paseo de la Estación, 23, entreplanta C, 23007 Jaén",
    href: "https://www.google.com/maps/search/?api=1&query=Paseo%20de%20la%20Estaci%C3%B3n%2023%2C%2023007%20Ja%C3%A9n%2C%20Espa%C3%B1a",
  },
  {
    icon: Clock,
    title: "Horario",
    value: "Lun–Vie: 09:00–20:00",
  },
];

const initialForm = { nombre: "", email: "", telefono: "", mensaje: "" };

export default function Contacto() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | success

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    const phoneWhatsapp = "34711242379";

    const textMessage = [
      `*Nombre:* ${form.nombre}`,
      form.email ? `*Email:* ${form.email}` : null,
      `*Teléfono:* ${form.telefono ? `+34 ${form.telefono}` : "No facilitado"}`,
      `*Mensaje:* ${form.mensaje}`,
    ]
      .filter(Boolean)
      .join("\n");

    const encodedMessage = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${phoneWhatsapp}?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank");

    setStatus("success");
    setForm(initialForm);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <img
          src={image1}
          alt="Consulta de psicología de Sandra Fernández en Jaén"
          className="absolute inset-0 w-full h-full object-cover"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 h-full flex items-center justify-center">
          <FadeInOnScroll>
            <div className="text-center text-white px-6 -translate-y-6 md:-translate-y-10">
              <p className="text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Hablemos
              </p>
              <h1 className="text-3xl md:text-5xl font-bold tracking-tight mt-2 drop-shadow-sm">
                Contacto
              </h1>
              <p className="text-sm md:text-lg mt-3 text-white/90 max-w-xl mx-auto leading-relaxed drop-shadow-sm">
                Estoy aquí para ayudarte a dar el siguiente paso
              </p>
            </div>
          </FadeInOnScroll>
        </div>
      </section>

      {/* Info + Formulario */}
      <section className="relative z-10 -mt-8 md:-mt-12 rounded-t-3xl bg-[#F6F8FF] pt-12 pb-20 md:pt-16 md:pb-28">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16">
            {/* Columna izquierda: datos de contacto */}
            <FadeInOnScroll>
              <div>
                <h2 className="text-3xl font-semibold text-gray-800 mb-6 font-serif">
                  Hablemos
                </h2>
                <p className="text-gray-600 leading-relaxed mb-10">
                  Si tienes cualquier duda o quieres concertar una primera
                  sesión, no dudes en escribirme. Estaré encantada de
                  ayudarte.
                </p>

                <div className="space-y-6">
                  {contactInfo.map((item, i) => {
                    const Icon = item.icon;
                    return (
                      <div key={i} className="flex items-start gap-4">
                        <div className="w-11 h-11 rounded-xl bg-[#3A3B70]/10 flex items-center justify-center flex-shrink-0">
                          <Icon
                            className={`w-5 h-5 ${item.iconColor || "text-[#3A3B70]"}`}
                          />
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">{item.title}</p>
                          {item.href ? (
                            <a
                              href={item.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-gray-800 font-medium hover:text-[#83A68E] transition-colors"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-gray-800 font-medium">
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </FadeInOnScroll>

            {/* Columna derecha: formulario */}
            <FadeInOnScroll>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <h3 className="text-2xl font-semibold text-gray-800 mb-6 font-serif">
                  Envíame un mensaje
                </h3>
                <p className="text-sm text-gray-600 -mt-3 mb-5">
                  Se abrirá WhatsApp para que revises y envíes el mensaje, o
                  puedes llamar directamente.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Nombre
                      </label>
                      <input
                        name="nombre"
                        value={form.nombre}
                        onChange={handleChange}
                        required
                        type="text"
                        placeholder="Tu nombre"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#3A3B70]/80 focus:ring-2 focus:ring-[#3A3B70]/10 outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Email (opcional)
                      </label>
                      <input
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        type="email"
                        placeholder="tu@email.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#3A3B70]/80 focus:ring-2 focus:ring-[#3A3B70]/10 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Teléfono
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none gap-1.5">
                        <span className="text-base">🇪🇸</span>
                        <span className="text-gray-400 font-medium text-sm">
                          +34
                        </span>
                      </div>
                      <input
                        name="telefono"
                        value={form.telefono}
                        onChange={handleChange}
                        type="tel"
                        placeholder="600 000 000"
                        className="w-full pl-[5.5rem] pr-4 py-3 rounded-xl border border-gray-200 focus:border-[#3A3B70]/80 focus:ring-2 focus:ring-[#3A3B70]/10 outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Mensaje
                    </label>
                    <textarea
                      name="mensaje"
                      value={form.mensaje}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Cuéntame en qué puedo ayudarte..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#3A3B70]/80 focus:ring-2 focus:ring-[#3A3B70]/10 outline-none transition resize-none"
                    />
                  </div>

                  <div className="space-y-3">
                    <button
                      type="submit"
                      className="
                        w-full inline-flex items-center justify-center gap-2
                        px-8 py-4 rounded-xl
                        bg-[#3A3B70]/80 text-white font-semibold
                        hover:bg-[#3A3B70] transition-colors
                        cursor-pointer
                      "
                    >
                      Enviar por WhatsApp
                      <Send className="w-4 h-4" />
                    </button>

                    <a
                      href={`tel:${PHONE_NUMBER}`}
                      className="
                        w-full inline-flex items-center justify-center gap-2
                        px-8 py-4 rounded-xl
                        border-2 border-[#3A3B70] text-[#3A3B70] font-semibold
                        hover:bg-[#3A3B70] hover:text-white transition-colors
                      "
                    >
                      <Phone className="w-4 h-4" />
                      Llamar por teléfono
                    </a>
                  </div>

                  {status === "success" && (
                    <div className="flex items-center gap-2 text-green-600 bg-green-50 px-4 py-3 rounded-xl">
                      <CheckCircle className="w-5 h-5" />
                      Redirigiendo a WhatsApp...
                    </div>
                  )}
                </form>
              </div>
            </FadeInOnScroll>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="w-full h-80 md:h-96">
        <iframe
          title="Ubicación"
          src="https://www.google.com/maps?q=Paseo%20de%20la%20Estaci%C3%B3n%2023%2C%2023007%20Ja%C3%A9n%2C%20Espa%C3%B1a&z=17&output=embed"
          className="w-full h-full"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}