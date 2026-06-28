//aca es donde hago el cruce de datos
import TamanoCard from "./TamanoCard"

const DetallePizza = ({
  pizza,
  tamanos,
  seleccionarTamano
}) => {

  return (
    <section className="bg-white rounded-2xl shadow-xl overflow-hidden">

      <img
        src={pizza.imagen}
        alt={pizza.nombre}
        className="w-full h-96 object-cover"
      />

      <div className="p-8">

        <h2 className="text-4xl font-bold mb-4">
          {pizza.nombre}
        </h2>

        <p className="text-gray-700 mb-6">
          {pizza.ingredientes}
        </p>

        <p className="text-2xl font-bold text-red-700 mb-8">
          Precio Base: ${pizza.precioBase}
        </p>

        <div className="grid md:grid-cols-3 gap-5">

          {tamanos.map((tamano) => (
            <TamanoCard
              key={tamano.id}
              tamano={tamano}
              seleccionarTamano={seleccionarTamano}
            />
          ))}

        </div>

      </div>
    </section>
  )
}

export default DetallePizza