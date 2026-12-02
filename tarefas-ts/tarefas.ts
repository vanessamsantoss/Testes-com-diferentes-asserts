export class ListaDeTarefas {
  tarefas: string[] = [];
  responsavel: string | null = null;
  concluidas: string[] = [];

  adicionar(nome: string): void {
    if (nome.trim() === "") {
      throw new Error("Nome da tarefa não pode ser vazio");
    }
    this.tarefas.push(nome);
  }

  concluir(nome: string): void {
    if (!this.tarefas.includes(nome)) {
      throw new Error("Tarefa não encontrada");
    }
    this.concluidas.push(nome);
  }

  possuiTarefas(): boolean {
    return this.tarefas.length > 0;
  }

  percentualConcluido(): number {
    if (this.tarefas.length === 0) return 0;
    return (this.concluidas.length / this.tarefas.length) * 100;
  }
}