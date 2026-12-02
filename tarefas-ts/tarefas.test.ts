import { ListaDeTarefas } from "./tarefas";

describe("ListaDeTarefas", () => {
  test("adicionar tarefa aumenta o tamanho da lista", () => {
    const lista = new ListaDeTarefas();
    lista.adicionar("Estudar");
    expect(lista.tarefas.length).toBe(1);
  });

  // 1. toBe: valor exato e simples
  test("lista nova começa vazia", () => {
    const lista = new ListaDeTarefas();
    expect(lista.tarefas.length).toBe(0);
  });

  // 2. toEqual: compara o conteúdo de arrays/objetos
  test("adicionar guarda as tarefas na ordem", () => {
    const lista = new ListaDeTarefas();
    lista.adicionar("Estudar");
    lista.adicionar("Treinar");
    expect(lista.tarefas).toEqual(["Estudar", "Treinar"]);
  });

  // 3. toBeNull: valor que começa como null
  test("responsável começa nulo", () => {
    const lista = new ListaDeTarefas();
    expect(lista.responsavel).toBeNull();
  });
  
  // 4. toBeTruthy / toBeFalsy: método que retorna booleano
  test("possuiTarefas indica se há tarefas", () => {
    const lista = new ListaDeTarefas();
    expect(lista.possuiTarefas()).toBeFalsy();
    lista.adicionar("Estudar");
    expect(lista.possuiTarefas()).toBeTruthy();
  });

  // 5. toContain: item presente em uma coleção
  test("tarefa adicionada está na lista", () => {
    const lista = new ListaDeTarefas();
    lista.adicionar("Estudar");
    lista.adicionar("Treinar");
    expect(lista.tarefas).toContain("Treinar");
  });

  // 6. toThrow: método que lança erro
  test("adicionar nome vazio lança erro", () => {
    const lista = new ListaDeTarefas();
    expect(() => lista.adicionar("")).toThrow("Nome da tarefa não pode ser vazio");
  });

  // 7. toBeCloseTo: número com casas decimais
  test("percentual concluído com decimais", () => {
    const lista = new ListaDeTarefas();
    lista.adicionar("A");
    lista.adicionar("B");
    lista.adicionar("C");
    lista.concluir("A");
    expect(lista.percentualConcluido()).toBeCloseTo(33.33, 2);
  });
});
