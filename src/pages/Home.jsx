import { useState } from 'react';
import Header from '../components/Header';
import ActionCards from '../components/ActionCards';
import Calendario from '../components/Calendario';
import ListaAgendamentos from '../components/ListaAgendamentos';
import ResumoFinanceiro from '../components/ResumoFinanceiro';
import ModalCadastroCliente from '../components/ModalCadastroCliente';
import ModalNovoAgendamento from '../components/ModalNovoAgendamento';
import ModalRelatorios from '../components/ModalRelatorios';
import ModalFormasPagamento from '../components/ModalFormasPagamento';
import '../styles/Home.css';

const Home = () => {
  const [modalAberto, setModalAberto] = useState(null);
  const [dataSelecionada, setDataSelecionada] = useState(null);

  const abrirModal = (nomeModal) => {
    setModalAberto(nomeModal);
  };

  const fecharModal = () => {
    setModalAberto(null);
  };

  const handleSelectDate = (data) => {
    setDataSelecionada(data);
  };

  return (
    <div className="home-page">
      <Header />

      <main className="main-content">
        <ActionCards onOpenModal={abrirModal} />

        <div className="main-container">
          <section className="agendamentos-section">
            <div className="section-header">
              <h2>📅 Próximos Agendamentos</h2>
            </div>

            <Calendario onSelectDate={handleSelectDate} />
            
            <ListaAgendamentos dataSelecionada={dataSelecionada} />

            <button 
              className="btn-novo-agendamento" 
              onClick={() => abrirModal('novoAgendamento')}
            >
              Novo agendamento ✓
            </button>
          </section>

          <ResumoFinanceiro onOpenRelatorios={() => abrirModal('relatorios')} />
        </div>
      </main>

      <ModalCadastroCliente 
        isOpen={modalAberto === 'cadastrarCliente'} 
        onClose={fecharModal} 
      />
      <ModalNovoAgendamento 
        isOpen={modalAberto === 'novoAgendamento'} 
        onClose={fecharModal} 
      />
      <ModalRelatorios 
        isOpen={modalAberto === 'relatorios'} 
        onClose={fecharModal} 
      />
      <ModalFormasPagamento 
        isOpen={modalAberto === 'formasPagamento'} 
        onClose={fecharModal} 
      />
    </div>
  );
};

export default Home;
