import { BrowserRouter, Route, Routes } from 'react-router'
import { CharacterPage } from './pages/CharacterDictionaryPage'
import { ReactQueryWrapper } from './api/query-hooks/wrapper'
import CharacterDetailsPage from './pages/CharacterDetailsPage'
import DetailsPageLayout from './layout/DetailsPage'

function App() {

  return (
    <ReactQueryWrapper>
       <BrowserRouter >
          <Routes>
            <Route path='/' element={<CharacterPage />} />
            <Route element={<DetailsPageLayout />}>
              <Route path=':characterId' element={<CharacterDetailsPage />}/>
            </Route>
          </Routes>
        </BrowserRouter>
    </ReactQueryWrapper>
  )
}

export default App
