function stSubmit2Q() {
    const q1 = document.querySelector('input[name="st_q2_1"]:checked').value;
    const q2 = document.querySelector('input[name="st_q2_2"]:checked').value;

    // เก็บผล 2Q ไว้ในระบบ (ไม่ว่าจะตอบ "มี" หรือ "ไม่มีทั้ง 2 ข้อ")
    activeStudentForm.q2Result = (q1 === '1' || q2 === '1') ? 'มีอาการเบื้องต้น' : 'ปกติ';

    // ส่งทุกคนไปทำแบบประเมิน 9Q ต่อทันที
    stRender9Q();
    document.getElementById('st-sec-2').classList.add('hidden');
    document.getElementById('st-sec-9q').classList.remove('hidden');
    document.getElementById('st-progress').style.width = '85%';
    document.getElementById('st-step-title').innerText = 'ประเมินภาวะซึมเศร้า 9Q';
}