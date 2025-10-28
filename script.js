// Canvas에 캐릭터 그리기 (단발머리 여자)
function drawCharacter() {
    const canvas = document.getElementById('characterCanvas');
    const ctx = canvas.getContext('2d');
    
    // 배경 클리어
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // 얼굴 (원형)
    ctx.fillStyle = '#FFE4C4';
    ctx.beginPath();
    ctx.arc(100, 95, 55, 0, Math.PI * 2);
    ctx.fill();
    
    // 단발머리 스타일
    ctx.fillStyle = '#3D2817';
    
    // 뒷머리 (큰 반원)
    ctx.beginPath();
    ctx.arc(100, 80, 65, Math.PI, Math.PI * 2);
    ctx.fill();
    
    // 왼쪽 단발 부분
    ctx.beginPath();
    ctx.ellipse(55, 100, 20, 45, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // 오른쪽 단발 부분
    ctx.beginPath();
    ctx.ellipse(145, 100, 20, 45, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // 앞머리 (가운데)
    ctx.beginPath();
    ctx.moveTo(70, 50);
    ctx.quadraticCurveTo(85, 65, 85, 75);
    ctx.lineTo(85, 50);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(90, 45);
    ctx.quadraticCurveTo(100, 60, 100, 70);
    ctx.lineTo(100, 45);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(110, 45);
    ctx.quadraticCurveTo(115, 60, 115, 70);
    ctx.lineTo(115, 45);
    ctx.closePath();
    ctx.fill();
    
    ctx.beginPath();
    ctx.moveTo(120, 50);
    ctx.quadraticCurveTo(115, 65, 115, 75);
    ctx.lineTo(120, 50);
    ctx.closePath();
    ctx.fill();
    
    // 왼쪽 눈썹
    ctx.strokeStyle = '#3D2817';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(75, 80);
    ctx.quadraticCurveTo(82, 78, 90, 80);
    ctx.stroke();
    
    // 오른쪽 눈썹
    ctx.beginPath();
    ctx.moveTo(110, 80);
    ctx.quadraticCurveTo(117, 78, 125, 80);
    ctx.stroke();
    
    // 왼쪽 눈
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.ellipse(83, 92, 11, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#2C2C2C';
    ctx.beginPath();
    ctx.arc(85, 94, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // 눈 하이라이트
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.arc(86, 92, 2.5, 0, Math.PI * 2);
    ctx.fill();
    
    // 오른쪽 눈
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.ellipse(117, 92, 11, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#2C2C2C';
    ctx.beginPath();
    ctx.arc(115, 94, 6, 0, Math.PI * 2);
    ctx.fill();
    
    // 눈 하이라이트
    ctx.fillStyle = '#FFF';
    ctx.beginPath();
    ctx.arc(114, 92, 2.5, 0, Math.PI * 2);
    ctx.fill();
    
    // 속눈썹 (왼쪽)
    ctx.strokeStyle = '#2C2C2C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(75, 88);
    ctx.lineTo(73, 85);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(92, 88);
    ctx.lineTo(94, 85);
    ctx.stroke();
    
    // 속눈썹 (오른쪽)
    ctx.beginPath();
    ctx.moveTo(108, 88);
    ctx.lineTo(106, 85);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(125, 88);
    ctx.lineTo(127, 85);
    ctx.stroke();
    
    // 코
    ctx.strokeStyle = '#E6B89C';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(100, 100);
    ctx.lineTo(102, 107);
    ctx.stroke();
    
    // 입 (미소 - 립스틱)
    ctx.fillStyle = '#FF6B9D';
    ctx.beginPath();
    ctx.ellipse(100, 118, 12, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // 입 윤곽
    ctx.strokeStyle = '#E85A87';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(100, 115, 12, 0, Math.PI);
    ctx.stroke();
    
    // 왼쪽 볼 블러시
    ctx.fillStyle = 'rgba(255, 182, 193, 0.6)';
    ctx.beginPath();
    ctx.ellipse(68, 105, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // 오른쪽 볼 블러시
    ctx.beginPath();
    ctx.ellipse(132, 105, 12, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // 목
    ctx.fillStyle = '#FFE4C4';
    ctx.fillRect(85, 145, 30, 20);
    
    // 옷 (블라우스 스타일)
    ctx.fillStyle = '#FF99CC';
    ctx.beginPath();
    ctx.moveTo(60, 165);
    ctx.lineTo(140, 165);
    ctx.lineTo(150, 200);
    ctx.lineTo(50, 200);
    ctx.closePath();
    ctx.fill();
    
    // 옷 디테일 (리본/칼라)
    ctx.fillStyle = '#FF6699';
    ctx.beginPath();
    ctx.arc(100, 170, 8, 0, Math.PI * 2);
    ctx.fill();
    
    // 칼라 라인
    ctx.strokeStyle = '#FF6699';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(85, 165);
    ctx.lineTo(70, 175);
    ctx.stroke();
    
    ctx.beginPath();
    ctx.moveTo(115, 165);
    ctx.lineTo(130, 175);
    ctx.stroke();
}

// 카드 뒤집기 함수
function flipCard() {
    const card = document.querySelector('.card');
    card.classList.toggle('flipped');
}

// 페이지 로드 시 캐릭터 그리기
window.addEventListener('load', () => {
    drawCharacter();
    
    // 캐릭터에 애니메이션 효과 추가
    const canvas = document.getElementById('characterCanvas');
    canvas.addEventListener('mouseenter', () => {
        canvas.style.transform = 'scale(1.1) rotate(5deg)';
        canvas.style.transition = 'transform 0.3s ease';
    });
    
    canvas.addEventListener('mouseleave', () => {
        canvas.style.transform = 'scale(1) rotate(0deg)';
    });
});

// 키보드로 카드 뒤집기 (스페이스바)
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        flipCard();
    }
});

// 명함을 이미지로 다운로드하는 함수
async function downloadCard() {
    const card = document.querySelector('.card');
    const cardFront = document.querySelector('.card-front');
    const isFlipped = card.classList.contains('flipped');
    
    // 카드가 뒤집혀 있다면 앞면으로 돌림
    if (isFlipped) {
        card.classList.remove('flipped');
        // 애니메이션 완료 대기
        await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    try {
        // html2canvas 라이브러리를 동적으로 로드
        if (typeof html2canvas === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
            document.head.appendChild(script);
            
            // 스크립트 로드 대기
            await new Promise((resolve, reject) => {
                script.onload = resolve;
                script.onerror = reject;
            });
        }
        
        // 캔버스로 변환
        const canvas = await html2canvas(cardFront, {
            backgroundColor: '#ffffff',
            scale: 2, // 고해상도
            logging: false,
            useCORS: true
        });
        
        // 이미지로 변환 및 다운로드
        canvas.toBlob((blob) => {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.download = '명함_이다인.png';
            link.href = url;
            link.click();
            URL.revokeObjectURL(url);
            
            // 원래 상태로 복구
            if (isFlipped) {
                card.classList.add('flipped');
            }
        });
        
    } catch (error) {
        console.error('이미지 다운로드 실패:', error);
        alert('이미지 다운로드에 실패했습니다. 다시 시도해주세요.');
        
        // 원래 상태로 복구
        if (isFlipped) {
            card.classList.add('flipped');
        }
    }
}

