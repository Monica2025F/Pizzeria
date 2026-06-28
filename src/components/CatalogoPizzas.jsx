import PizzaCard from "./PizzaCard"

const CatalogoPizzas = ({ pizzas, seleccionarPizza }) => {
  return (
    <section className="grid md:grid-cols-3 gap-6">

      {pizzas.map((pizza) => (
        <PizzaCard
          key={pizza.id}
          pizza={pizza}
          seleccionarPizza={seleccionarPizza}
        />
      ))}

    </section>
  )
}

export default CatalogoPizzas