import React, { useState, useContext } from 'react'
import Header from './../component/Header'
import Button from './../component/Button'
import DiaryList from '../component/DiaryList'
import { DiaryStateContext } from '../App'

// 월별 일기 데이터 필터링
const getMonthlyData = (pivotDate, data) => {
  const beginTime = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth(),
    1, 0, 0, 0
  ).getTime()

  const endTime = new Date(
    pivotDate.getFullYear(),
    pivotDate.getMonth() + 1,
    0, 23, 59, 59, 999
  ).getTime()

  return data.filter(
    (item) =>
      beginTime <= item.createDate &&
      item.createDate <= endTime
  )
}

const Home = () => {
  const [pivotDate, setPivotDate] = useState(new Date())
  const data = useContext(DiaryStateContext)

  // 다음 달 이동
  const onIncreaseMonth = () => {
    setPivotDate(
      new Date(
        pivotDate.getFullYear(),
        pivotDate.getMonth() + 1
      )
    )
  }

  // 이전 달 이동
  const onDecreaseMonth = () => {
    setPivotDate(
      new Date(
        pivotDate.getFullYear(),
        pivotDate.getMonth() - 1
      )
    )
  }

  // 현재 선택한 월의 일기 데이터
  const monthlyData = getMonthlyData(pivotDate, data)

  return (
    <div>
      <Header
        leftChild={
          <Button text="<" onClick={onDecreaseMonth}/>
        }
        title={`${pivotDate.getFullYear()}년 ${pivotDate.getMonth() + 1}월`}
        rightChild={
          <Button text=">" onClick={onIncreaseMonth}/>
        }
      />

      <DiaryList data={monthlyData}/>
    </div>
  )
}

export default Home