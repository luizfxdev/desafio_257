// Variável para armazenar as missões
let missions = [];

// Elementos do DOM
const missionIdInput = document.getElementById('mission-id');
const missionNameInput = document.getElementById('mission-name');
const missionDescInput = document.getElementById('mission-desc');
const riskPrimaryInput = document.getElementById('risk-primary');
const rewardPrimaryInput = document.getElementById('reward-primary');
const riskSecondaryInput = document.getElementById('risk-secondary');
const rewardSecondaryInput = document.getElementById('reward-secondary');
const transformBtn = document.getElementById('transform-btn');
const returnBtn = document.getElementById('return-btn');
const resultOutput = document.getElementById('result-output');
const calculationSteps = document.getElementById('calculation-steps');

// Função para transformar os dados
function transformData() {
  // Validar entradas
  if (!validateInputs()) return;

  // Criar objeto de missão
  const mission = {
    id: parseInt(missionIdInput.value),
    nome: missionNameInput.value,
    descricao: missionDescInput.value,
    desafios: []
  };

  // Adicionar desafios primários se existirem
  if (riskPrimaryInput.value && rewardPrimaryInput.value) {
    mission.desafios.push({
      risco: parseInt(riskPrimaryInput.value),
      recompensa: parseInt(rewardPrimaryInput.value)
    });
  }

  // Adicionar desafios secundários se existirem
  if (riskSecondaryInput.value && rewardSecondaryInput.value) {
    mission.desafios.push({
      risco: parseInt(riskSecondaryInput.value),
      recompensa: parseInt(rewardSecondaryInput.value)
    });
  }

  // Adicionar missão ao array
  missions.push(mission);

  // Processar as missões para calcular recompensas
  const processedMissions = processMissions();

  // Exibir resultados
  displayResults(processedMissions);

  // Limpar campos de entrada (exceto missões existentes)
  clearInputFields();
}

// Função para validar as entradas
function validateInputs() {
  if (!missionIdInput.value || !missionNameInput.value) {
    alert('Por favor, preencha pelo menos o ID e o Nome da Missão!');
    return false;
  }

  // Verificar se pelo menos um par risco/recompensa foi preenchido
  if (
    (!riskPrimaryInput.value || !rewardPrimaryInput.value) &&
    (!riskSecondaryInput.value || !rewardSecondaryInput.value)
  ) {
    alert('Por favor, preencha pelo menos um desafio completo (risco e recompensa)!');
    return false;
  }

  return true;
}

// Função para processar as missões e calcular recompensas
function processMissions() {
  return missions.map(mission => {
    // Calcular recompensa total (soma de todas as recompensas)
    const totalReward = mission.desafios.reduce((sum, desafio) => sum + desafio.recompensa, 0);

    // Aplicar taxa de 10% (manter 90% do valor)
    const finalReward = totalReward * 0.9;

    return {
      id: mission.id,
      nome: mission.nome,
      recompensa_total: Math.round(finalReward) // Arredondar para valor inteiro
    };
  });
}

// Função para exibir os resultados
function displayResults(processedMissions) {
  // Mostrar passos do cálculo
  let stepsHTML = '<h3>Passos do Cálculo:</h3>';

  missions.forEach(mission => {
    stepsHTML += `<p><strong>Missão ${mission.id}: ${mission.nome}</strong><br>`;

    // Listar desafios e recompensas
    mission.desafios.forEach((desafio, index) => {
      stepsHTML += `Desafio ${index + 1}: Risco ${desafio.risco}, Recompensa ${desafio.recompensa}<br>`;
    });

    // Calcular totais
    const totalReward = mission.desafios.reduce((sum, desafio) => sum + desafio.recompensa, 0);
    const finalReward = totalReward * 0.9;

    stepsHTML += `Soma das recompensas: ${totalReward}<br>`;
    stepsHTML += `Após taxa de 10%: ${Math.round(finalReward)}</p>`;
  });

  calculationSteps.innerHTML = stepsHTML;

  // Mostrar resultado final formatado como JSON
  resultOutput.textContent = JSON.stringify(processedMissions, null, 2);
}

// Função para limpar campos de entrada
function clearInputFields() {
  missionNameInput.value = '';
  missionDescInput.value = '';
  riskPrimaryInput.value = '';
  rewardPrimaryInput.value = '';
  riskSecondaryInput.value = '';
  rewardSecondaryInput.value = '';
}

// Função para retornar ao estado inicial
function returnToInitialState() {
  missions = [];
  resultOutput.textContent = '';
  calculationSteps.innerHTML = '';
  missionIdInput.value = '';
  clearInputFields();
}

// Event Listeners
transformBtn.addEventListener('click', transformData);
returnBtn.addEventListener('click', returnToInitialState);
