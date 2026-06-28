const TamanoCard = ({
  tamano,
  seleccionarTamano
}) => {

  return (
    <div className="bg-white rounded-xl shadow-md p-5">

      <h3 className="text-xl font-bold mb-2">
        {tamano.nombre}
      </h3>

      <p className="text-gray-600 mb-3">
        {tamano.descripcion}
      </p>

      <p className="font-bold text-red-700 mb-4">
        Incremento: {tamano.incremento}%
      </p>

      <button
        onClick={() => seleccionarTamano(tamano)}
        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg w-full"
      >
        Elegir Tamaño
      </button>

    </div>
  )
}

export default TamanoCard