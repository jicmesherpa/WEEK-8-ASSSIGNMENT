import { useState } from 'react';
import { CalendarDays, Check, Edit3, LoaderCircle, Trash2, X } from 'lucide-react';
export default function TaskCard({ task, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false); const [title, setTitle] = useState(task.title); const [description, setDescription] = useState(task.description || ''); const [busy, setBusy] = useState(false);
  const due = task.dueDate ? new Date(task.dueDate).toLocaleDateString(undefined, { month:'short', day:'numeric', year:'numeric' }) : 'No due date';
  async function save(e) { e.preventDefault(); if (!title.trim()) return; setBusy(true); try { await onUpdate(task._id, { title: title.trim(), description }); setEditing(false); } finally { setBusy(false); } }
  async function toggle() { setBusy(true); try { await onUpdate(task._id, { isCompleted: !task.isCompleted }); } finally { setBusy(false); } }
  async function remove() { if (!window.confirm('Delete this task permanently?')) return; setBusy(true); try { await onDelete(task._id); } finally { setBusy(false); } }
  return <article className={`task-card ${task.isCompleted ? 'completed' : ''}`}>
    <div className="task-top"><button className={`check-button ${task.isCompleted ? 'checked' : ''}`} onClick={toggle} disabled={busy} aria-label={task.isCompleted ? 'Mark task as incomplete' : 'Mark task as complete'}>{task.isCompleted && <Check size={15}/>}</button><span className={`status ${task.isCompleted ? 'done' : 'open'}`}>{task.isCompleted ? 'Completed' : 'In progress'}</span><div className="task-actions"><button aria-label="Edit task" onClick={()=>setEditing(v=>!v)} disabled={busy}><Edit3 size={16}/></button><button aria-label="Delete task" onClick={remove} disabled={busy}><Trash2 size={16}/></button></div></div>
    {editing ? <form className="edit-form" onSubmit={save}><input aria-label="Task title" maxLength="100" value={title} onChange={e=>setTitle(e.target.value)} required/><textarea aria-label="Task description" maxLength="2000" value={description} onChange={e=>setDescription(e.target.value)}/><div className="edit-actions"><button type="button" className="button ghost small" onClick={()=>setEditing(false)}><X size={14}/> Cancel</button><button className="button primary small" disabled={busy}>{busy?<LoaderCircle className="spin" size={14}/>:<Check size={14}/>} Save</button></div></form> : <><h3>{task.title}</h3><p className="task-description">{task.description || 'No description added.'}</p><div className="task-date"><CalendarDays size={15}/>{due}</div></>}
  </article>;
}
