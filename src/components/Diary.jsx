import { useNavigate, useParams } from "react-router-dom";
import useDiary from '../hooks/useDiary.jsx'
import Header from "./Header.jsx";
import Button from "./Button.jsx";
import { getFormattedDate, setPageTitle } from "./util.js";
import Viewer from "./Viewer.jsx";
import {useEffect} from 'react';

const Diary = () => {
    useEffect(()=>{setPageTitle("감정 일기장 : 보기");}, []);

    const {id} = useParams(); //주소창으로 넘겨준 id값
    const data = useDiary(id);
    const navigate = useNavigate();
    // console.log(data);
    const goBack = () => { navigate(-1);}
    const goEdit = () => { navigate(`/edit/${id}`)}


    if(!data) return <div>일기를 불러오고 있습니다...</div>
    else {    
        const {id, date, content, emotionId} = data;
        const title = `${getFormattedDate(new Date(Number(date)))} 기록`;

        return (
            <div>
                <Header
                    title={title}
                    leftchild={<Button text={'< 뒤로가기'} onClick={goBack}/> }
                    rightchild={<Button text={'수정하기'} onClick={goEdit}/> } 
                ></Header>
                <Viewer emotionId={emotionId} content={content}/>       
            </div>
        );
    }

}

export default Diary;