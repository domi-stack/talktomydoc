# 📄 TalkToMyDoc

<p align="center">
  <img src="https://img.shields.io/badge/versión-0.1.0-blue?style=for-the-badge" />
  <img src="https://img.shields.io/badge/licencia-MIT-green?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/Claude-API-orange?style=for-the-badge" />
</p>

<p align="center">
  <b>Sube cualquier documento y hazle preguntas en lenguaje normal.</b><br/>
  Contratos, facturas, manuales, informes — entiéndelos en segundos.
</p>

---

```
📄 contrato_alquiler.pdf subido ✓

Tú:       ¿Cuándo termina el contrato?
Doc:      El contrato finaliza el 31 de diciembre de 2026,
          con posibilidad de prórroga automática de un año
          si ninguna parte notifica lo contrario con 30 días
          de antelación (cláusula 4.2).

Tú:       ¿Quién paga las reparaciones?
Doc:      Según la cláusula 7.1, las reparaciones de menos
          de 150€ corren a cargo del inquilino. Las de mayor
          importe son responsabilidad del propietario.
```

---

## ¿Para qué sirve?

Todo el mundo recibe documentos que no entiende — contratos de alquiler, escrituras, facturas médicas, manuales técnicos, informes legales. **TalkToMyDoc** te permite subirlos y hacerles preguntas como si le hablaras a una persona.

Sin tecnicismos. Sin perder el hilo. La IA lee el documento por ti y te responde con contexto.

---

## ✨ Funcionalidades

- 📎 **Sube PDFs** — arrastra o selecciona cualquier documento
- 💬 **Chat natural** — haz preguntas como si le hablaras a alguien
- 📍 **Citas con página** — cada respuesta indica en qué parte del doc se basa
- 🔒 **Privado** — los documentos no se guardan en ningún servidor
- 🌍 **Multiidioma** — pregunta en español aunque el doc esté en inglés
- ⚡ **Respuestas en streaming** — ve la respuesta aparecer en tiempo real

---

## 🛠️ Stack técnico

| Capa | Tecnología |
|------|-----------|
| Frontend | Next.js 15 + TypeScript |
| Estilos | Tailwind CSS |
| IA | Claude API (Anthropic) |
| PDF parsing | pdf-parse |
| Deploy | Vercel |

---

## 🚀 Instalación local

### Requisitos

- Node.js 18+
- Clave de API de [Anthropic](https://console.anthropic.com) (gratis para empezar)

### Pasos

```bash
# 1. Clona el repo
git clone https://github.com/domi-stack/talktomydoc
cd talktomydoc

# 2. Instala dependencias
npm install

# 3. Copia las variables de entorno
cp .env.example .env.local

# 4. Añade tu clave de Anthropic en .env.local

# 5. Arranca
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) y listo.

### Variables de entorno

```env
ANTHROPIC_API_KEY=sk-ant-...
```

---

## 📁 Estructura del proyecto

```
talktomydoc/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Landing page
│   │   ├── subir/
│   │   │   └── page.tsx          # Subir documento
│   │   ├── chat/
│   │   │   └── page.tsx          # Interfaz de chat
│   │   └── api/
│   │       └── chat/
│   │           └── route.ts      # API route con Claude
│   ├── components/
│   │   ├── SubirDocumento.tsx
│   │   ├── ChatMensaje.tsx
│   │   └── BotonSubir.tsx
│   └── lib/
│       ├── pdf.ts                # Extracción de texto de PDFs
│       └── claude.ts             # Cliente de Claude
├── .env.example
├── .github/workflows/ci.yml
└── README.md
```

---

## 🗺️ Roadmap

- [ ] Soporte para Word (.docx) y Excel (.xlsx)
- [ ] Historial de conversaciones
- [ ] Subrayar fragmentos relevantes en el PDF
- [ ] Modo comparar dos documentos
- [ ] Exportar resumen de la conversación

---

## 🤝 Contribuir

```bash
git clone https://github.com/domi-stack/talktomydoc
cd talktomydoc
npm install
npm run dev
```

Lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir un PR.

---

## ⚠️ Privacidad

Los documentos se procesan en memoria y **nunca se almacenan** en ningún servidor. El texto extraído se envía a la API de Anthropic para generar respuestas, sujeto a su [política de privacidad](https://www.anthropic.com/privacy).

---

## 📄 Licencia

MIT © [domi-stack](https://github.com/domi-stack)
