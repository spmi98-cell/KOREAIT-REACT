import React, { useState } from 'react';

const SumExam = () => {

  // 두 개의 값을 입력받으라고 했습니다.
  const [num01, setNum01] = useState(0);
  const [num02, setNum02] = useState(0);
  const [sum, setSum] = useState(0);

  const sumFunc = () => {
    setSum(Number(num01) + Number(num02));
  };

  const numberInput = (e) => {
    if (e.target.id === 'num01') {
      setNum01(e.target.value);
    } else {
      setNum02(e.target.value);
    }
  };

  return (
    <>
      <div>
        <input
          type="number" id="num01" onChange={numberInput}
        />

        <input type="number" id="num02" onChange={numberInput}
        />

        <button type="button" onClick={sumFunc} >

        </button>

        <h3>결과 : {sum}</h3>
      </div>
    </>
  );
};

export default SumExam;