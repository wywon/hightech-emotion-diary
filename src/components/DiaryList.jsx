import './DiaryList.css';
import Button from './Button.jsx';
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DiaryItem from './DiaryItem.jsx';

const DiaryList = ({data}) => {
    const sortOptionList = [
        {value: "latest", name: "최신 순"},
        {value: "oldest", name: "오래된 순"}
    ]

    const [sortType, setSortType] = useState("latest");
    const onChangeSortType = (e) => { 
        setSortType(e.target.value);
    }
    const [sortedData, setSortedData] = useState([]);
    const [month, setMonth] = useState(7);

    const navigate = useNavigate();
    const onClickNew = () => {
        navigate('/new');
    }
    const onClickGraph = () => {
        
        if(month){
            navigate(`/graph/${month}`);
        } else{
            alert("데이터를 아직 불러오는 중입니다. 잠시만 기다려 주세요!");
        }
        
    }

    useEffect(( )=>{
        // 정렬함수 정의
        const compare = (a, b) => {
            if (sortType==="latest")            return Number(b.date) - Number(a.date);
            else if (sortType==="oldest")       return Number(a.date) - Number(b.date);
        }

        const copyList = JSON.parse(JSON.stringify(data));  //깊은복사 
        // 1. month 값 추출해서 버튼 누를때 onClickGraph에 url로 넘겨주기
        if (copyList && copyList[0]) {
            const { date } = copyList[0];
            const month = new Date(date).getMonth() + 1;
            setMonth(month);
        }

        copyList.sort(compare);                             //정렬해서 copyList에 넣음
        setSortedData(copyList);                            //정렬결과를 sortedData에 반영
     }, [data, sortType]);

    return (
        <>
            <div className='DiaryList'>
                <div className='menu_wrapper'>
                    <div className='left_col'>
                        <select value={sortType} onChange={onChangeSortType} >
                            {sortOptionList.map((it, idx)=> (
                                <option key={idx} value={it.value}> {it.name} </option>
                            ) )}
                        </select>
                    </div>
                    <div className='right_col'>
                        <Button type={'positive'} 
                                text={'새 일기 쓰기'} 
                                onClick={onClickNew}>        
                        </Button>
                        <Button type={'negative'}
                                text={'그래프 보기'}
                                onClick={onClickGraph}>
                        </Button>
                    </div>
                </div>
                <div className='list_wrapper'>
                    {sortedData.map((it)=><DiaryItem key={it.id} {...it}></DiaryItem>)}

                </div>
            </div>
        </>
    );
} 
export default DiaryList;