import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'


    function App() {
        const [productos, setProductos] = useState([])
        const [loading, setLoading] = useState(true)
        const [error, setError] = useState(null)

        useEffect(() => {
            obtenerProductos()
        }, [])

        const obtenerProductos = async () => {
            try {
                setLoading(true)
                // URL de tu API Inventario.SI
                const response = await fetch('https://localhost:7142/api/products')

                if (!response.ok) {
                    throw new Error(`Error HTTP: ${response.status}`)
                }

                const data = await response.json()
                console.log('Productos obtenidos:', data)
                setProductos(data)
                setError(null)
            } catch (error) {
                console.error('Error al obtener los productos:', error)
                setError('No se pudieron cargar los productos. Asegúrate que la API esté corriendo.')
            } finally {
                setLoading(false)
            }
        }

        if (loading) {
            return <div className="loading"> Cargando productos...</div>
        }

        if (error) {
            return <div className="error">❌ {error}</div>
        }

        return (
            <div className="App">
                <h1> Inventario de Productos</h1>
                <p className="total">Total: {productos.length} productos</p>

                <table className="tabla-productos">
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Categoría</th>
                            <th>Precio</th>
                            <th>Stock</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.length === 0 ? (
                            <tr>
                                <td colSpan="5" className="no-data">
                                    No hay productos en el inventario
                                </td>
                            </tr>
                        ) : (
                            productos.map((producto) => (
                                <tr key={producto.id}>
                                    <td>{producto.id}</td>
                                    <td>{producto.nombre}</td>
                                    <td>{producto.categoria}</td>
                                    <td>${producto.precio.toFixed(2)}</td>
                                    <td className={producto.stock < 10 ? 'stock-bajo' : ''}>
                                        {producto.stock}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        )
    }

    export default App
