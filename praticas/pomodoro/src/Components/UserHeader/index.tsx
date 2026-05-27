import { useContext } from 'react';
import { AuthContext } from '../../Contexts/AuthContext/AuthContext';

export function UserHeader() {
  const { user, signOut } = useContext(AuthContext);

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem', borderBottom: '1px solid #ccc' }}>
      <span>Olá, <strong>{user?.name || 'Visitante'}</strong>!</span>
      <button onClick={signOut} style={{ cursor: 'pointer' }}>Sair</button>
    </header>
  );
}