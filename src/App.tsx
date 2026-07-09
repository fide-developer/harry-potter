import { BrowserRouter, Route, Routes } from 'react-router'
import { CharacterPage } from './pages/CharacterDictionaryPage'
import { ReactQueryWrapper } from './api/query-hooks/wrapper'
import CharacterDetailsPage from './pages/CharacterDetailsPage'

function App() {

  return (
    <ReactQueryWrapper>
       <BrowserRouter >
          <Routes>
            <Route path='/' element={<CharacterPage />} />
            <Route path=':characterId' element={<CharacterDetailsPage />}/>
          </Routes>
        </BrowserRouter>
    </ReactQueryWrapper>
  )
}

export default App
