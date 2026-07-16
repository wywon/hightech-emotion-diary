import React, { useMemo, useEffect, useState} from 'react';
import { Chart } from 'react-google-charts';
import { mockData } from './mockData.js'
import { emotionList } from './util.js'; // 경로를 실제 경로에 맞게 수정하세요
import Header from './Header.jsx';
import Button from './Button.jsx';
import './Graph.css';
import { useNavigate, useParams } from "react-router-dom";

const Graph = () => {
    
    // 1. 색상 매핑 객체 정의
    const colorMap = {
        1: '#64c964',
        2: '#9dd772',
        3: '#FDCE17',
        4: '#fd8446',
        5: '#fd565f'
    };

    const navigate = useNavigate();
    const goBack = () => { navigate(-1); }
    
    const { month } = useParams(); // 문자열값이라 밑에서 비교할때 Number처리
    const [maxStats, setMaxStats] = useState([0, '']);

    const getMaxCount = (data) => { 
        let maxCount = 0;
        let maxEmotion = '';
        for (const [text, count, color] of data){
            if(maxCount < count){
                maxCount = count;
                maxEmotion = text;
            }
        }

        return [maxCount, maxEmotion];
    }

    const chartData = useMemo(() => {
        // emotionId별 빈도수와 색상 계산
        const counts = mockData.reduce((acc, curr) => {
            const currentMonth = new Date(curr.date).getMonth() + 1;
            //2. 날짜 같은 월의 로우값인지 체크하고 누적합계에 추가
            if (Number(month) !== currentMonth){
                return acc ; //지금까지 누적한 결과를 다음순서로 바로 패스 //여기서 패스 안하면 아래에서 0으로 초기화되고 넘어감
            }

            const emotion = emotionList.find((e) => e.id === curr.emotionId);
            const key = emotion ? emotion.name : `기타(${curr.emotionId})`;

            // 데이터가 없으면 초기화
            if (!acc[key]) {
                acc[key] = {
                    count: 0,
                    // 색상 매핑 (emotion이 존재하면 ID로 찾고, 없으면 기본 회색)
                    color: emotion ? colorMap[emotion.id] : '#CCCCCC'
                };
            }
            acc[key].count += 1;
                
            return acc;
        }, {});

        // Google Charts용 데이터 변환 (role: 'style' 컬럼 추가)
        const formattedData = [['Emotion', 'Count', { role: 'style' }]];

        Object.keys(counts).forEach((key) => {
            formattedData.push([key, counts[key].count, counts[key].color]);
        });
        
        const [maxCount, maxEmotion] = getMaxCount(formattedData);
        setMaxStats([maxCount, maxEmotion]);
        

        return formattedData;
    }, [mockData, month, emotionList]); //

    const options = {
        title: `${month}월 감정별 일기 개수`,
        hAxis: { title: '감정' },
        vAxis: { title: '개수', viewWindow: { min: 0 } },
        legend: { position: 'none' },
        // colors 옵션은 제거하거나 특정하지 않아도 됩니다. 
        // 개별 스타일(style role)이 우선 적용됩니다.
    };

    useEffect(()=>{
        setTimeout(()=>{alert(`${month}월은 ${maxStats[1]}가 가장 많았군요`)}, 500);
    }, [month])
    return (
        <>
            <div>
                <Header
                    title={"감정별 그래프 보기"}
                    leftchild={<Button text={'< 뒤로 가기'} onClick={goBack} />} />
            </div>
            <div style={{ width: '100%', height: '400px' }}>
                <Chart
                    chartType="ColumnChart"
                    width="100%"
                    height="100%"
                    data={chartData}
                    options={options}
                />
            </div>
        </>
    );
}

export default Graph;