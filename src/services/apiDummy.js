//Creamos DummyJson ,importamos axios  con una instacia Base URL que trae los productos de la api
import axios from 'axios';

export const apiDummy = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 10000,
});