import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const usuarioLogado = localStorage.getItem('usuarioLogado');
    const nomeUsuario = localStorage.getItem('nomeUsuario');
    const telefone = localStorage.getItem('telefone');
    const email = localStorage.getItem('email');

    if (usuarioLogado === 'true' && nomeUsuario) {
      setUser({
        nome: nomeUsuario,
        telefone: telefone,
        email: email
      });
    }
    setLoading(false);
  }, []);

  const login = (telefone, senha) => {
    const telefoneSalvo = localStorage.getItem('telefone');
    const senhaSalva = localStorage.getItem('senha');
    const nome = localStorage.getItem('nome');
    const email = localStorage.getItem('email');

    if (telefone === telefoneSalvo && senha === senhaSalva) {
      const userData = { nome, telefone, email };
      setUser(userData);
      localStorage.setItem('usuarioLogado', 'true');
      localStorage.setItem('nomeUsuario', nome);
      return { success: true };
    }
    return { success: false, message: 'Telefone ou senha incorretos!' };
  };

  const register = (nome, telefone, email, senha) => {
    const usuarioExistente = localStorage.getItem('telefone');
    if (usuarioExistente === telefone) {
      return { success: false, message: 'Já existe um usuário cadastrado com este telefone!' };
    }

    localStorage.setItem('nome', nome);
    localStorage.setItem('telefone', telefone);
    localStorage.setItem('email', email);
    localStorage.setItem('senha', senha);

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.setItem('usuarioLogado', 'false');
    localStorage.removeItem('nomeUsuario');
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
