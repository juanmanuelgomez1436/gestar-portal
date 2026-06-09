import Navbar           from './components/Navbar'
import Hero             from './components/Hero'
import QueEsGestar      from './components/QueEsGestar'
import Problema         from './components/Problema'
import Componentes      from './components/Componentes'
import RutasFormativas  from './components/RutasFormativas'
import ValorPedagogico  from './components/ValorPedagogico'
import ValorInstitucional from './components/ValorInstitucional'
import AccesosRapidos   from './components/AccesosRapidos'
import Contacto         from './components/Contacto'
import Footer           from './components/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <QueEsGestar />
        <Problema />
        <Componentes />
        <RutasFormativas />
        <ValorPedagogico />
        <ValorInstitucional />
        <AccesosRapidos />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}
