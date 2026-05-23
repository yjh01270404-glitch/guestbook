import React, { useState, useEffect } from 'react';
import { db } from './firebase';
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
  doc,
  deleteDoc,
  updateDoc,
} from 'firebase/firestore';

function App() {
  const [text, setText] = useState('');
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(collection(db, 'guestbook'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = querySnapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setMessages(data);
    });

    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (text.trim() === '') return;

    try {
      await addDoc(collection(db, 'guestbook'), {
        content: text,
        createdAt: serverTimestamp(),
      });
      setText('');
    } catch (error) {
      console.error('데이터 저장 실패:', error);
      alert('저장에 실패했습니다. Firebase 설정을 확인하세요.');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      try {
        await deleteDoc(doc(db, 'guestbook', id));
      } catch (error) {
        console.error('삭제 실패:', error);
      }
    }
  };

  const handleEdit = async (id, currentText) => {
    const newText = prompt('수정할 내용을 입력하세요', currentText);
    if (newText && newText.trim() !== '' && newText !== currentText) {
      try {
        await updateDoc(doc(db, 'guestbook', id), {
          content: newText,
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        console.error('수정 실패:', error);
      }
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>한 줄 방명록</h1>
        <p style={styles.subtitle}>따뜻한 한마디를 남겨주세요 ✨</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            style={styles.input}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="따뜻한 한마디를 남겨주세요"
          />
          <button type="submit" style={styles.button}>
            등록
          </button>
        </form>

        <ul style={styles.list}>
          {messages.length === 0 ? (
            <li style={styles.empty}>아직 방명록이 없습니다. 첫 메시지를 남겨보세요!</li>
          ) : (
            messages.map((msg) => (
              <li key={msg.id} style={styles.listItem}>
                <div style={styles.contentBox}>
                  <span style={styles.msgText}>{msg.content}</span>
                  <small style={styles.date}>
                    {msg.createdAt?.toDate
                      ? msg.createdAt.toDate().toLocaleString('ko-KR')
                      : '방금 전'}
                  </small>
                </div>
                <div style={styles.btnGroup}>
                  <button
                    type="button"
                    onClick={() => handleEdit(msg.id, msg.content)}
                    style={styles.editBtn}
                  >
                    수정
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(msg.id)}
                    style={styles.deleteBtn}
                  >
                    삭제
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: 'linear-gradient(160deg, #e8f4fc 0%, #f5e6ff 50%, #fff5e6 100%)',
    padding: '24px 16px',
  },
  container: {
    padding: '40px 24px',
    maxWidth: '640px',
    margin: '0 auto',
    fontFamily: "'Pretendard', 'Apple SD Gothic Neo', sans-serif",
  },
  title: {
    textAlign: 'center',
    marginBottom: '8px',
    color: '#2c3e50',
    fontSize: '2rem',
    fontWeight: 800,
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: '32px',
    color: '#7f8c8d',
    fontSize: '0.95rem',
  },
  form: {
    display: 'flex',
    gap: '10px',
    marginBottom: '32px',
  },
  input: {
    flex: 1,
    padding: '14px 16px',
    borderRadius: '12px',
    border: '1px solid #dfe6e9',
    fontSize: '1rem',
    boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
  },
  button: {
    padding: '14px 28px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    cursor: 'pointer',
    fontWeight: 'bold',
    fontSize: '1rem',
  },
  list: { listStyle: 'none', padding: 0, margin: 0 },
  empty: {
    textAlign: 'center',
    color: '#95a5a6',
    padding: '48px 16px',
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: '16px',
  },
  listItem: {
    padding: '18px 20px',
    backgroundColor: 'white',
    border: '1px solid #eee',
    marginBottom: '14px',
    borderRadius: '16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '16px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
  },
  contentBox: { display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 },
  msgText: { fontSize: '1.05rem', color: '#34495e', lineHeight: 1.5 },
  date: { color: '#95a5a6', fontSize: '0.75rem' },
  btnGroup: { display: 'flex', gap: '8px', flexShrink: 0 },
  editBtn: {
    padding: '8px 14px',
    backgroundColor: '#f39c12',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
  deleteBtn: {
    padding: '8px 14px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    fontWeight: 600,
  },
};

export default App;
