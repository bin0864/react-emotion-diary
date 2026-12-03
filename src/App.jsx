import { Routes, Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Home from './pages/Home'
import Edit from './pages/Edit'
import New from './pages/New'
import Notfound from './pages/Notfound'
import { createContext, useEffect, useReducer, useRef, useState } from 'react'
import './App.css'

export const DiaryStateContext = createContext()
export const DiaryDispatchContext = createContext()

const mockData = [
  {
    id: 1,
    createDate: new Date("2026-12-03").getTime(),
    emotionId: 1,
    content: '1번 일기 내용'
  },
  {
    id: 2,
    createDate: new Date("2026-12-01").getTime(),
    emotionId: 2,
    content: '2번 일기 내용'
  },
  {
    id: 3,
    createDate: new Date("2026-11-07").getTime(),
    emotionId: 3,
    content: '3번 일기 내용'
  },
]

const reducer = (state, action) => {
  switch (action.type) {
    case "INIT":
      return action.data

    case "CREATE":
      return [action.data, ...state]

    case "UPDATE":
      return state.map((item) =>
        String(item.id) === String(action.data.id)
          ? action.data
          : item
      )

    case "DELETE":
      return state.filter(
        (item) => String(item.id) !== String(action.data.id)
      )

    default:
      return state
  }
}

function App() {
  const [data, dispatch] = useReducer(reducer, [])
  const idRef = useRef(4)
  const [isDataLoaded, setIsDataLoaded] = useState(false)

  useEffect(() => {
    dispatch({
      type: "INIT",
      data: mockData
    })

    setIsDataLoaded(true)
  }, [])

  // 일기 생성
  const onCreate = (createDate, emotionId, content) => {
    dispatch({
      type: "CREATE",
      data: {
        id: idRef.current++,
        createDate,
        emotionId,
        content
      }
    })
  }

  // 일기 수정
  const onUpdate = (id, createDate, emotionId, content) => {
    dispatch({
      type: "UPDATE",
      data: {
        id,
        createDate,
        emotionId,
        content
      }
    })
  }

  // 일기 삭제
  const onDelete = (id) => {
    dispatch({
      type: "DELETE",
      data: {
        id
      }
    })
  }

  if (!isDataLoaded) {
    return <div>데이터를 불러오는 중입니다.</div>
  }

  return (
    <DiaryStateContext.Provider value={data}>
      <DiaryDispatchContext.Provider 
        value={{onCreate, onUpdate, onDelete}}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<New />} />
          <Route path="/edit/:id" element={<Edit />} />
          <Route path="/diary/:id" element={<Diary />} />
          <Route path="*" element={<Notfound />} />
        </Routes>
      </DiaryDispatchContext.Provider>
    </DiaryStateContext.Provider>
  )
}

export default App