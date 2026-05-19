// ===============================================
// SISTEMA DE GERENCIAMENTO DE CONSULTAS MÉDICAS
// COM READLINE
// ===============================================

const readline = require("readline");

// ========================================
// CONFIGURAÇÃO DO READLINE
// ========================================

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// ========================================
// BANCO DE DADOS EM MEMÓRIA
// ========================================

const banco = {
  medicos: [],
  pacientes: [],
  consultas: [],
};

// ========================================
// CONTADORES DE ID
// ========================================

let idMedico = 1;
let idPaciente = 1;
let idConsulta = 1;

// ========================================
// MÓDULO MÉDICOS
// ========================================

const MedicoService = {
  criar(nome, especialidade) {
    const medico = {
      id: idMedico++,
      nome,
      especialidade,
    };

    banco.medicos.push(medico);

    console.log("Médico cadastrado com sucesso!");
  },

  listar() {
    console.table(banco.medicos);
  },

  atualizar(id, nome, especialidade) {
    const medico = banco.medicos.find((m) => m.id == id);

    if (!medico) {
      console.log("Médico não encontrado.");
      return;
    }

    medico.nome = nome;
    medico.especialidade = especialidade;

    console.log("Médico atualizado!");
  },

  remover(id) {
    const indice = banco.medicos.findIndex(
      (m) => m.id == id
    );

    if (indice === -1) {
      console.log("Médico não encontrado.");
      return;
    }

    banco.medicos.splice(indice, 1);

    console.log("Médico removido!");
  },
};

// ========================================
// MÓDULO PACIENTES
// ========================================

const PacienteService = {
  criar(nome, dataNascimento) {
    const paciente = {
      id: idPaciente++,
      nome,
      dataNascimento,
    };

    banco.pacientes.push(paciente);

    console.log("Paciente cadastrado com sucesso!");
  },

  listar() {
    console.table(banco.pacientes);
  },

  atualizar(id, nome, dataNascimento) {
    const paciente = banco.pacientes.find(
      (p) => p.id == id
    );

    if (!paciente) {
      console.log("Paciente não encontrado.");
      return;
    }

    paciente.nome = nome;
    paciente.dataNascimento = dataNascimento;

    console.log("Paciente atualizado!");
  },

  remover(id) {
    const indice = banco.pacientes.findIndex(
      (p) => p.id == id
    );

    if (indice === -1) {
      console.log("Paciente não encontrado.");
      return;
    }

    banco.pacientes.splice(indice, 1);

    console.log("Paciente removido!");
  },
};

// ========================================
// MÓDULO CONSULTAS
// ========================================

const ConsultaService = {
  criar(data, idMedico, idPaciente, descricao) {
    const conflito = banco.consultas.find(
      (c) =>
        c.idMedico == idMedico &&
        c.data == data
    );

    if (conflito) {
      console.log(
        "Erro: médico já possui consulta nesta data."
      );
      return;
    }

    const consulta = {
      id: idConsulta++,
      data,
      idMedico,
      idPaciente,
      descricao,
    };

    banco.consultas.push(consulta);

    console.log("Consulta cadastrada!");
  },

  listar() {
    console.table(banco.consultas);
  },

  remover(id) {
    const indice = banco.consultas.findIndex(
      (c) => c.id == id
    );

    if (indice === -1) {
      console.log("Consulta não encontrada.");
      return;
    }

    banco.consultas.splice(indice, 1);

    console.log("Consulta removida!");
  },
};

// ========================================
// RELATÓRIOS
// ========================================

const Relatorios = {
  consultasPorMedico(idMedico) {
    const consultas = banco.consultas.filter(
      (c) => c.idMedico == idMedico
    );

    console.table(consultas);
  },

  pacientesPorMedico(idMedico) {
    const consultas = banco.consultas.filter(
      (c) => c.idMedico == idMedico
    );

    const idsPacientes = [
      ...new Set(consultas.map((c) => c.idPaciente)),
    ];

    const pacientes = banco.pacientes.filter((p) =>
      idsPacientes.includes(p.id)
    );

    console.table(pacientes);
  },

  medicosPorPaciente(idPaciente) {
    const consultas = banco.consultas.filter(
      (c) => c.idPaciente == idPaciente
    );

    const idsMedicos = [
      ...new Set(consultas.map((c) => c.idMedico)),
    ];

    const medicos = banco.medicos.filter((m) =>
      idsMedicos.includes(m.id)
    );

    console.table(medicos);
  },

  consultasPorMes(mes) {
    const consultas = banco.consultas.filter((c) => {
      const data = new Date(c.data);
      return data.getMonth() + 1 == mes;
    });

    console.table(consultas);
  },
};

// ========================================
// MENU PRINCIPAL
// ========================================

function menu() {
  console.log("\n===== MENU =====");
  console.log("1 - Cadastrar Médico");
  console.log("2 - Listar Médicos");
  console.log("3 - Cadastrar Paciente");
  console.log("4 - Listar Pacientes");
  console.log("5 - Cadastrar Consulta");
  console.log("6 - Listar Consultas");
  console.log("7 - Relatório Consultas por Médico");
  console.log("0 - Sair");

  rl.question("Escolha uma opção: ", (opcao) => {
    switch (opcao) {
      case "1":
        cadastrarMedico();
        break;

      case "2":
        MedicoService.listar();
        menu();
        break;

      case "3":
        cadastrarPaciente();
        break;

      case "4":
        PacienteService.listar();
        menu();
        break;

      case "5":
        cadastrarConsulta();
        break;

      case "6":
        ConsultaService.listar();
        menu();
        break;

      case "7":
        rl.question(
          "ID do médico: ",
          (idMedico) => {
            Relatorios.consultasPorMedico(idMedico);
            menu();
          }
        );
        break;

      case "0":
        console.log("Sistema encerrado.");
        rl.close();
        break;

      default:
        console.log("Opção inválida.");
        menu();
    }
  });
}

// ========================================
// FUNÇÕES AUXILIARES
// ========================================

function cadastrarMedico() {
  rl.question("Nome do médico: ", (nome) => {
    rl.question(
      "Especialidade: ",
      (especialidade) => {
        MedicoService.criar(nome, especialidade);
        menu();
      }
    );
  });
}

function cadastrarPaciente() {
  rl.question("Nome do paciente: ", (nome) => {
    rl.question(
      "Data de nascimento: ",
      (dataNascimento) => {
        PacienteService.criar(
          nome,
          dataNascimento
        );
        menu();
      }
    );
  });
}

function cadastrarConsulta() {
  rl.question("Data da consulta: ", (data) => {
    rl.question("ID do médico: ", (idMedico) => {
      rl.question(
        "ID do paciente: ",
        (idPaciente) => {
          rl.question(
            "Descrição: ",
            (descricao) => {
              ConsultaService.criar(
                data,
                idMedico,
                idPaciente,
                descricao
              );

              menu();
            }
          );
        }
      );
    });
  });
}

// ========================================
// INICIAR SISTEMA
// ========================================

menu();