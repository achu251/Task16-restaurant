import React, { useReducer, useState } from 'react';
import { Trash2, Edit2, Plus, Save, X } from 'lucide-react';

const initialState = [
  { id: 1, title: 'Loved the Steak', content: 'The beef steak was perfectly cooked medium rare.' },
  { id: 2, title: 'Great Ambiance', content: 'Had a wonderful time during the breakfast service.' }
];

function reducer(state, action) {
  switch (action.type) {
    case 'ADD':
      return [...state, { id: Date.now(), title: action.payload.title, content: action.payload.content }];
    case 'UPDATE':
      return state.map(item => 
        item.id === action.payload.id 
          ? { ...item, title: action.payload.title, content: action.payload.content } 
          : item
      );
    case 'DELETE':
      return state.filter(item => item.id !== action.payload);
    default:
      return state;
  }
}

const Dashboard = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  
  // Local state for the form
  const [formData, setFormData] = useState({ title: '', content: '' });
  const [editingId, setEditingId] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.content.trim()) return;

    if (editingId) {
      dispatch({ type: 'UPDATE', payload: { id: editingId, ...formData } });
      setEditingId(null);
    } else {
      dispatch({ type: 'ADD', payload: formData });
    }
    setFormData({ title: '', content: '' });
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setFormData({ title: item.title, content: item.content });
  };

  const cancelEdit = () => {
    setEditingId(null);
    setFormData({ title: '', content: '' });
  };

  const handleDelete = (id) => {
    dispatch({ type: 'DELETE', payload: id });
  };

  return (
    <div className="container" style={{ padding: '60px 0' }}>
      <h1 style={{ marginBottom: '10px' }}>Your <span className="highlight">Dashboard</span></h1>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>
        Manage your personal notes and reviews here.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px' }}>
        {/* Form Section */}
        <div style={{ flex: '1 1 300px' }}>
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '25px', borderRadius: '16px', boxShadow: 'var(--card-shadow)', border: '1px solid var(--border-color)' }}>
            <h3 style={{ marginBottom: '20px' }}>{editingId ? 'Edit Review' : 'Add a Review'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Title</label>
                <input 
                  type="text" 
                  name="title"
                  className="form-input" 
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="Review title"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Content</label>
                <textarea 
                  name="content"
                  className="form-textarea" 
                  value={formData.content}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="What did you think?"
                ></textarea>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button type="submit" className="btn" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                  {editingId ? <><Save size={16}/> Save</> : <><Plus size={16}/> Add</>}
                </button>
                {editingId && (
                  <button type="button" onClick={cancelEdit} className="btn btn-outline" style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}>
                    <X size={16} /> Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* List Section */}
        <div style={{ flex: '2 1 500px' }}>
          {state.length === 0 ? (
            <div style={{ padding: '40px', textAlign: 'center', backgroundColor: 'var(--bg-secondary)', borderRadius: '16px', border: '1px dashed var(--border-color)' }}>
              <p style={{ color: 'var(--text-secondary)' }}>You haven't written any reviews yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {state.map(item => (
                <div key={item.id} style={{ 
                  backgroundColor: 'var(--bg-secondary)', 
                  padding: '20px', 
                  borderRadius: '16px', 
                  boxShadow: 'var(--card-shadow)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start'
                }}>
                  <div>
                    <h3 style={{ marginBottom: '10px', color: 'var(--accent-color)' }}>{item.title}</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>{item.content}</p>
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button onClick={() => handleEdit(item)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-secondary)' }}>
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => handleDelete(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
