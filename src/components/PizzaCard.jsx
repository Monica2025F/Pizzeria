const PizzaCard = ({ pizza, seleccionarPizza }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:scale-105 transition">

      <img
        src={pizza.imagen}
        alt={pizza.nombre}
        className="w-full h-56 object-cover"
      />

      <div className="p-5">

        <h2 className="text-2xl font-bold mb-3">
          {pizza.nombre}
        </h2>

        <p className="text-gray-600 mb-4">
          {pizza.ingredientes}
        </p>

        <p className="text-red-700 font-bold text-xl mb-4">
          ${pizza.precioBase}
        </p>

        <button
          onClick={() => seleccionarPizza(pizza)}
          className="w-full bg-red-700 hover:bg-red-800 text-white py-2 rounded-lg"
        >
          Seleccionar
        </button>

      </div>
    </div>
  )
}

export default PizzaCard