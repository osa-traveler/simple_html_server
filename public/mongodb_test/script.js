const form = document.getElementById('dataForm');
const submitBtn = document.getElementById('submitBtn');
const messageDiv = document.getElementById('message');
const dataListDiv = document.getElementById('dataList');

// フォーム送信処理
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const title = document.getElementById('title').value;
    const content = document.getElementById('content').value;
    
    if (!title || !content) {
        showMessage('すべてのフィールドを入力してください', 'error');
        return;
    }
    
    submitBtn.disabled = true;
    submitBtn.textContent = '登録中...';
    
    try {
        const response = await fetch('/api/data', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title, content })
        });
        
        const result = await response.json();
        
        if (response.ok) {
            showMessage('データが正常に登録されました！', 'success');
            form.reset();
            loadData(); // データを再読み込み
        } else {
            showMessage(`エラー: ${result.error}`, 'error');
        }
    } catch (error) {
        showMessage(`通信エラー: ${error.message}`, 'error');
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'MongoDBに登録';
    }
});

// メッセージ表示
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message ${type}`;
    messageDiv.style.display = 'block';
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 5000);
}

// データ読み込み
async function loadData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();
        
        if (response.ok) {
            displayData(data);
        } else {
            showMessage(`データ読み込みエラー: ${data.error}`, 'error');
        }
    } catch (error) {
        showMessage(`通信エラー: ${error.message}`, 'error');
    }
}

// データ表示
function displayData(data) {
    if (data.length === 0) {
        dataListDiv.innerHTML = '<p style="text-align: center; color: #666;">登録されたデータはありません</p>';
        return;
    }
    
    const html = data.map(item => `
        <div class="data-item">
            <div class="timestamp">${new Date(item.createdAt).toLocaleString('ja-JP')}</div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.content)}</p>
        </div>
    `).join('');
    
    dataListDiv.innerHTML = html;
}

// HTMLエスケープ
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ページ読み込み時にデータを取得
window.addEventListener('load', loadData);