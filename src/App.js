import React, { useMemo, useState } from 'react';
import './App.css';

const PAGE_SIZE = 5;

const emptyUserForm = {
  username: '',
  password: '',
  checkpassword: '',
  role: 0,
};

const emptyQuestionForm = {
  question: '',
  optiona: '',
  optionb: '',
  optionc: '',
  optiond: '',
  answer: 'a',
};

const initialUsers = [
  { id: 101, userName: 'admin', userRole: 1, password: '123456', updateTime: '2024-12-01T10:10:00' },
  { id: 102, userName: 'alice', userRole: 0, password: '123456', updateTime: '2024-11-18T14:32:00' },
  { id: 103, userName: 'bob', userRole: 0, password: '123456', updateTime: '2024-11-10T09:15:00' },
  { id: 104, userName: 'demo-user', userRole: 0, password: '123456', updateTime: '2024-10-26T18:03:00' },
  { id: 105, userName: 'carol', userRole: 1, password: '123456', updateTime: '2024-10-01T08:45:00' },
  { id: 106, userName: 'learner', userRole: 0, password: '123456', updateTime: '2024-09-20T13:24:00' },
  { id: 107, userName: 'mentor', userRole: 1, password: '123456', updateTime: '2024-09-11T21:42:00' },
  { id: 108, userName: 'tester', userRole: 0, password: '123456', updateTime: '2024-09-01T07:00:00' },
];

const initialQuestions = [
  {
    id: 201,
    questionText: 'React 组件通信中，父组件向子组件传值常用哪种方式？',
    options: ['通过 props 传递', '使用全局变量', '直接修改子组件 state', '使用 setInterval'],
    answer: 'a',
  },
  {
    id: 202,
    questionText: '以下哪个 hook 用于处理函数组件中的副作用？',
    options: ['useMemo', 'useEffect', 'useRef', 'useReducer'],
    answer: 'b',
  },
  {
    id: 203,
    questionText: '在 React 中使用 key 的主要目的是？',
    options: ['优化样式', '识别列表中的元素', '提高安全性', '简化路由'],
    answer: 'b',
  },
  {
    id: 204,
    questionText: 'create-react-app 默认使用的打包工具是：',
    options: ['Vite', 'Webpack', 'Rollup', 'Parcel'],
    answer: 'b',
  },
  {
    id: 205,
    questionText: 'JSX 最终会被编译成什么？',
    options: ['HTML 字符串', 'CSS 规则', 'JavaScript 函数调用', '浏览器原生模板'],
    answer: 'c',
  },
  {
    id: 206,
    questionText: '以下哪个选项最适合存储跨页面共享的状态？',
    options: ['组件内部 state', '局部变量', 'Context 或状态管理库', 'DOM 属性'],
    answer: 'c',
  },
  {
    id: 207,
    questionText: '受控组件的特点是？',
    options: ['表单值由 DOM 自己管理', '值受 React 状态控制', '只能用于 class 组件', '不可与 hooks 配合'],
    answer: 'b',
  },
  {
    id: 208,
    questionText: '在 React 中优化重复渲染时，哪个方法可以缓存计算结果？',
    options: ['useEffect', 'useMemo', 'useLayoutEffect', 'useTransition'],
    answer: 'b',
  },
];

const roleText = {
  0: '普通用户',
  1: '管理员',
};

function App() {
  const [activeView, setActiveView] = useState('users');

  const [users, setUsers] = useState(initialUsers);
  const [userKeyword, setUserKeyword] = useState('');
  const [userPage, setUserPage] = useState(1);
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [userForm, setUserForm] = useState(emptyUserForm);

  const [questions, setQuestions] = useState(initialQuestions);
  const [questionKeyword, setQuestionKeyword] = useState('');
  const [questionPage, setQuestionPage] = useState(1);
  const [questionModalOpen, setQuestionModalOpen] = useState(false);
  const [questionForm, setQuestionForm] = useState(emptyQuestionForm);
  const [editingQuestionId, setEditingQuestionId] = useState(null);

  const filteredUsers = useMemo(() => {
    const keyword = userKeyword.trim().toLowerCase();
    if (!keyword) return users;
    return users.filter((user) => user.userName.toLowerCase().includes(keyword));
  }, [userKeyword, users]);

  const userTotalPages = Math.max(1, Math.ceil(filteredUsers.length / PAGE_SIZE));
  const currentUserPage = Math.min(userPage, userTotalPages);
  const pagedUsers = useMemo(() => {
    const start = (currentUserPage - 1) * PAGE_SIZE;
    return filteredUsers.slice(start, start + PAGE_SIZE);
  }, [filteredUsers, currentUserPage]);

  const filteredQuestions = useMemo(() => {
    const keyword = questionKeyword.trim().toLowerCase();
    if (!keyword) return questions;
    return questions.filter((q) => q.questionText.toLowerCase().includes(keyword));
  }, [questionKeyword, questions]);

  const questionTotalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const currentQuestionPage = Math.min(questionPage, questionTotalPages);
  const pagedQuestions = useMemo(() => {
    const start = (currentQuestionPage - 1) * PAGE_SIZE;
    return filteredQuestions.slice(start, start + PAGE_SIZE);
  }, [filteredQuestions, currentQuestionPage]);

  const resetUserFilters = () => {
    setUserKeyword('');
    setUserPage(1);
  };

  const resetQuestionFilters = () => {
    setQuestionKeyword('');
    setQuestionPage(1);
  };

  const openAddUser = () => {
    setUserForm(emptyUserForm);
    setUserModalOpen(true);
  };

  const saveUser = () => {
    if (!userForm.username.trim()) {
      window.alert('请输入用户名');
      return;
    }
    if (!userForm.password.trim()) {
      window.alert('请输入密码');
      return;
    }
    if (userForm.password !== userForm.checkpassword) {
      window.alert('两次密码不一致');
      return;
    }
    const nextId = users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1;
    const now = new Date().toISOString();
    const newUser = {
      id: nextId,
      userName: userForm.username.trim(),
      userRole: Number(userForm.role),
      password: userForm.password.trim(),
      updateTime: now,
    };
    setUsers([newUser, ...users]);
    setUserModalOpen(false);
    setUserPage(1);
  };

  const deleteUser = (id) => {
    const target = users.find((u) => u.id === id);
    if (target && window.confirm(`确认删除用户「${target.userName}」吗？`)) {
      setUsers(users.filter((u) => u.id !== id));
    }
  };

  const resetPassword = (id) => {
    const target = users.find((u) => u.id === id);
    if (!target) return;
    if (window.confirm(`确认把「${target.userName}」的密码重置为 123456 吗？`)) {
      const now = new Date().toISOString();
      setUsers(
        users.map((u) =>
          u.id === id
            ? {
                ...u,
                password: '123456',
                updateTime: now,
              }
            : u
        )
      );
      window.alert('已重置为 123456（仅前端示例）');
    }
  };

  const openAddQuestion = () => {
    setQuestionForm(emptyQuestionForm);
    setQuestionModalOpen(true);
    setEditingQuestionId(null);
  };

  const openEditQuestion = (q) => {
    setQuestionForm({
      question: q.questionText || '',
      optiona: (q.options && q.options[0]) || '',
      optionb: (q.options && q.options[1]) || '',
      optionc: (q.options && q.options[2]) || '',
      optiond: (q.options && q.options[3]) || '',
      answer: (q.answer || 'a').toLowerCase(),
    });
    setEditingQuestionId(q.id);
    setQuestionModalOpen(true);
  };

  const saveQuestion = () => {
    if (!questionForm.question.trim()) {
      window.alert('请输入题目');
      return;
    }
    const options = [
      questionForm.optiona.trim(),
      questionForm.optionb.trim(),
      questionForm.optionc.trim(),
      questionForm.optiond.trim(),
    ];
    if (options.some((opt) => !opt)) {
      window.alert('请填写完整的四个选项');
      return;
    }
    if (!questionForm.answer) {
      window.alert('请选择正确答案');
      return;
    }

    if (editingQuestionId) {
      setQuestions(
        questions.map((q) =>
          q.id === editingQuestionId
            ? {
                ...q,
                questionText: questionForm.question.trim(),
                options,
                answer: questionForm.answer.toLowerCase(),
              }
            : q
        )
      );
    } else {
      const nextId = questions.length ? Math.max(...questions.map((q) => q.id)) + 1 : 1;
      const newQuestion = {
        id: nextId,
        questionText: questionForm.question.trim(),
        options,
        answer: questionForm.answer.toLowerCase(),
      };
      setQuestions([newQuestion, ...questions]);
      setQuestionPage(1);
    }
    setQuestionModalOpen(false);
    setEditingQuestionId(null);
  };

  const deleteQuestion = (id) => {
    const target = questions.find((q) => q.id === id);
    if (target && window.confirm(`确认删除题目「${target.questionText}」吗？`)) {
      setQuestions(questions.filter((q) => q.id !== id));
    }
  };

  const formatDate = (value, onlyDate = false) => {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return onlyDate ? date.toISOString().slice(0, 10) : date.toLocaleString('zh-CN', { hour12: false });
  };

  const getOptionLabel = (index) => String.fromCharCode(65 + index);

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand">Quiz 后台管理</div>
      </header>

      <div className="body">
        <aside className="sidebar">
          <div className="sidebar-title">
            <span className="sidebar-icon">✉</span>
            <span>系统信息管理</span>
          </div>
          <button
            type="button"
            className={`menu-item ${activeView === 'users' ? 'active' : ''}`}
            onClick={() => setActiveView('users')}
          >
            用户管理
          </button>
          <button
            type="button"
            className={`menu-item ${activeView === 'questions' ? 'active' : ''}`}
            onClick={() => setActiveView('questions')}
          >
            题目管理
          </button>
        </aside>

        <main className="content">
          {activeView === 'users' ? (
            <section className="card">
              <div className="card-header">
                <h2>用户管理</h2>
              </div>

              <div className="filter-bar">
                <label>用户名</label>
                <input
                  value={userKeyword}
                  onChange={(e) => {
                    setUserKeyword(e.target.value);
                    setUserPage(1);
                  }}
                  placeholder="输入用户名关键词"
                />
                <div className="filter-actions">
                  <button className="btn primary" type="button" onClick={() => setUserPage(1)}>
                    查询用户
                  </button>
                  <button className="btn ghost" type="button" onClick={resetUserFilters}>
                    重置
                  </button>
                  <button className="btn success" type="button" onClick={openAddUser}>
                    新增用户
                  </button>
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: '160px' }}>日期</th>
                      <th>用户名</th>
                      <th style={{ width: '100px' }}>密码</th>
                      <th style={{ width: '120px' }}>角色</th>
                      <th style={{ width: '220px' }}>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedUsers.length ? (
                      pagedUsers.map((user) => (
                        <tr key={user.id}>
                          <td>{formatDate(user.updateTime, true)}</td>
                          <td className="text-strong">
                            <span className="tag tag-info ghost">{user.userName}</span>
                          </td>
                          <td>{user.password || '—'}</td>
                          <td>
                            <span className={`tag ${user.userRole === 1 ? 'tag-warning' : 'tag-info'}`}>
                              {roleText[user.userRole] || '-'}
                            </span>
                          </td>
                          <td>
                            <div className="actions">
                              <button className="btn text" type="button" onClick={() => resetPassword(user.id)}>
                                重置密码
                              </button>
                              <button className="btn text danger" type="button" onClick={() => deleteUser(user.id)}>
                                删除
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="empty">
                          暂无数据
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <Pagination
                page={currentUserPage}
                total={filteredUsers.length}
                pageSize={PAGE_SIZE}
                onChange={(next) => setUserPage(next)}
              />
            </section>
          ) : (
            <section className="card">
              <div className="card-header">
                <h2>题目管理</h2>
              </div>

              <div className="filter-bar">
                <label>题目关键词</label>
                <input
                  value={questionKeyword}
                  onChange={(e) => {
                    setQuestionKeyword(e.target.value);
                    setQuestionPage(1);
                  }}
                  placeholder="输入题干关键词"
                />
                <div className="filter-actions">
                  <button className="btn primary" type="button" onClick={() => setQuestionPage(1)}>
                    查询题目
                  </button>
                  <button className="btn ghost" type="button" onClick={resetQuestionFilters}>
                    重置
                  </button>
                  <button className="btn success" type="button" onClick={openAddQuestion}>
                    新增题目
                  </button>
                </div>
              </div>

              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th style={{ width: '80px' }}>编号</th>
                      <th style={{ minWidth: '240px' }}>题目</th>
                      <th style={{ minWidth: '260px' }}>选项</th>
                      <th style={{ width: '120px' }}>答案</th>
                      <th style={{ width: '200px' }}>操作</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pagedQuestions.length ? (
                      pagedQuestions.map((q) => (
                        <tr key={q.id}>
                          <td>{q.id}</td>
                          <td className="text-strong">{q.questionText}</td>
                          <td>
                            <div className="option-list">
                              {(q.options || []).map((opt, idx) => (
                                <div key={idx}>
                                  <span className="option-label">{getOptionLabel(idx)}.</span> {opt}
                                </div>
                              ))}
                            </div>
                          </td>
                          <td>
                            <span className="answer-pill">{(q.answer || '').toUpperCase()}</span>
                          </td>
                          <td>
                            <div className="actions">
                              <button className="btn text" type="button" onClick={() => openEditQuestion(q)}>
                                编辑
                              </button>
                              <button className="btn text danger" type="button" onClick={() => deleteQuestion(q.id)}>
                                删除
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="empty">
                          暂无数据
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <Pagination
                page={currentQuestionPage}
                total={filteredQuestions.length}
                pageSize={PAGE_SIZE}
                onChange={(next) => setQuestionPage(next)}
              />
            </section>
          )}
        </main>
      </div>

      {userModalOpen && (
        <Modal
          title="新增用户"
          onClose={() => setUserModalOpen(false)}
          onConfirm={saveUser}
          confirmText="保存"
        >
          <div className="form-grid">
            <label>用户名</label>
            <input
              value={userForm.username}
              onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
              placeholder="请输入用户名"
            />

            <label>密码</label>
            <input
              type="password"
              value={userForm.password}
              onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
              placeholder="请输入密码"
            />

            <label>确认密码</label>
            <input
              type="password"
              value={userForm.checkpassword}
              onChange={(e) => setUserForm({ ...userForm, checkpassword: e.target.value })}
              placeholder="请再次输入密码"
            />

            <label>角色</label>
            <select
              value={userForm.role}
              onChange={(e) => setUserForm({ ...userForm, role: Number(e.target.value) })}
            >
              <option value={0}>普通用户</option>
              <option value={1}>管理员</option>
            </select>
          </div>
        </Modal>
      )}

      {questionModalOpen && (
        <Modal
          title={editingQuestionId ? '编辑题目' : '新增题目'}
          onClose={() => {
            setQuestionModalOpen(false);
            setEditingQuestionId(null);
          }}
          onConfirm={saveQuestion}
          confirmText={editingQuestionId ? '更新' : '保存'}
        >
          <div className="form-grid">
            <label>题目</label>
            <textarea
              value={questionForm.question}
              onChange={(e) => setQuestionForm({ ...questionForm, question: e.target.value })}
              placeholder="请输入题干"
              rows={2}
            />

            <label>选项 A</label>
            <input
              value={questionForm.optiona}
              onChange={(e) => setQuestionForm({ ...questionForm, optiona: e.target.value })}
              placeholder="请输入选项 A"
            />

            <label>选项 B</label>
            <input
              value={questionForm.optionb}
              onChange={(e) => setQuestionForm({ ...questionForm, optionb: e.target.value })}
              placeholder="请输入选项 B"
            />

            <label>选项 C</label>
            <input
              value={questionForm.optionc}
              onChange={(e) => setQuestionForm({ ...questionForm, optionc: e.target.value })}
              placeholder="请输入选项 C"
            />

            <label>选项 D</label>
            <input
              value={questionForm.optiond}
              onChange={(e) => setQuestionForm({ ...questionForm, optiond: e.target.value })}
              placeholder="请输入选项 D"
            />

            <label>正确答案</label>
            <select
              value={questionForm.answer}
              onChange={(e) => setQuestionForm({ ...questionForm, answer: e.target.value })}
            >
              <option value="a">A</option>
              <option value="b">B</option>
              <option value="c">C</option>
              <option value="d">D</option>
            </select>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({ title, children, onClose, onConfirm, confirmText }) {
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="modal-header">
          <h3>{title}</h3>
          <button className="icon-btn" type="button" aria-label="关闭" onClick={onClose}>
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
        <div className="modal-footer">
          <button className="btn ghost" type="button" onClick={onClose}>
            取消
          </button>
          <button className="btn primary" type="button" onClick={onConfirm}>
            {confirmText || '确认'}
          </button>
        </div>
      </div>
    </div>
  );
}

function Pagination({ page, total, pageSize, onChange }) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(page, totalPages);
  const pages = [];
  for (let i = 1; i <= totalPages; i += 1) {
    if (i === 1 || i === totalPages || Math.abs(i - safePage) <= 2) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }

  return (
    <div className="pager">
      <div className="muted">
        共 {total} 条 · 第 {safePage}/{totalPages} 页
      </div>
      <div className="pager-actions">
        <button
          className="page-btn"
          type="button"
          disabled={safePage <= 1}
          onClick={() => onChange(Math.max(1, safePage - 1))}
        >
          ‹
        </button>
        {pages.map((p, idx) =>
          p === '...' ? (
            <span key={`ellipsis-${idx}`} className="page-ellipsis">
              ...
            </span>
          ) : (
            <button
              key={p}
              className={`page-btn ${p === safePage ? 'active' : ''}`}
              type="button"
              onClick={() => onChange(p)}
            >
              {p}
            </button>
          )
        )}
        <button
          className="page-btn"
          type="button"
          disabled={safePage >= totalPages}
          onClick={() => onChange(Math.min(totalPages, safePage + 1))}
        >
          ›
        </button>
      </div>
    </div>
  );
}

export default App;
