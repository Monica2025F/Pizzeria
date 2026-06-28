
import { useState } from "react"

import Header from "./components/Header"
import Footer from "./components/Footer"
import CatalogoPizzas from "./components/CatalogoPizzas"
import DetallePizza from "./components/DetallePizza"
import ResumenPedido from "./components/ResumenPedido"

import pizzasData from "./data/pizzas.json"
import tamanosData from "./data/tamanos.json"

function App() {

  // ESTADOS
  const [pizzaSeleccionada, setPizzaSeleccionada] = useState(null)

  const [tamanoSeleccionado, setTamanoSeleccionado] = useState(null)

  // SELECCIONA PIZZA
  const seleccionarPizza = (pizza) => {
    setPizzaSeleccionada(pizza)

    // Reinicia tamaño
    setTamanoSeleccionado(null)
  }

  // SELECCIONA TAMAÑO
  const seleccionarTamano = (tamano) => {
    setTamanoSeleccionado(tamano)
  }

  // CRUCE DE DATOS
  const datosTamano = tamanosData.opcionesTamano.find(
    (item) => item.pizzaId === pizzaSeleccionada?.id
  )

  // ARRAY FINAL
  const tamanos = datosTamano?.tamanos || []

  // CÁLCULO DEL PRECIO FINAL
  const total =
    pizzaSeleccionada && tamanoSeleccionado
      ? pizzaSeleccionada.precioBase +
        (
          pizzaSeleccionada.precioBase *
          tamanoSeleccionado.incremento
        ) / 100
      : 0

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">

      <Header />

      <main className="max-w-6xl mx-auto p-6 flex-1 w-full">

        {/* RENDERIZADO CONDICIONAL */}

        {!pizzaSeleccionada ? (

          <CatalogoPizzas
            pizzas={pizzasData.pizzas}
            seleccionarPizza={seleccionarPizza}
          />

        ) : (

          <DetallePizza
            pizza={pizzaSeleccionada}
            tamanos={tamanos}
            seleccionarTamano={seleccionarTamano}
          />

        )}

      </main>

      {/* RESUMEN CONDICIONAL */}

      {tamanoSeleccionado && (
        <ResumenPedido
          pizza={pizzaSeleccionada}
          tamano={tamanoSeleccionado}
          total={total}
        />
      )}

      <Footer />

    </div>
  )
}

export default App