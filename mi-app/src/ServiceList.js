import React, {useState} from 'react';
import services from './data/servicios.json';

function ServiceList() {
    const [categories, setCategories] = useState ('Todos');
    
    // eslint-disable-next-line no-lone-blocks
    {/* basicamente si la categoria es todos, muestra todo, sino filtra por categoria */}
    const ServiciosFiltrados = categories === 'Todos'
    ? services
    : services.filter(item => item.categories === categories);

    return (
        <div>
            <h2>services</h2>
            {/*filtrar por categorias*/}
             <div>
                <button onClick={() => setCategories('Todos')}>Todos</button>
                <button onClick={() => setCategories('Shopping')}>Categoría 1</button>
                <button onClick={() => setCategories('Comidas')}>Categoría 2</button>
             </div>

             {/*lista de servicios*/}
             <ul>
                {ServiciosFiltrados.map(item => (
                    <li key={item.id}>
                        <strong>{item.nombre}</strong> - {item.categories}
                    </li>
                ))}
             </ul>
                   </div>
    );

}
export default ServiceList;