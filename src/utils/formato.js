//Creamos un formateador de precios para mostrar los precios en formato de moneda
const formateador = new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'USD' });

export const formatearPrecio = (valor) => formateador.format(valor);