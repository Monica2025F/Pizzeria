const ResumenPedido = ({
  pizza,
  tamano,
  total
}) => {

  return (
    <div className="fixed bottom-0 left-0 w-full bg-gray-900 text-white p-5 shadow-2xl">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">

        <div>
          <h3 className="text-2xl font-bold mb-2">
            Resumen del Pedido
          </h3>

          <p>
            Pedido: Pizza {pizza.nombre}
          </p>

          <p>
            Tamaño: {tamano.nombre}
          </p>

          <p className="text-green-400 text-xl font-bold mt-2">
            Total a pagar: ${total}
          </p>
        </div>

        <button className="bg-green-600 hover:bg-green-700 px-6 py-3 rounded-xl font-bold">
          Confirmar Pedido
        </button>

      </div>
    </div>
  )
}

export default ResumenPedido