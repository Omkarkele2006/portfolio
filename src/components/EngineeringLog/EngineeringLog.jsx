import React, { useState, useEffect } from 'react';
import styles from './EngineeringLog.module.css';
import LogEntry from './LogEntry';
import { supabase } from '../../supabaseClient';

function EngineeringLog({ onBack }) {
  const [logs, setLogs] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  
  // Auth State
  const [session, setSession] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Form State
  const [newEntry, setNewEntry] = useState({
    title: '',
    date: new Date().toISOString().split('T')[0],
    content: '',
    file: null
  });

  // 1. Fetch Logs & Check Auth Session on Component Mount
  useEffect(() => {
    fetchLogs();

    // Check current active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    // Listen for login/logout events
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchLogs = async () => {
    const { data, error } = await supabase
      .from('engineering_logs')
      .select('*')
      .order('date', { ascending: false });

    if (error) {
      console.error('Error fetching logs:', error);
    } else {
      setLogs(data);
    }
  };

  // 2. Admin Login / Logout Handlers
  const handleAdminLogin = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert('Login failed: ' + error.message);
    } else {
      setShowLogin(false);
      setEmail('');
      setPassword('');
    }
  };

  const handleAdminLogout = async () => {
    await supabase.auth.signOut();
  };

  // 3. Handle File Selection
  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setNewEntry({ ...newEntry, file: e.target.files[0] });
    }
  };

  // 4. Save Log to Database
  const commitLog = async () => {
    if (!newEntry.title || !newEntry.content) {
      alert('Title and Content are required!');
      return;
    }

    setIsUploading(true);
    let finalMediaUrl = null;
    let finalMediaType = null;

    if (newEntry.file) {
      const fileExt = newEntry.file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${fileName}`;
      finalMediaType = newEntry.file.type.startsWith('video') ? 'video' : 'image';

      const { error: uploadError } = await supabase.storage
        .from('log-media')
        .upload(filePath, newEntry.file);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        alert('Failed to upload media.');
        setIsUploading(false);
        return;
      }

      const { data } = supabase.storage.from('log-media').getPublicUrl(filePath);
      finalMediaUrl = data.publicUrl;
    }

    const { error: insertError } = await supabase
      .from('engineering_logs')
      .insert([
        { 
          title: newEntry.title, 
          content: newEntry.content, 
          date: newEntry.date, 
          mediaUrl: finalMediaUrl, 
          mediaType: finalMediaType 
        }
      ]);

    if (insertError) {
      console.error('Insert error:', insertError);
      alert('Failed to save log. Are you logged in?');
    } else {
      setNewEntry({ title: '', date: new Date().toISOString().split('T')[0], content: '', file: null });
      setIsModalOpen(false);
      fetchLogs(); 
    }
    
    setIsUploading(false);
  };

  return (
    <div className={styles.logContainer}>
      <div className={styles.contentWrapper}>
        
        <nav className={styles.topNav}>
          <button onClick={onBack} className={styles.backBtn}>
            ← Back to Portfolio
          </button>
        </nav>

        <div className={styles.header}>
          <div className={styles.titleWrapper}>
            <h2>Engineering Log</h2>
            {/* SECRET TRIGGER: Double click this text to open login */}
            <p 
              className={styles.subtitle} 
              onDoubleClick={() => !session && setShowLogin(true)}
              style={{ cursor: session ? 'default' : 'pointer' }}
              title="Double click for admin access"
            >
              System Updates & Technical Milestones
            </p>
          </div>
          
          {/* Only show the NEW ENTRY and LOGOUT buttons if securely logged in */}
          {session && (
            <div style={{ display: 'flex', gap: '10px' }}>
              <button className={styles.adminBtn} style={{ borderColor: '#ff4b2b', color: '#ff4b2b' }} onClick={handleAdminLogout}>
                LOGOUT
              </button>
              <button className={styles.adminBtn} onClick={() => setIsModalOpen(true)}>
                + NEW ENTRY
              </button>
            </div>
          )}
        </div>

        <div className={styles.logFeed}>
          {logs.length === 0 ? (
            <p style={{ color: '#888' }}>No logs found. Create your first entry!</p>
          ) : (
            logs.map(log => <LogEntry key={log.id} entry={log} />)
          )}
        </div>

        {/* --- Creation Modal --- */}
        {isModalOpen && session && (
          <div className={styles.modalOverlay}>
            <div className={styles.modalContent}>
              <h3 style={{ margin: 0, color: '#e0e0e0', fontSize: '1.5rem' }}>Create Log Entry</h3>
              
              <input type="text" placeholder="Entry Title" className={styles.inputField} value={newEntry.title} onChange={(e) => setNewEntry({...newEntry, title: e.target.value})} />
              <input type="date" className={styles.inputField} value={newEntry.date} onChange={(e) => setNewEntry({...newEntry, date: e.target.value})} />
              <textarea placeholder="What did you build, fix, or learn today?" className={styles.textArea} value={newEntry.content} onChange={(e) => setNewEntry({...newEntry, content: e.target.value})}></textarea>
              <input type="file" accept="image/*,video/*" className={styles.inputField} style={{padding: '9px'}} onChange={handleFileChange} />
              
              <div className={styles.modalActions}>
                <button className={styles.cancelBtn} onClick={() => setIsModalOpen(false)} disabled={isUploading}>CANCEL</button>
                <button className={styles.saveBtn} onClick={commitLog} disabled={isUploading}>{isUploading ? 'UPLOADING...' : 'COMMIT LOG'}</button>
              </div>
            </div>
          </div>
        )}

        {/* --- Secret Admin Login Modal --- */}
        {showLogin && !session && (
          <div className={styles.modalOverlay} onClick={() => setShowLogin(false)}>
            <div className={styles.modalContent} onClick={e => e.stopPropagation()} style={{ maxWidth: '400px' }}>
              <h3 style={{ margin: 0, color: '#e0e0e0', fontSize: '1.5rem', textAlign: 'center' }}>Admin Access</h3>
              <form onSubmit={handleAdminLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '10px' }}>
                <input 
                  type="email" 
                  placeholder="Email" 
                  className={styles.inputField} 
                  value={email} 
                  onChange={e => setEmail(e.target.value)} 
                  required 
                />
                <input 
                  type="password" 
                  placeholder="Password" 
                  className={styles.inputField} 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  required 
                />
                <div className={styles.modalActions} style={{ marginTop: '5px' }}>
                  <button type="button" className={styles.cancelBtn} onClick={() => setShowLogin(false)}>CANCEL</button>
                  <button type="submit" className={styles.saveBtn}>LOGIN</button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default EngineeringLog;