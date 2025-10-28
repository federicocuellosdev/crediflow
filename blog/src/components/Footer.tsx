import footerBackground from '../assets/ad19a25c4dfb30481f1d5866ab3c599a3d43c88a.png';

export function Footer() {
  return (
    <footer 
      className="py-16 px-4 text-white bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${footerBackground})`
      }}
    >
      <div className="max-w-7xl mx-auto">
        {/* CTA Section */}
        <div className="text-center mb-16">
          <h2 className="mb-4">
            ¿Listo para dar el siguiente paso con Flowy?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Convierte tus sueños emprendedores en realidad con nuestros microcréditos diseñados para ti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-[#8417F1] hover:bg-[#6A12C9] text-white px-8 py-3 rounded-lg transition-colors">
              Pide tu primer préstamo
            </button>
            <button className="bg-[#8417F1] hover:bg-[#6A12C9] text-white px-8 py-3 rounded-lg transition-colors border border-[#8417F1]">
              Habla con Flowy
            </button>
          </div>
        </div>

        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-6">
          {/* Left - Address */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
              <span className="text-2xl">📍</span>
              <span className="text-white">Calle Valentín sanz, 23</span>
            </div>
            <div className="text-white/80 text-sm">AGILCRED FINANCIAL, S.L.</div>
          </div>

          {/* Center - Social & Copyright */}
          <div className="text-center">
            <div className="flex justify-center gap-4 mb-3">
              <button className="w-10 h-10 bg-white/20 hover:bg-[#8417F1] transition-colors rounded-full flex items-center justify-center">
                <span className="text-white">▶</span>
              </button>
              <button className="w-10 h-10 bg-white/20 hover:bg-[#8417F1] transition-colors rounded-full flex items-center justify-center">
                <span className="text-white font-bold">𝕏</span>
              </button>
              <button className="w-10 h-10 bg-white/20 hover:bg-[#8417F1] transition-colors rounded-full flex items-center justify-center">
                <span className="text-white font-bold">f</span>
              </button>
            </div>
            <div className="text-white/80 text-sm">Copyright crediflow</div>
          </div>

          {/* Right - Phone */}
          <div className="text-center md:text-right">
            <div className="flex items-center justify-center md:justify-end gap-2">
              <span className="text-2xl">📞</span>
              <span className="text-white">+34 670 90 90 86</span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="border-white/30 my-8" />

        {/* Columns Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Help Column */}
          <div>
            <h4 className="text-white mb-4">¿Necesitas ayuda?</h4>
            <div className="space-y-2">
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                ¿Dudas? ¡Hablemos!
              </a>
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Cómo funciona.
              </a>
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Preguntas Frecuentes.
              </a>
            </div>
            <div className="mt-6 text-[#FFB400] text-lg font-medium">Crediflow</div>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-white mb-4">Empresa</h4>
            <div className="space-y-2">
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Simulador de préstamos.
              </a>
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Acceso miembros.
              </a>
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Canal de denuncias.
              </a>
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Formulario de desistimiento
              </a>
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Contacto.
              </a>
            </div>
          </div>

          {/* Terms Column */}
          <div>
            <h4 className="text-white mb-4">Términos y condiciones</h4>
            <div className="space-y-2">
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Términos y condiciones.
              </a>
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Política de privacidad.
              </a>
              <a href="#" className="block text-white/80 hover:text-[#FFB400] transition-colors text-sm">
                Política de cookies.
              </a>
            </div>
          </div>
        </div>

        {/* Color Bar */}
        <div className="h-1 bg-gradient-to-r from-[#6E2CB2] via-[#2EC9C3] to-[#FFB400] rounded-full mb-6"></div>

        {/* Legal Text */}
        <p className="text-white/70 text-xs leading-relaxed">
          Prestamista: AGILCRED FINANCIAL, S.L, sociedad de nacionalidad española, domiciliada en Calle Valentín sanz, 23 – PISO 2, Santa cruz de Tenerife, 38002, Tenerife, con Número de Identificación Fiscal (N.I.F.) B56505050. Su actividad no está sometida a la regulación y supervisión del Banco de España.
        </p>
      </div>
    </footer>
  );
}