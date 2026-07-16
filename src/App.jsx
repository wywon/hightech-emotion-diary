import './App.css';
import { getEmotionImgById } from './components/util';
import { Route, Routes, Link } from 'react-router-dom'
import { mockData } from './components/mockData.js';
import Home from './components/Home';
import Edit from './components/Edit';
import New from './components/New';
import Diary from './components/Diary';
import Graph from './components/Graph';
import React, { useReducer, useRef, useEffect, useState } from 'react';



const reducer = (state, action) => {
  switch (action.type) {
    case "CREATE": { 
      const newData = [action.data, ...state];
      localStorage.setItem("diary", JSON.stringify(newData));
      return newData;
    }
    case "UPDATE": {
      const newData = state.map((it)=>
        it.id === action.data.id ? {...action.data} : it ); // 수정하려는 id가 같은 행을 찾아서 새로운 데이터로 업데이트 : 원래 데이터를 반환
      localStorage.setItem("diary", JSON.stringify(newData));
      return newData;
    }
    
    case "DELETE": { 
      const newData = state.filter((it)=> it.id !== action.targetId);
      localStorage.setItem("diary", JSON.stringify(newData));
      return newData;
    }
    case "INIT" :  {
      const initData = JSON.parse(localStorage.getItem("diary"))
      if(initData) return initData; //
      else return action.data; // 로컬스토리지에 데이터가 없으면 목데이터 출력
    }
    default:       return state;
  }

}

// 정적인 상태 : data (diary 데이터)
// createContext는 같이 합쳐서 하나로 사용해도 가능
export const DiaryStateContext = React.createContext();
// 동적인 상태 : CURD 기능 관련
export const DiaryDispatchContext = React.createContext();



const App = () => {
  // const mockData = [

  //   { id: 0, date: new Date().getTime()-1, content: "mock1", emotionId: 1 },
  //   { id: 1, date: new Date().getTime()-2, content: "mock2", emotionId: 2 },
  //   { id: 2, date: new Date().getTime()-3, content: "mock3", emotionId: 3 },
  //   { id: 3, date: new Date().getTime()-4, content: "mock4", emotionId: 4 },
  //   { id: 4, date: new Date().getTime()-5, content: "mock5", emotionId: 5 }
  // ]
  

  //초기데이터가 로딩되어있는지 여부 체크
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  // const [상태값, dispatch] = useReducer(reducer, 초기값);
  const [data, dispatch] = useReducer(reducer, []);

  const idRef = useRef(5);
  const onCreate = (date, content, emotionId) => {
    dispatch({
      type: "CREATE",
      data : {
        id: idRef.current,
        date: new Date(date).getTime(),
        content,
        emotionId
      },
      
    })
    idRef.current += 1;
  }
  
  const onUpdate = (targetId, date, content, emotionId) => {
    dispatch({
      type: "UPDATE",
      data: {
        id: targetId,
        date: new Date(date).getTime(),
        content,
        emotionId
      }
    });
  }

  const onDelete = (targetId) => {
    dispatch({
      type: "DELETE",
      targetId
    })
  }

  // 처음 App 시작시에 초기화
  useEffect(()=>{
    dispatch({
      type: "INIT",
      data: mockData
    })

    setIsDataLoaded(true);
  }, []);

  if(!isDataLoaded) return <div>데이터 로딩중..</div>
  else return (
    <>
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider value={{onCreate, onUpdate, onDelete}}>
          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/new' element={<New />}></Route>
            <Route path='/diary/:id' element={<Diary />}></Route>
            <Route path='/edit/:id' element={<Edit />}></Route>
            <Route path='/graph/:month' element={<Graph />}></Route>
          </Routes>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    </>
  )
}

export default App
