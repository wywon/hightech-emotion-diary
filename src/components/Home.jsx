import { useSearchParams } from "react-router-dom";
import { useState, useContext, useEffect } from "react";
import { DiaryStateContext } from "../App";
import Button from "./Button.jsx";
import Header from "./Header.jsx";
import Editor from "./Editor.jsx";
import {getMonthRangeByDate, setPageTitle} from './util.js'
import DiaryList from "./DiaryList.jsx";

const Home = () => {
    useEffect(()=>{setPageTitle("감정 일기장 : 대문");}, []);

    const [searchParams, setSearchParams] = useSearchParams();
    // console.log(searchParams);
    // console.log(searchParams.get("sort"));

    const data = useContext(DiaryStateContext);

    // 필터링한 일기를 저장할 state 준비하기
    const [filteredData, setFilteredData] = useState([]);
    
    const [pivotDate, setPivotDate] = useState(new Date());
    const headerTitle = `${pivotDate.getFullYear()}년 ${pivotDate.getMonth()+1}월`;

    const onDecreaseMonth = () => {
        setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() - 1));
    }
    const onIncreaseMonth = () => {
        setPivotDate(new Date(pivotDate.getFullYear(), pivotDate.getMonth() + 1));
    }

    useEffect(()=>{
        if(data.length >= 1){
            const {beginTimeStamp, endTimeStamp } = getMonthRangeByDate(pivotDate);
            console.log(data);
            setFilteredData(
                data.filter((it) => beginTimeStamp <= it.date && it.date <= endTimeStamp)
            );
        } else {
            setFilteredData([])
        }
        
    }, [data, pivotDate]);

    return (
        <>
            <div>
                <Header 
                    title={headerTitle}
                    leftchild = {<Button text="<" onClick={onDecreaseMonth} />} 
                    rightchild = {<Button text=">" onClick={onIncreaseMonth} />}
                />
                <DiaryList data={filteredData} />
            </div>
        </>
    );
}

export default Home;