import Editor from "./Editor";
import Header from "./Header";
import { useContext, useEffect} from 'react';
import { useNavigate} from "react-router-dom";
import Button from "./Button";
import { DiaryDispatchContext } from "../App";
import { setPageTitle } from "./util";

const New = () => {
useEffect(()=>{setPageTitle("감정 일기장 : 쓰기");}, []);

    const {onCreate} = useContext(DiaryDispatchContext);
    const navigate = useNavigate();
    const goBack = () => { navigate(-1);}
    const onSubmit = (data) => {
        const { date, content, emotionId } = data;
        onCreate(date, content, emotionId);
        navigate("/", { replace: true });
    }

    return (
        <div>
            <Header
                title = {"새 일기 쓰기"}
                leftchild= {<Button text={'< 뒤로가기'} onClick={goBack}/>}
                />
            <Editor onSubmit={onSubmit}></Editor>
        </div>
    );
}

export default New;