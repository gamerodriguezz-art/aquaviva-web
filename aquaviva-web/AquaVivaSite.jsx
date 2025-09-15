import React from 'react'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone } from 'lucide-react'

export default function AquaVivaSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-sky-50 text-slate-800">
      <header className="backdrop-blur-sm sticky top-0 z-40 bg-white/60 shadow-sm">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-400 to-sky-500 flex items-center justify-center text-white font-bold">AV</div>
            <div>
              <h1 className="text-lg font-semibold">AquaViva</h1>
              <p className="text-xs text-slate-600 -mt-1">Agua inteligente, segura y sostenible</p>
            </div>
          </div>

          <div className="hidden md:flex gap-6 items-center text-sm">
            <a href="#home" className="hover:underline">Inicio</a>
            <a href="#about" className="hover:underline">Nosotros</a>
            <a href="#services" className="hover:underline">Servicios</a>
            <a href="#tech" className="hover:underline">Tecnología</a>
            <a href="#sustainability" className="hover:underline">Sostenibilidad</a>
            <a href="#contact" className="px-3 py-2 rounded-md bg-sky-600 text-white">Contacto</a>
          </div>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-4xl font-bold">Bienvenido a AquaViva</h2>
        <p className="mt-3">Distribución de agua potable con monitoreo en tiempo real.</p>
        <section id="contact" className="mt-10 bg-white p-6 rounded-2xl shadow-sm">
          <h3 className="text-2xl font-bold">Contacto</h3>
          <p className="mt-2 text-slate-700">Sede: Bucaramanga, Santander — AquaViva S.A.S.</p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <form className="p-4 border rounded-lg flex flex-col gap-3">
              <input className="p-3 rounded-md border" placeholder="Nombre" />
              <input className="p-3 rounded-md border" placeholder="Correo" />
              <textarea className="p-3 rounded-md border" rows={4} placeholder="Mensaje"></textarea>
              <button type="button" className="mt-2 px-4 py-2 rounded-md bg-sky-600 text-white">Enviar</button>
            </form>

            <div className="p-4 rounded-lg border flex flex-col gap-4 justify-center">
              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <div>
                  <div className="text-sm font-semibold">Dirección</div>
                  <div className="text-xs text-slate-600">Bucaramanga, Santander, Colombia</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} />
                <div>
                  <div className="text-sm font-semibold">Teléfono</div>
                  <div className="text-xs text-slate-600">+57 300 000 0000</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <div>
                  <div className="text-sm font-semibold">Email</div>
                  <div className="text-xs text-slate-600">contacto@aquaviva.co</div>
                </div>
              </div>
            </div>
          </div>

        </section>
      </main>
    </div>
  )
}