import { useState } from 'react';
import { useNavigate } from 'react-router';
import { apiResetPassword } from '../../services/api';
import styles from './styles.module.css';

export function ResetPassword() {
  const [token, setToken] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!token.trim() || !newPassword.trim()) {
      setError('Preencha o token capturado no console e a sua nova senha.');
      return;
    }

    if (newPassword.length < 6) {
      setError('A nova senha deve ter no mínimo 6 caracteres.');
      return;
    }

    setLoading(true);

    try {
      await apiResetPassword({ token, newPassword });

      setSuccess(
        'Senha alterada com sucesso! Redirecionando para login...',
      );

      setTimeout(() => {
        navigate('/');
      }, 2500);
    } catch (err: any) {
      setError(err.message || 'Token inválido ou expirado.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Nova Senha</h2>

      <p className={styles.subtitle}>
        Insira o token gerado no console e defina sua nova senha.
      </p>

      {error && (
        <p className={`${styles.message} ${styles.error}`}>
          {error}
        </p>
      )}

      {success && (
        <p className={`${styles.message} ${styles.success}`}>
          {success}
        </p>
      )}

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <label className={styles.label}>
            Token de Recuperação
          </label>

          <input
            className={styles.input}
            type="text"
            value={token}
            onChange={e => setToken(e.target.value)}
            placeholder="Cole o código do console aqui"
          />
        </div>

        <div className={styles.inputGroup}>
          <label className={styles.label}>
            Nova Senha
          </label>

          <input
            className={styles.input}
            type="password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="No mínimo 6 caracteres"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={styles.button}
        >
          {loading ? 'Alterando...' : 'Redefinir Senha'}
        </button>
      </form>
    </div>
  );
}