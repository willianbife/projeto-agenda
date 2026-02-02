import { useState } from 'react';

const Calendario = ({ onSelectDate }) => {
  const [mesAtual, setMesAtual] = useState(new Date().getMonth());
  const [anoAtual, setAnoAtual] = useState(new Date().getFullYear());
  const [diaSelecionado, setDiaSelecionado] = useState(null);

  const meses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const diasSemana = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

  const getDiasNoMes = (mes, ano) => {
    return new Date(ano, mes + 1, 0).getDate();
  };

  const getPrimeiroDiaSemana = (mes, ano) => {
    return new Date(ano, mes, 1).getDay();
  };

  const gerarCalendario = () => {
    const diasNoMes = getDiasNoMes(mesAtual, anoAtual);
    const primeiroDia = getPrimeiroDiaSemana(mesAtual, anoAtual);
    const diasMesAnterior = getDiasNoMes(mesAtual - 1, anoAtual);
    
    const dias = [];

    for (let i = primeiroDia - 1; i >= 0; i--) {
      dias.push({
        dia: diasMesAnterior - i,
        outroMes: true
      });
    }

    for (let i = 1; i <= diasNoMes; i++) {
      const hoje = new Date();
      const isHoje = i === hoje.getDate() && 
                     mesAtual === hoje.getMonth() && 
                     anoAtual === hoje.getFullYear();
      
      dias.push({
        dia: i,
        outroMes: false,
        hoje: isHoje
      });
    }

    const diasRestantes = 42 - dias.length;
    for (let i = 1; i <= diasRestantes; i++) {
      dias.push({
        dia: i,
        outroMes: true
      });
    }

    return dias;
  };

  const handleMesChange = (e) => {
    setMesAtual(parseInt(e.target.value));
  };

  const handleAnoChange = (e) => {
    setAnoAtual(parseInt(e.target.value));
  };

  const mudarMes = (direcao) => {
    let novoMes = mesAtual + direcao;
    let novoAno = anoAtual;

    if (novoMes > 11) {
      novoMes = 0;
      novoAno++;
    } else if (novoMes < 0) {
      novoMes = 11;
      novoAno--;
    }

    setMesAtual(novoMes);
    setAnoAtual(novoAno);
  };

  const handleDiaClick = (diaObj) => {
    if (!diaObj.outroMes) {
      const dataCompleta = new Date(anoAtual, mesAtual, diaObj.dia);
      setDiaSelecionado(diaObj.dia);
      if (onSelectDate) {
        onSelectDate(dataCompleta);
      }
    }
  };

  const dias = gerarCalendario();

  return (
    <div className="calendario">
      <div className="calendario-header">
        <button onClick={() => mudarMes(-1)}>◀</button>
        <select value={mesAtual} onChange={handleMesChange}>
          {meses.map((mes, index) => (
            <option key={index} value={index}>{mes}</option>
          ))}
        </select>
        <select value={anoAtual} onChange={handleAnoChange}>
          <option value="2024">2024</option>
          <option value="2025">2025</option>
          <option value="2026">2026</option>
        </select>
        <button onClick={() => mudarMes(1)}>▶</button>
      </div>

      <div className="calendario-grid">
        {diasSemana.map(dia => (
          <div key={dia} className="dia-semana">{dia}</div>
        ))}
        {dias.map((diaObj, index) => (
          <div
            key={index}
            className={`dia ${diaObj.outroMes ? 'outro-mes' : ''} ${diaObj.hoje ? 'hoje' : ''} ${diaObj.dia === diaSelecionado && !diaObj.outroMes ? 'selecionado' : ''}`}
            onClick={() => handleDiaClick(diaObj)}
          >
            {diaObj.dia}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Calendario;
