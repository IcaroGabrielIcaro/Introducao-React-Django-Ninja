import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Inicio from './componentes/conceitos/01-inicio'
import JsParaHtml from './componentes/conceitos/02-js-para-html'
import MudancaEstado from './componentes/conceitos/03-mudanca-estado'
import Principal from './paginas/Principal'
import PaginaTarefa from './paginas/PaginaTarefa'
import './index.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Para controlar a parte de rotas vai ser necessário instalar a biblioteca react-router-dom
// as rotas vao ser criadas por meio da funcao createBrowserRouter
// que espera uma lista de objetos que vao ter a url e o que vai ser renderizado
const rotas = createBrowserRouter([
  {
    path: "/",
    element: <div>Url padrão</div>
  },
  {
    path: "/principal",
    element: <Principal />
  },
  {
    path: "/tarefa",
    element: <PaginaTarefa />
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Principal /> */}

    {/* Agora eu estou usando rotas, entao eu tenho que colocar o RouterProvider passando as rotas */}
    <RouterProvider router={ rotas }/>
  </StrictMode>,
)
