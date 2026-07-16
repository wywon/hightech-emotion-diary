import { useContext, useState, useEffect } from "react";
import { DiaryStateContext } from '../App.jsx';
import { useNavigate } from "react-router-dom";

// 커스텀 훅 (Custom Hook)
const useDiary = (id) => {
    const data = useContext(DiaryStateContext);
    const [diary, setDiary] = useState();      
    const navigate = useNavigate(); 

    useEffect(()=>{
        const matchDiary = data.find((it)=> String(it.id) === String(id) );
        if(matchDiary) setDiary(matchDiary);
        else {
            alert("일기를 찾을 수 없습니다.");
            navigate("/", {replace: true});
        }
    }, [id]);

    return diary;
}
export default useDiary;